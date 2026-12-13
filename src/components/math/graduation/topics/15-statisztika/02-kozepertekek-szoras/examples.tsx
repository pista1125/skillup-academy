import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  BoxplotComparisonFigure,
  GroupedDataMeanFigure,
  LinearTransformFigure,
  OutlierEffectFigure,
  StdDevComparisonFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 15.2 Középértékek és szóródás – KIDOLGOZOTT FELADATOK.
 * Minden `basedOn` pontosan a `theory.tsx` egy-egy `section.title` értékével egyezik meg.
 */
export const kozepertekekSzorasExamples: GradLessonBlock[] = [
  // ── 1–7. Közös példák ────────────────────────────────────────
  {
    type: 'example',
    title: 'Súlyozott átlag gyakorisági táblázatból és két csoport összevonása',
    difficulty: 1,
    basedOn: 'Számtani átlag és súlyozott átlag',
    problem: `a) Egy $25$ fős osztály matekdolgozatának érdemjegyeit az alábbi gyakorisági táblázat mutatja:
- $1$-es: $2$ fő, $2$-es: $4$ fő, $3$-as: $6$ fő, $4$-es: $8$ fő, $5$-ös: $5$ fő.
Számítsd ki az osztály dolgozatátlagát!
b) A párhuzamos, $15$ fős osztályban ugyanerre a dolgozatra $4{,}2$-es átlag született. Mennyi a két osztály együttes átlaga?`,
    steps: [
      {
        text: `**a)** A súlyozott átlag képletével a jegyek összege:
$$
2 \\cdot 1 + 4 \\cdot 2 + 6 \\cdot 3 + 8 \\cdot 4 + 5 \\cdot 5 = 2 + 8 + 18 + 32 + 25 = 85.
$$
A létszám $n_1 = 2 + 4 + 6 + 8 + 5 = 25$ fő, tehát az első osztály átlaga:
$$
\\bar{x}_1 = \\frac{85}{25} = 3{,}4.
$$`,
      },
      {
        text: `**b)** A második osztályban a jegyek összege $n_2 \\bar{x}_2 = 15 \\cdot 4{,}2 = 63$.
Az egyesített létszám $n = 25 + 15 = 40$ fő, a jegyek együttes összege $85 + 63 = 148$, így a közös átlag:
$$
\\bar{x}_{\\text{össz}} = \\frac{25 \\cdot 3{,}4 + 15 \\cdot 4{,}2}{25 + 15} = \\frac{148}{40} = 3{,}7.
$$`,
      },
    ],
    answer: `a) $\\bar{x}_1 = 3{,}4$. b) $\\bar{x}_{\\text{össz}} = 3{,}7$.`,
  },

  {
    type: 'example',
    title: 'Átlag, medián és módusz rendezetlen adatsorból',
    difficulty: 1,
    basedOn: 'Medián és módusz',
    problem: `Egy hétvégi kosárlabdatornán egy játékos $8$ mérkőzésen szerzett pontjai:
$$
14,\\; 9,\\; 18,\\; 12,\\; 9,\\; 21,\\; 15,\\; 14.
$$
Határozd meg az adatsor átlagát, mediánját és móduszát!`,
    steps: [
      {
        text: `**1. Átlag:** Az $8$ adat összege $14 + 9 + 18 + 12 + 9 + 21 + 15 + 14 = 112$, így:
$$
\\bar{x} = \\frac{112}{8} = 14\\text{ pont}.
$$`,
      },
      {
        text: `**2. Medián:** Először **növekvő sorrendbe** rendezzük az adatokat:
$$
9,\\; 9,\\; 12,\\; \\mathbf{14},\\; \\mathbf{14},\\; 15,\\; 18,\\; 21.
$$
Mivel $n = 8$ (páros), a medián a $4.$ és az $5.$ elem számtani átlaga:
$$
\\text{Me} = \\frac{14 + 14}{2} = 14\\text{ pont}.
$$`,
      },
      {
        text: `**3. Módusz:** A $9$ és a $14$ egyaránt $2$-szer szerepel, míg a többi érték csak $1$-szer. Tehát az adatsornak **két módusza** van: $9$ és $14$.`,
      },
    ],
    answer: `Átlag: $14$; medián: $14$; móduszok: $9$ és $14$.`,
  },

  {
    type: 'example',
    title: 'Terjedelem és átlagos abszolút eltérés kiszámítása',
    difficulty: 1,
    basedOn: 'Terjedelem és átlagos abszolút eltérés',
    problem: `Egy $6$ napos kiránduláson a napi megtett távolságok (km-ben): $12, 18, 15, 22, 14, 15$. Számítsd ki az adatsor terjedelmét és átlagos abszolút eltérését!`,
    steps: [
      {
        text: `**Terjedelem:** A legkisebb érték $x_{\\min} = 12$, a legnagyobb $x_{\\max} = 22$, így:
$$
R = 22 - 12 = 10\\text{ km}.
$$`,
      },
      {
        text: `**Átlag:** $\\bar{x} = \\frac{12 + 18 + 15 + 22 + 14 + 15}{6} = \\frac{96}{6} = 16\\text{ km}$.`,
      },
      {
        text: `**Átlagos abszolút eltérés:** Az átlagtól vett abszolút eltérések:
$\\lvert 12 - 16 \\rvert = 4$, $\\lvert 18 - 16 \\rvert = 2$, $\\lvert 15 - 16 \\rvert = 1$, $\\lvert 22 - 16 \\rvert = 6$, $\\lvert 14 - 16 \\rvert = 2$, $\\lvert 15 - 16 \\rvert = 1$.
Ezek átlaga:
$$
d = \\frac{4 + 2 + 1 + 6 + 2 + 1}{6} = \\frac{16}{6} = \\frac{8}{3} \\approx 2{,}67\\text{ km}.
$$`,
      },
    ],
    answer: `Terjedelem: $R = 10\\text{ km}$; átlagos abszolút eltérés: $d = \\frac{8}{3} \\approx 2{,}67\\text{ km}$.`,
  },

  {
    type: 'example',
    title: 'Szórás kiszámítása gyakorisági táblázatból',
    difficulty: 2,
    basedOn: 'Szórásnégyzet és szórás',
    problem: `Egy $10$ fős edzőcsoportban egy héten ennyiszer edzettek a tagok:
- $2$ alkalom: $2$ fő, $3$ alkalom: $3$ fő, $4$ alkalom: $3$ fő, $5$ alkalom: $2$ fő.
Számítsd ki az adatsor átlagát, szórásnégyzetét és szórását két tizedesjegyre kerekítve!`,
    figure: <StdDevComparisonFigure maxWidth={480} />,
    steps: [
      {
        text: `**1. Átlag:** A létszám $n = 2 + 3 + 3 + 2 = 10$. Az adatok összege:
$$
2 \\cdot 2 + 3 \\cdot 3 + 3 \\cdot 4 + 2 \\cdot 5 = 4 + 9 + 12 + 10 = 35 \\implies \\bar{x} = \\frac{35}{10} = 3{,}5.
$$`,
      },
      {
        text: `**2. Szórásnégyzet (variancia):** Az eltérések négyzeteit megszorozzuk a gyakoriságokkal:
- $x = 2$: $(2 - 3{,}5)^2 = (-1{,}5)^2 = 2{,}25$, szorozva $2$-vel: $4{,}50$
- $x = 3$: $(3 - 3{,}5)^2 = (-0{,}5)^2 = 0{,}25$, szorozva $3$-mal: $0{,}75$
- $x = 4$: $(4 - 3{,}5)^2 = 0{,}5^2 = 0{,}25$, szorozva $3$-mal: $0{,}75$
- $x = 5$: $(5 - 3{,}5)^2 = 1{,}5^2 = 2{,}25$, szorozva $2$-vel: $4{,}50$

Összegük $4{,}50 + 0{,}75 + 0{,}75 + 4{,}50 = 10{,}5$, így:
$$
\\sigma^2 = \\frac{10{,}5}{10} = 1{,}05.
$$`,
      },
      {
        text: `**3. Szórás:** Ne felejtsük el a négyzetgyökvonást!
$$
\\sigma = \\sqrt{1{,}05} \\approx 1{,}02.
$$`,
      },
    ],
    answer: `$\\bar{x} = 3{,}5$, $\\sigma^2 = 1{,}05$, $\\sigma = \\sqrt{1{,}05} \\approx 1{,}02$.`,
  },

  {
    type: 'example',
    title: 'Két hiányzó adat meghatározása átlag, medián és módusz alapján',
    difficulty: 2,
    basedOn: 'Hiányzó adatok meghatározása adott jellemzőkből',
    problem: `Hat pozitív egész szám növekvő sorrendben: $4,\\; x,\\; 8,\\; y,\\; 13,\\; 14$. Tudjuk, hogy az adatsor egyetlen módusza $8$, a mediánja $9$, az átlaga pedig $9{,}5$. Határozd meg $x$ és $y$ értékét!`,
    steps: [
      {
        text: `**1. Mediánból $y$ meghatározása:** Mivel $n = 6$ (páros) és az adatok növekvő sorrendben vannak, a medián a $3.$ és $4.$ elem átlaga:
$$
\\frac{8 + y}{2} = 9 \\implies 8 + y = 18 \\implies y = 10.
$$`,
      },
      {
        text: `**2. Átlagból $x$ meghatározása:** A $6$ szám összege $6 \\cdot 9{,}5 = 57$:
$$
4 + x + 8 + 10 + 13 + 14 = 57 \\implies x + 49 = 57 \\implies x = 8.
$$`,
      },
      {
        text: `**3. Ellenőrzés:** A kapott sorozat $4, 8, 8, 10, 13, 14$.
- Növekvő sorrendű: teljesül.
- Egyetlen módusza $8$ (kétszer szerepel, minden más érték egyszer): teljesül.
- Mediánja $\\frac{8+10}{2} = 9$, átlaga $\\frac{57}{6} = 9{,}5$: minden feltétel teljesül!`,
      },
    ],
    answer: `$x = 8$ és $y = 10$.`,
  },

  {
    type: 'example',
    title: 'Hiányzó adatok meghatározása adott átlagból és szórásból',
    difficulty: 2,
    basedOn: 'Hiányzó adatok meghatározása adott jellemzőkből',
    problem: `Egy $5$ elemű adatsor három ismert eleme $4, 6, 8$, a másik két elem $a$ és $b$ ($a \\le b$). Tudjuk, hogy az $5$ szám átlaga $6$, a szórása pedig $2$. Határozd meg $a$ és $b$ értékét!`,
    steps: [
      {
        text: `**1. Egyenlet az átlagból:** Az $5$ szám összege $5 \\cdot 6 = 30$:
$$
4 + 6 + 8 + a + b = 30 \\implies a + b = 12 \\implies b = 12 - a.
$$`,
      },
      {
        text: `**2. Egyenlet a szórásból:** Mivel $\\sigma = 2$, a szórásnégyzet $\\sigma^2 = 4$, tehát az átlagtól ($6$-tól) vett eltérések négyzetösszege $5 \\cdot 4 = 20$:
$$
(4 - 6)^2 + (6 - 6)^2 + (8 - 6)^2 + (a - 6)^2 + (b - 6)^2 = 20.
$$
Mivel $(-2)^2 + 0^2 + 2^2 = 8$, marad:
$$
(a - 6)^2 + (b - 6)^2 = 12.
$$`,
      },
      {
        text: `**3. Behelyettesítés:** Mivel $b = 12 - a$, kapjuk $b - 6 = 6 - a = -(a - 6)$, tehát $(b - 6)^2 = (a - 6)^2$:
$$
2(a - 6)^2 = 12 \\implies (a - 6)^2 = 6 \\implies a - 6 = \\pm \\sqrt{6}.
$$
Mivel $a \\le b$, kapjuk: $a = 6 - \\sqrt{6} \\approx 3{,}55$ és $b = 6 + \\sqrt{6} \\approx 8{,}45$.`,
      },
    ],
    answer: `$a = 6 - \\sqrt{6} \\approx 3{,}55$ és $b = 6 + \\sqrt{6} \\approx 8{,}45$.`,
  },

  {
    type: 'example',
    title: 'Dobozdiagram leolvasása és két osztály összehasonlítása',
    difficulty: 2,
    basedOn: 'A dobozdiagram felépítése és leolvasása',
    problem: `Az alábbi dobozdiagram a 12.A és a 12.B osztály $100$ pontos próbaérettségi eredményeit mutatja.
a) Olvasd le mindkét osztály ötszámos összefoglalását ($x_{\\min}, Q_1, Q_2, Q_3, x_{\\max}$)!
b) Számítsd ki mindkét osztály terjedelmét ($R$) és interkvartilis terjedelmét ($\\text{IQR}$)!
c) Melyik osztály eredménye kiegyensúlyozottabb, és melyikben volt legalább $80$ pontja a tanulók felső negyedének?`,
    figure: <BoxplotComparisonFigure maxWidth={480} />,
    steps: [
      {
        text: `**a)** Az ábráról leolvasható ötszámos összefoglalások:
- **12.A:** $x_{\\min} = 30$, $Q_1 = 52$, $Q_2 = 68$, $Q_3 = 80$, $x_{\\max} = 95$.
- **12.B:** $x_{\\min} = 20$, $Q_1 = 40$, $Q_2 = 65$, $Q_3 = 86$, $x_{\\max} = 98$.`,
      },
      {
        text: `**b)** A terjedelem és az interkvartilis terjedelem:
- **12.A:** $R_A = 95 - 30 = 65$ pont, $\\text{IQR}_A = 80 - 52 = 28$ pont.
- **12.B:** $R_B = 98 - 20 = 78$ pont, $\\text{IQR}_B = 86 - 40 = 46$ pont.`,
      },
      {
        text: `**c)** A **12.A** osztály eredménye kiegyensúlyozottabb, mert mind a terjedelme ($65 < 78$), mind az interkvartilis terjedelme ($28 < 46$) kisebb. A felső negyed határa $Q_3$: mindkét osztályban $Q_3 \\ge 80$ ($80$, illetve $86$), tehát **mindkét osztályban** legalább $80$ pontot ért el a tanulók felső $25\\%$-a!`,
      },
    ],
    answer: `a) 12.A: $30, 52, 68, 80, 95$; 12.B: $20, 40, 65, 86, 98$. b) 12.A: $R = 65, \\text{IQR} = 28$; 12.B: $R = 78, \\text{IQR} = 46$. c) A 12.A kiegyensúlyozottabb; a felső negyed mindkét osztályban elérte a $80$ pontot.`,
  },

  // ── 8–11. EMELT példák ───────────────────────────────────────
  {
    type: 'example',
    levels: EMELT,
    title: 'Kvartilisek kiszámítása és kiugró érték vizsgálata',
    difficulty: 2,
    basedOn: 'Kvartilisek kiszámítása és dobozdiagram készítése',
    problem: `Egy $11$ elemű adatsor: $18, 22, 25, 21, 30, 24, 27, 19, 26, 23, 55$.
a) Határozd meg a dobozdiagramhoz szükséges öt nevezetes értéket és az interkvartilis terjedelmet!
b) A Tukey-féle $1{,}5 \\cdot \\text{IQR}$ szabály alapján kiugró értéknek számít-e az $55$?`,
    figure: <OutlierEffectFigure maxWidth={480} />,
    steps: [
      {
        text: `**a)** Először növekvő sorrendbe rendezzük a $11$ adatot:
$$
18,\\; 19,\\; 21,\\; 22,\\; 23,\\; \\mathbf{24},\\; 25,\\; 26,\\; 27,\\; 30,\\; 55.
$$
- $x_{\\min} = 18$, $x_{\\max} = 55$.
- Medián ($6.$ elem): $Q_2 = 24$.
- A $24$-et kivéve az alsó fél: $18, 19, \\mathbf{21}, 22, 23$ ($5$ elem) $\\implies Q_1 = 21$.
- A felső fél: $25, 26, \\mathbf{27}, 30, 55$ ($5$ elem) $\\implies Q_3 = 27$.
- Interkvartilis terjedelem: $\\text{IQR} = Q_3 - Q_1 = 27 - 21 = 6$.`,
      },
      {
        text: `**b)** A felső kiugrási határ a Tukey-szabály szerint:
$$
Q_3 + 1{,}5 \\cdot \\text{IQR} = 27 + 1{,}5 \\cdot 6 = 27 + 9 = 36.
$$
Mivel $55 > 36$, az $55$ egyértelműen **kiugró érték (outlier)**! (Megfigyelhetjük, hogy az átlagot $26{,}36$-ra húzza fel, míg a medián $24$ maradt.)`,
      },
    ],
    answer: `a) $x_{\\min} = 18, Q_1 = 21, Q_2 = 24, Q_3 = 27, x_{\\max} = 55$, $\\text{IQR} = 6$. b) Igen, mert $55 > 36$.`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Statisztikai jellemzők változása lineáris transzformációnál',
    difficulty: 2,
    basedOn: 'A jellemzők változása lineáris transzformációnál',
    problem: `Egy laboratóriumban mért hőmérsékletek Celsius-fokban megadott adatsorának átlaga $\\bar{x} = 20^\\circ\\text{C}$, mediánja $18^\\circ\\text{C}$, terjedelme $15^\\circ\\text{C}$, szórása pedig $\\sigma_x = 3{,}5^\\circ\\text{C}$.
Mekkora lesz az átlag, a medián, a terjedelem, a szórás és a variancia Fahrenheit-fokban, ha az átszámítás képlete $F = 1{,}8 \\cdot C + 32$?`,
    figure: <LinearTransformFigure maxWidth={480} />,
    steps: [
      {
        text: `A transzformáció lineáris: $y_i = a x_i + b$, ahol $a = 1{,}8$ és $b = 32$.`,
      },
      {
        text: `**Helyzetmutatók (átlag, medián):** Mind a szorzás, mind az eltolás hat rájuk:
$$
\\bar{y} = 1{,}8 \\cdot 20 + 32 = 36 + 32 = 68^\\circ\\text{F}, \\qquad \\text{Me}_y = 1{,}8 \\cdot 18 + 32 = 32{,}4 + 32 = 64{,}4^\\circ\\text{F}.
$$`,
      },
      {
        text: `**Szóródási mutatók (terjedelem, szórás, variancia):** A $+32$ eltolás **nem** változtatja meg őket, csak a szorzó ($a = 1{,}8$):
$$
R_y = \\lvert 1{,}8 \\rvert \\cdot 15 = 27^\\circ\\text{F}, \\qquad \\sigma_y = \\lvert 1{,}8 \\rvert \\cdot 3{,}5 = 6{,}3^\\circ\\text{F},
$$
$$
\\sigma_y^2 = (1{,}8)^2 \\cdot (3{,}5)^2 = 6{,}3^2 = 39{,}69\\;(^{\\circ}\\text{F})^2.
$$`,
      },
    ],
    answer: `Átlag: $68^\\circ\\text{F}$, medián: $64{,}4^\\circ\\text{F}$, terjedelem: $27^\\circ\\text{F}$, szórás: $6{,}3^\\circ\\text{F}$, variancia: $39{,}69$.`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Két részcsoport egyesített átlaga és szórása',
    difficulty: 3,
    basedOn: 'A szórás gyorsított képlete és részcsoportok egyesítése',
    problem: `Egy versenyen a $12$ fős budapesti csapat átlagpontszáma $70$, szórása $5$; a $8$ fős vidéki csapat átlagpontszáma $80$, szórása $10$. Számítsd ki a $20$ fős egyesített mezőny átlagát és szórását két tizedesjegyre kerekítve!`,
    steps: [
      {
        text: `**1. Egyesített átlag:**
$$
\\bar{x} = \\frac{12 \\cdot 70 + 8 \\cdot 80}{12 + 8} = \\frac{840 + 640}{20} = \\frac{1480}{20} = 74\\text{ pont}.
$$`,
      },
      {
        text: `**2. A két csoport négyzetösszege** a $\\sum x_i^2 = n(\\sigma^2 + \\bar{x}^2)$ képlettel:
$$
S_1 = 12 \\cdot (5^2 + 70^2) = 12 \\cdot (25 + 4900) = 12 \\cdot 4925 = 59\\,100,
$$
$$
S_2 = 8 \\cdot (10^2 + 80^2) = 8 \\cdot (100 + 6400) = 8 \\cdot 6500 = 52\\,000.
$$`,
      },
      {
        text: `**3. Egyesített szórásnégyzet és szórás:**
$$
\\sigma_{\\text{össz}}^2 = \\frac{S_1 + S_2}{20} - \\bar{x}^2 = \\frac{59\\,100 + 52\\,000}{20} - 74^2 = \\frac{111\\,100}{20} - 5476 = 5555 - 5476 = 79.
$$
Innen az egyesített szórás:
$$
\\sigma_{\\text{össz}} = \\sqrt{79} \\approx 8{,}89\\text{ pont}.
$$`,
      },
    ],
    answer: `Egyesített átlag: $74$ pont; egyesített szórás: $\\sqrt{79} \\approx 8{,}89$ pont.`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Osztályba sorolt adatok becsült átlaga és szórása',
    difficulty: 3,
    basedOn: 'Osztályba sorolt adatok becsült átlaga és szórása',
    problem: `Egy $20$ fős futócsoport $5\\text{ km}$-es futóidejét (percben) osztályközökbe sorolták:
- $[10; 20)$: $4$ fő, $[20; 30)$: $8$ fő, $[30; 40)$: $6$ fő, $[40; 50]$: $2$ fő.
Add meg a móduszosztályt, a mediánosztályt, valamint számítsd ki az adatok becsült átlagát és becsült szórását!`,
    figure: <GroupedDataMeanFigure maxWidth={480} />,
    steps: [
      {
        text: `**1. Módusz- és mediánosztály:**
- A legnagyobb gyakoriságú osztály a $[20; 30)$ ($8$ fő), tehát ez a **móduszosztály**.
- A halmozott gyakoriságok: $4,\\; 12,\\; 18,\\; 20$. Mivel $n = 20$, a $10.$ és $11.$ adat adja a mediánt — mindkettő a $[20; 30)$ osztályba esik, így ez a **mediánosztály** is.`,
      },
      {
        text: `**2. Osztályközepek és becsült átlag:** Az osztályközepek $c_1 = 15$, $c_2 = 25$, $c_3 = 35$, $c_4 = 45$.
$$
\\bar{x} \\approx \\frac{4 \\cdot 15 + 8 \\cdot 25 + 6 \\cdot 35 + 2 \\cdot 45}{20} = \\frac{60 + 200 + 210 + 90}{20} = \\frac{560}{20} = 28\\text{ perc}.
$$`,
      },
      {
        text: `**3. Becsült szórás:**
$$
\\sigma^2 \\approx \\frac{4(15-28)^2 + 8(25-28)^2 + 6(35-28)^2 + 2(45-28)^2}{20}
= \\frac{4 \\cdot 169 + 8 \\cdot 9 + 6 \\cdot 49 + 2 \\cdot 289}{20}
= \\frac{676 + 72 + 294 + 578}{20} = \\frac{1620}{20} = 81.
$$
Innen a becsült szórás: $\\sigma \\approx \\sqrt{81} = 9\\text{ perc}$.`,
      },
    ],
    answer: `Módusz- és mediánosztály: $[20; 30)$; becsült átlag: $28$ perc; becsült szórás: $9$ perc.`,
  },

  // ── 5 Tipikus hiba ───────────────────────────────────────────
  {
    type: 'mistake',
    title: 'Medián keresése sorba rendezés nélkül',
    wrong: `A $12, 4, 15, 7, 9$ adatsor mediánja $15$, mert az áll középen.`,
    why: `A medián **nem** az eredeti, rendezetlen lista középső eleme, hanem a **növekvő (vagy csökkenő) sorrendbe rendezett** adatsor közepe!`,
    right: `Először rendezd sorba: $4, 7, \\mathbf{9}, 12, 15 \\implies$ a medián **$9$**!`,
  },
  {
    type: 'mistake',
    title: 'Eltérő létszámú csoportok átlagának egyszerű átlagolása',
    wrong: `Az A csoportban ($10$ fő) az átlag $3{,}0$, a B csoportban ($30$ fő) az átlag $5{,}0$, tehát az egyesített átlag $\\frac{3{,}0 + 5{,}0}{2} = 4{,}0$.`,
    why: `A két csoport létszáma **nem egyenlő**! A $30$ fős csoport háromszor akkora súllyal esik latba, mint a $10$ fős csoport.`,
    right: `Használj **súlyozott átlagot**: $\\bar{x} = \\frac{10 \\cdot 3{,}0 + 30 \\cdot 5{,}0}{10 + 30} = \\frac{180}{40} = 4{,}5$.`,
  },
  {
    type: 'mistake',
    title: 'Szórásnál a gyökvonás elfelejtése (variancia vs szórás)',
    wrong: `A $2, 4, 6$ adatsor átlaga $4$, szórása $\\frac{(-2)^2 + 0^2 + 2^2}{3} = \\frac{8}{3} \\approx 2{,}67$.`,
    why: `Az eltérésnégyzetek átlaga a **szórásnégyzet (variancia, $\\sigma^2$)**, nem a szórás! Ha lemarad a négyzetgyök, teljesen más számot (és négyzetre emelt mértékegységet) kapsz.`,
    right: `A végén mindig vonj négyzetgyököt: $\\sigma = \\sqrt{\\frac{8}{3}} \\approx 1{,}63$.`,
  },
  {
    type: 'mistake',
    title: 'Eltolásnál a szórás és terjedelem megváltoztatása',
    wrong: `Ha egy adatsor szórása $\\sigma = 4$ és terjedelme $R = 12$, és minden adathoz hozzáadunk $5$-öt, akkor az új szórás $9$, az új terjedelem $17$ lesz.`,
    why: `Ha minden adatot ugyanannyival ($+5$-tel) eltolunk, az adatok **egymástól és az átlagtól mért távolsága nem változik**!`,
    right: `Az eltolás ($+b$) csak a középértékeket (átlag, medián, módusz) tolja el $+b$-vel; a **szórás ($4$) és a terjedelem ($12$) változatlan marad**!`,
  },
  {
    type: 'mistake',
    title: 'Módusznak a legnagyobb gyakoriság megadása az adatérték helyett',
    wrong: `A $2, 5, 5, 5, 8, 9$ adatsor módusza $3$, mert az $5$-ös háromszor fordul elő.`,
    why: `A $3$ a legnagyobb **gyakoriság**, nem maga a leggyakoribb adatérték! Gyakorisági táblázatnál ez különösen gyakori elnézés.`,
    right: `A módusz mindig maga az **adatérték**: itt $\\text{Mo} = 5$ (amelynek gyakorisága $3$).`,
  },

  // ── 4 OH-pontozású érettségi mintafeladat ────────────────────
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű II. rész – Dolgozatjegyek statisztikai elemzése',
    points: 12,
    problem: `Egy $20$ fős osztály történelem dolgozatának jegyei a következők:
- $1$-es: $1$ fő, $2$-es: $3$ fő, $3$-as: $5$ fő, $4$-es: $7$ fő, $5$-ös: $4$ fő.
a) Határozd meg az adatsor móduszát, mediánját és terjedelmét!
b) Számítsd ki az osztály átlagát és a jegyek szórását két tizedesjegyre kerekítve!
c) Két hiányzó tanuló utólag megírta a dolgozatot, és mindketten $5$-öst kaptak. Mennyivel nőtt az osztály átlaga (két tizedesjegyre kerekítve)?`,
    steps: [
      {
        text: `**a)**
- **Módusz:** a legtöbben ($7$ fő) $4$-est kaptak, így $\\text{Mo} = 4$.
- **Terjedelem:** $R = 5 - 1 = 4$.
- **Medián:** A halmozott gyakoriságok: $1, 4, 9, 16, 20$. Mivel $n = 20$ (páros), a $10.$ és $11.$ tanuló jegye adja a mediánt; mindkettő a $4$-esek közé esik, így $\\text{Me} = \\frac{4 + 4}{2} = 4$.`,
      },
      {
        text: `**b)** A jegyek összege:
$$
1 \\cdot 1 + 3 \\cdot 2 + 5 \\cdot 3 + 7 \\cdot 4 + 4 \\cdot 5 = 1 + 6 + 15 + 28 + 20 = 70.
$$
Az átlag: $\\bar{x} = \\frac{70}{20} = 3{,}5$.
A szórásnégyzet:
$$
\\sigma^2 = \\frac{1(1-3{,}5)^2 + 3(2-3{,}5)^2 + 5(3-3{,}5)^2 + 7(4-3{,}5)^2 + 4(5-3{,}5)^2}{20}
= \\frac{6{,}25 + 6{,}75 + 1{,}25 + 1{,}75 + 9{,}00}{20} = \\frac{25}{20} = 1{,}25.
$$
A szórás: $\\sigma = \\sqrt{1{,}25} \\approx 1{,}12$.`,
      },
      {
        text: `**c)** A két új $5$-össel a jegyek összege $70 + 2 \\cdot 5 = 80$, a létszám $22$ fő. Az új átlag:
$$
\\bar{x}_{\\text{új}} = \\frac{80}{22} \\approx 3{,}636 \\approx 3{,}64.
$$
A növekedés: $3{,}636 - 3{,}5 = 0{,}136 \\approx 0{,}14$.`,
      },
    ],
    answer: `a) $\\text{Mo} = 4$, $\\text{Me} = 4$, $R = 4$. b) $\\bar{x} = 3{,}5$, $\\sigma \\approx 1{,}12$. c) Az átlag kb. $0{,}14$-del nőtt.`,
    scoring: [
      'a) Módusz ($4$), terjedelem ($4$) és medián ($4$) helyes megadása: **3 pont** ($1+1+1$).',
      'b) Átlag ($3{,}5$): **2 pont**; szórás képletének felírása és $\\sigma^2 = 1{,}25$: **2 pont**; $\\sigma \\approx 1{,}12$: **2 pont**.',
      'c) Új összeg ($80$) és új létszám ($22$): **1 pont**; $\\bar{x}_{\\text{új}} \\approx 3{,}64$ és a $0{,}14$-es növekedés: **2 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű II. rész – Hiányzó adatok és dobozdiagram',
    points: 10,
    problem: `Egy $7$ elemű, egész számokból álló adatsor öt ismert eleme: $6, 8, 10, 14, 17$. A két hiányzó elem $a$ és $b$ ($a < b$).
a) Határozd meg $a$ és $b$ értékét, ha tudjuk, hogy az adatsor átlaga $12$, egyetlen módusza pedig $14$!
b) Add meg a kapott $7$ elemű adatsor mediánját és terjedelmét!
c) Egy másik $7$ elemű adatsor dobozdiagramjáról leolvastuk: $x_{\\min} = 5$, $Q_1 = 9$, $Q_2 = 13$, $Q_3 = 18$, $x_{\\max} = 23$. Számítsd ki az interkvartilis terjedelmet és a teljes terjedelmet!`,
    steps: [
      {
        text: `**a)** Mivel az egyetlen módusz $14$, a $14$-nek legalább kétszer kell szerepelnie, tehát $a$ és $b$ közül legalább az egyik egyenlő $14$-gyel.
Az átlag $12$, így a $7$ szám összege $7 \\cdot 12 = 84$. Az $5$ ismert szám összege $6 + 8 + 10 + 14 + 17 = 55$, tehát:
$$
a + b = 84 - 55 = 29.
$$
Mivel egyikük $14$, a másik $29 - 14 = 15$. Az $a < b$ feltétel miatt $a = 14$ és $b = 15$. Ellenőrzés: a $6, 8, 10, 14, 14, 15, 17$ adatsor egyetlen módusza valóban $14$, átlaga $\\frac{84}{7} = 12$.`,
      },
      {
        text: `**b)** A sorba rendezett $7$ elemű adatsor ($6, 8, 10, \\mathbf{14}, 14, 15, 17$) középső ($4.$) eleme a medián: $\\text{Me} = 14$. A terjedelem $R = 17 - 6 = 11$.`,
      },
      {
        text: `**c)** A dobozdiagramból:
$$
\\text{IQR} = Q_3 - Q_1 = 18 - 9 = 9, \\qquad R = x_{\\max} - x_{\\min} = 23 - 5 = 18.
$$`,
      },
    ],
    answer: `a) $a = 14$, $b = 15$. b) $\\text{Me} = 14$, $R = 11$. c) $\\text{IQR} = 9$, $R = 18$.`,
    scoring: [
      'a) Összeg felírása ($a + b = 29$) és a módusz feltétel alkalmazása ($a = 14, b = 15$): **4 pont**.',
      'b) Sorba rendezés, medián ($14$) és terjedelem ($11$): **3 pont**.',
      'c) $\\text{IQR} = 9$ és $R = 18$ kiszámítása: **3 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Kvartilisek, transzformáció és szórás',
    points: 14,
    problem: `Egy $10$ fős sportcsoport napi edzésideje (percben) növekvő sorrendben:
$$
30,\\; 35,\\; 40,\\; 45,\\; 50,\\; 50,\\; 55,\\; 60,\\; 65,\\; 70.
$$
a) Határozd meg a dobozdiagram elkészítéséhez szükséges öt nevezetes értéket és az interkvartilis terjedelmet!
b) Számítsd ki az adatsor átlagát és szórását két tizedesjegyre kerekítve!
c) A következő héten mindenki az edzésidejét $20\\%$-kal megnöveli, majd utána még $10$ perc nyújtást is beiktat ($y_i = 1{,}2 x_i + 10$). Számítsd ki az új adatsor átlagát, mediánját, interkvartilis terjedelmét és szórását anélkül, hogy az új adatokat egyenként kiszámolnád!`,
    steps: [
      {
        text: `**a)** Mivel $n = 10$ (páros):
- $x_{\\min} = 30$, $x_{\\max} = 70$.
- Medián ($5.$ és $6.$ elem átlaga): $Q_2 = \\frac{50 + 50}{2} = 50$.
- Alsó fél ($30, 35, \\mathbf{40}, 45, 50$): $Q_1 = 40$.
- Felső fél ($50, 55, \\mathbf{60}, 65, 70$): $Q_3 = 60$.
- $\\text{IQR} = 60 - 40 = 20$ perc.`,
      },
      {
        text: `**b)** Az összeg $30 + 35 + 40 + 45 + 50 + 50 + 55 + 60 + 65 + 70 = 500$, tehát $\\bar{x} = \\frac{500}{10} = 50$ perc.
Az eltérések $50$-től: $-20, -15, -10, -5, 0, 0, +5, +10, +15, +20$.
A négyzetösszeg: $2 \\cdot (400 + 225 + 100 + 25) = 2 \\cdot 750 = 1500$.
Innen $\\sigma^2 = \\frac{1500}{10} = 150$, tehát $\\sigma = \\sqrt{150} \\approx 12{,}25$ perc.`,
      },
      {
        text: `**c)** A $y_i = 1{,}2 x_i + 10$ lineáris transzformáció szabályai alapján:
- Új átlag: $\\bar{y} = 1{,}2 \\cdot 50 + 10 = 70$ perc.
- Új medián: $\\text{Me}_y = 1{,}2 \\cdot 50 + 10 = 70$ perc.
- Új IQR: $\\text{IQR}_y = 1{,}2 \\cdot 20 = 24$ perc (a $+10$ nem hat rá).
- Új szórás: $\\sigma_y = 1{,}2 \\cdot \\sqrt{150} \\approx 1{,}2 \\cdot 12{,}2474 \\approx 14{,}70$ perc.`,
      },
    ],
    answer: `a) $30, 40, 50, 60, 70$; $\\text{IQR} = 20$. b) $\\bar{x} = 50$, $\\sigma \\approx 12{,}25$. c) $\\bar{y} = 70$, $\\text{Me}_y = 70$, $\\text{IQR}_y = 24$, $\\sigma_y \\approx 14{,}70$.`,
    scoring: [
      'a) Ötszámos összefoglalás ($30, 40, 50, 60, 70$) és $\\text{IQR} = 20$: **4 pont**.',
      'b) Átlag ($50$) és szórás ($\\sqrt{150} \\approx 12{,}25$): **4 pont**.',
      'c) $\\bar{y} = 70$ és $\\text{Me}_y = 70$: **2 pont**; $\\text{IQR}_y = 24$ és $\\sigma_y \\approx 14{,}70$ (az eltolás elhagyásával): **4 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Két részcsoport egyesítése és gyorsított szórás',
    points: 12,
    problem: `Egy fizika versenyen az A teremben $15$ diák írt dolgozatot: átlaguk $40$ pont, szórásuk $6$ pont lett. A B teremben $10$ diák írt: átlaguk $50$ pont, szórásuk $8$ pont lett.
a) Számítsd ki a $25$ diák együttes átlagát!
b) Határozd meg mindkét terem pontszámainak négyzetösszegét, majd számítsd ki az egyesített $25$ fős csoport szórását két tizedesjegyre kerekítve!
c) Ha utólag minden versenyző pontszámát $p_{\\text{új}} = 2p - 10$ képlettel skálázzák át, mennyi lesz az egyesített mezőny új átlaga és új szórása?`,
    steps: [
      {
        text: `**a)** Egyesített átlag:
$$
\\bar{x} = \\frac{15 \\cdot 40 + 10 \\cdot 50}{15 + 10} = \\frac{600 + 500}{25} = \\frac{1100}{25} = 44\\text{ pont}.
$$`,
      },
      {
        text: `**b)** A $\\sum x_i^2 = n(\\sigma^2 + \\bar{x}^2)$ képlettel:
$$
S_A = 15 \\cdot (6^2 + 40^2) = 15 \\cdot (36 + 1600) = 15 \\cdot 1636 = 24\\,540,
$$
$$
S_B = 10 \\cdot (8^2 + 50^2) = 10 \\cdot (64 + 2500) = 10 \\cdot 2564 = 25\\,640.
$$
Az összesített négyzetösszeg $S = 24\\,540 + 25\\,640 = 50\\,180$. Az egyesített szórásnégyzet:
$$
\\sigma^2 = \\frac{50\\,180}{25} - 44^2 = 2007{,}2 - 1936 = 71{,}2.
$$
Innen az egyesített szórás: $\\sigma = \\sqrt{71{,}2} \\approx 8{,}44$ pont.`,
      },
      {
        text: `**c)** A $p_{\\text{új}} = 2p - 10$ transzformáció után:
- Új átlag: $\\bar{x}_{\\text{új}} = 2 \\cdot 44 - 10 = 78$ pont.
- Új szórás: $\\sigma_{\\text{új}} = 2 \\cdot \\sqrt{71{,}2} \\approx 16{,}88$ pont.`,
      },
    ],
    answer: `a) $\\bar{x} = 44$ pont. b) $S_A = 24\\,540$, $S_B = 25\\,640$, $\\sigma \\approx 8{,}44$ pont. c) $\\bar{x}_{\\text{új}} = 78$ pont, $\\sigma_{\\text{új}} \\approx 16{,}88$ pont.`,
    scoring: [
      'a) Egyesített átlag ($44$ pont): **2 pont**.',
      'b) $S_A = 24\\,540$ és $S_B = 25\\,640$ kiszámítása: **4 pont**; $\\sigma^2 = 71{,}2$ és $\\sigma \\approx 8{,}44$: **3 pont**.',
      'c) Új átlag ($78$) és új szórás ($16{,}88$): **3 pont**.',
    ],
  },
];
