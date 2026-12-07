import type { GradLessonBlock, GradLevel } from '../../../types';
import { BaseAddition, BitGrouping, DivisionLadder, ToDecimalExpansion, UnknownBaseSchema } from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 3.2 Számrendszerek – KIDOLGOZOTT FELADATOK.
 * A `basedOn` mezők a Tananyag (theory.tsx) szakaszcímeit hivatkozzák PONTOSAN.
 */
export const szamrendszerekExamples: GradLessonBlock[] = [
  // ── Alapfeladatok ──────────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Átváltás kettesből és ötösből 10-esbe',
    difficulty: 1,
    basedOn: 'Átváltás más számrendszerből 10-esbe',
    levels: KOZEP,
    problem: `Írd fel 10-es számrendszerben az alábbi számokat!
a) $110101_2$
b) $304_5$`,
    steps: [
      {
        text: `**a)** Jobbról balra a 2 hatványai: $2^0 = 1,\\; 2^1 = 2,\\; 2^2 = 4,\\; 2^3 = 8,\\; 2^4 = 16,\\; 2^5 = 32$.
$$
110101_2 = 1 \\cdot 32 + 1 \\cdot 16 + 0 \\cdot 8 + 1 \\cdot 4 + 0 \\cdot 2 + 1 \\cdot 1 = 32 + 16 + 4 + 1 = 53.
$$`,
      },
      {
        text: `**b)** Az 5 hatványai jobbról balra: $5^0 = 1,\\; 5^1 = 5,\\; 5^2 = 25$.
$$
304_5 = 3 \\cdot 25 + 0 \\cdot 5 + 4 \\cdot 1 = 75 + 0 + 4 = 79.
$$`,
        figure: <ToDecimalExpansion digits={['3', '0', '4']} base={5} />,
      },
    ],
    answer: `a) $53$; b) $79$.`,
  },
  {
    type: 'example',
    title: 'Átváltás 10-esből kettesbe és hármasba',
    difficulty: 1,
    basedOn: 'Átváltás 10-esből más számrendszerbe',
    problem: `Írd fel a $45_{10}$ számot
a) 2-es számrendszerben;
b) 3-as számrendszerben!`,
    steps: [
      {
        text: `**a)** Ismételt maradékos osztással 2-vel (a maradékokat alulról felfelé olvassuk ki):
$45 = 2 \\cdot 22 + 1$, $22 = 2 \\cdot 11 + 0$, $11 = 2 \\cdot 5 + 1$, $5 = 2 \\cdot 2 + 1$, $2 = 2 \\cdot 1 + 0$, $1 = 2 \\cdot 0 + 1$.
Eredmény: $101101_2$. (Ellenőrzés: $32 + 8 + 4 + 1 = 45$ ✓.)`,
        figure: <DivisionLadder value={45} base={2} />,
      },
      {
        text: `**b)** Ismételt maradékos osztással 3-mal:
- $45 : 3 = 15$, maradék **$0$**
- $15 : 3 = 5$, maradék **$0$**
- $5 : 3 = 1$, maradék **$2$**
- $1 : 3 = 0$, maradék **$1$**

Alulról felfelé olvasva: $1200_3$. (Ellenőrzés: $1 \\cdot 27 + 2 \\cdot 9 = 45$ ✓.)`,
      },
    ],
    answer: `a) $101101_2$; b) $1200_3$.`,
  },
  {
    type: 'example',
    title: 'Kettes, nyolcas és tizenhatos átváltások',
    difficulty: 1,
    basedOn: 'A kettes, nyolcas és tizenhatos számrendszer',
    levels: KOZEP,
    problem: `a) Add meg a $\\text{2B}_{16}$ szám értékét 10-es számrendszerben!
b) Írd fel a $11010110_2$ számot 8-as és 16-os számrendszerben közvetlen bitcsoportosítással!`,
    steps: [
      {
        text: `**a)** A 16-os számrendszerben $\\text{B} = 11$, tehát
$$
\\text{2B}_{16} = 2 \\cdot 16^1 + 11 \\cdot 16^0 = 32 + 11 = 43.
$$`,
      },
      {
        text: `**b)** 8-asba ($8 = 2^3$) jobbról 3-as csoportokkal: $011\\mid 010\\mid 110 \\to 326_8$.
16-osba ($16 = 2^4$) jobbról 4-es csoportokkal: $1101\\mid 0110 \\to \\text{D6}_{16}$ (mert $1101_2 = 13 = \\text{D}$).`,
        figure: <BitGrouping />,
      },
    ],
    answer: `a) $43$; b) $326_8$ és $\\text{D6}_{16}$.`,
  },

  // ── Közepes feladatok ──────────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Különböző alapú számok rendezése',
    difficulty: 2,
    basedOn: 'Számjegyek száma és összehasonlítás',
    problem: `Rendezd növekvő sorrendbe az alábbi négy számot:
$$
101110_2, \\quad 55_8, \\quad 143_5, \\quad \\text{2E}_{16}.
$$`,
    steps: [
      {
        text: `Mindegyiket átváltjuk 10-es számrendszerbe:
- $101110_2 = 32 + 8 + 4 + 2 = 46$
- $55_8 = 5 \\cdot 8 + 5 = 45$
- $143_5 = 1 \\cdot 25 + 4 \\cdot 5 + 3 = 48$
- $\\text{2E}_{16} = 2 \\cdot 16 + 14 = 46$ (mivel $\\text{E} = 14$).`,
      },
      {
        text: `A 10-es értékek sorrendje: $45 < 46 = 46 < 48$, tehát $55_8 < 101110_2 = \\text{2E}_{16} < 143_5$.`,
      },
    ],
    answer: `$55_8 < 101110_2 = \\text{2E}_{16} < 143_5$.`,
  },
  {
    type: 'example',
    title: 'Átváltás két nem 10-es számrendszer között',
    difficulty: 2,
    basedOn: 'Átváltás két nem 10-es számrendszer között',
    problem: `a) Írd fel a $214_5$ számot 3-as számrendszerben!
b) Írd fel a $74_9$ számot 3-as számrendszerben 10-es köztes lépés nélkül!`,
    steps: [
      {
        text: `**a)** Először 10-esbe váltjuk: $214_5 = 2 \\cdot 25 + 1 \\cdot 5 + 4 = 59_{10}$.`,
      },
      {
        text: `Ezután $59$-et osztjuk maradékosan 3-mal:
$59 = 3 \\cdot 19 + 2$, $19 = 3 \\cdot 6 + 1$, $6 = 3 \\cdot 2 + 0$, $2 = 3 \\cdot 0 + 2$.
Alulról felfelé: $2012_3$. (Ell.: $2 \\cdot 27 + 0 + 3 + 2 = 59$ ✓.)`,
      },
      {
        text: `**b)** Mivel $9 = 3^2$, minden 9-es számjegyet közvetlenül **2 darab** 3-as számjegyre bontunk:
$7 = 2 \\cdot 3 + 1 = 21_3$, és $4 = 1 \\cdot 3 + 1 = 11_3$.
Egymás mellé írva: $74_9 = 2111_3$. (Ell.: $7 \\cdot 9 + 4 = 67$, és $54 + 9 + 3 + 1 = 67$ ✓.)`,
      },
    ],
    answer: `a) $2012_3$; b) $2111_3$.`,
  },
  {
    type: 'example',
    title: 'Jegyszám és háromjegyű számok darabszáma',
    difficulty: 2,
    basedOn: 'Számjegyek száma és összehasonlítás',
    levels: KOZEP,
    problem: `a) Hány számjegyből áll a $500_{10}$ a kettes számrendszerben?
b) Hány háromjegyű pozitív egész szám létezik a 4-es számrendszerben?`,
    steps: [
      {
        text: `**a)** Keressük a $2$ szomszédos hatványait $500$ körül:
$$
2^8 = 256 \\le 500 < 512 = 2^9.
$$
Mivel $2^{k-1} \\le 500 < 2^k$ pontosan $k = 9$ esetén teljesül, a szám **9-jegyű** kettesben.`,
      },
      {
        text: `**b)** A legkisebb háromjegyű 4-es szám $100_4 = 4^2 = 16$, a legnagyobb $333_4 = 4^3 - 1 = 63$.
A darabszám: $63 - 16 + 1 = 48$. (Kombinatorikusan is: az első jegy 3-féle ($1, 2, 3$), a másik kettő 4-4-féle, tehát $3 \\cdot 4 \\cdot 4 = 48$.)`,
      },
    ],
    answer: `a) $9$ számjegyből; b) $48$ darab háromjegyű szám létezik.`,
  },

  // ── Nehezebb feladatok ─────────────────────────────────────
  { type: 'section', title: 'Nehezebb feladatok' },
  {
    type: 'example',
    title: 'Számjegycsere két számrendszerben',
    difficulty: 3,
    basedOn: 'Átváltás más számrendszerből 10-esbe',
    problem: `Egy pozitív egész szám 7-es számrendszerben kétjegyű, 9-es számrendszerben pedig pontosan ugyanazzal a két számjeggyel, de **fordított sorrendben** írható fel. Melyik ez a szám (10-es számrendszerben)?`,
    steps: [
      {
        text: `Jelöljük a két számjegyet $x$-szel és $y$-nal: a szám $\\overline{xy}_7 = \\overline{yx}_9$.
Mivel mindkét alak kétjegyű és mindkét számjegy szerepel a 7-es számrendszerben is, $x, y \\in \\{1, 2, 3, 4, 5, 6\\}$.`,
      },
      {
        text: `Írjuk fel mindkét oldalt 10-es számrendszerben:
$$
7x + y = 9y + x \\implies 6x = 8y \\implies 3x = 4y.
$$`,
      },
      {
        text: `Mivel $\\operatorname{lnko}(3; 4) = 1$, ezért $4 \\mid x$ és $3 \\mid y$. A $1 \\le x, y \\le 6$ feltétel miatt az egyetlen megoldás $x = 4$ és $y = 3$.`,
      },
      {
        text: `A szám 10-esben: $43_7 = 4 \\cdot 7 + 3 = 31$. Ellenőrzés 9-esben: $34_9 = 3 \\cdot 9 + 4 = 31$ ✓.`,
      },
    ],
    answer: `A keresett szám a $31$.`,
  },

  // ── Emelt szintű feladatok ─────────────────────────────────
  { type: 'section', title: 'Emelt szintű feladatok', levels: EMELT },
  {
    type: 'example',
    title: 'Írásbeli összeadás és kivonás 6-os számrendszerben',
    difficulty: 2,
    basedOn: 'Összeadás és kivonás más alapú számrendszerben',
    levels: EMELT,
    problem: `Végezd el közvetlenül 6-os számrendszerben az alábbi műveleteket, majd ellenőrizd 10-es számrendszerben!
a) $453_6 + 345_6$
b) $512_6 - 245_6$`,
    figure: <BaseAddition />,
    steps: [
      {
        text: `**a) Összeadás 6-osban** (átvitel 6-nál):
- Egyesek: $3 + 5 = 8 = 1 \\cdot 6 + 2$ → leírjuk **$2$**, átvitel $1$.
- Hatosok: $5 + 4 + 1 = 10 = 1 \\cdot 6 + 4$ → leírjuk **$4$**, átvitel $1$.
- 36-osok: $4 + 3 + 1 = 8 = 1 \\cdot 6 + 2$ → leírjuk **$2$**, átvitel $1$.
- 216-osok: **$1$**.
Eredmény: $1242_6$. (Ell.: $177 + 137 = 314 = 216 + 72 + 24 + 2$ ✓.)`,
      },
      {
        text: `**b) Kivonás 6-osban** (kölcsönzés = $+6$):
- Egyesek: $2 < 5$, kölcsönzünk 1-et a hatosoktól → $(2 + 6) - 5 = 3$; a hatosoknál $1 - 1 = 0$ marad.
- Hatosok: $0 < 4$, kölcsönzünk 1-et a 36-osoktól → $(0 + 6) - 4 = 2$; a 36-osoknál $5 - 1 = 4$ marad.
- 36-osok: $4 - 2 = 2$.
Eredmény: $223_6$. (Ell.: $188 - 101 = 87 = 72 + 12 + 3$ ✓.)`,
      },
    ],
    answer: `a) $1242_6$; b) $223_6$.`,
  },
  {
    type: 'example',
    title: 'Írásbeli szorzás 4-es számrendszerben',
    difficulty: 2,
    basedOn: 'Szorzás más alapú számrendszerben',
    levels: EMELT,
    problem: `Számítsd ki közvetlenül 4-es számrendszerben a $23_4 \\cdot 13_4$ szorzatot!`,
    steps: [
      {
        text: `**1. részletszorzat ($23_4 \\cdot 3_4$):**
- $3 \\cdot 3 = 9 = 2 \\cdot 4 + 1$ → leírjuk **$1$**, átvitel $2$.
- $2 \\cdot 3 + 2 = 8 = 2 \\cdot 4 + 0$ → leírjuk **$20$**.
Így $23_4 \\cdot 3_4 = 201_4$.`,
      },
      {
        text: `**2. részletszorzat ($23_4 \\cdot 10_4$):** egyszerűen egy $0$ kerül a végére: $230_4$.`,
      },
      {
        text: `**Összeadás 4-esben ($230_4 + 201_4$):**
- Egyesek: $0 + 1 = 1$.
- Négyesek: $3 + 0 = 3$.
- 16-osok: $2 + 2 = 4 = 1 \\cdot 4 + 0$ → leírjuk **$10$**.
Eredmény: $1031_4$. (Ell. 10-esben: $11 \\cdot 7 = 77$, és $64 + 0 + 12 + 1 = 77$ ✓.)`,
      },
    ],
    answer: `$23_4 \\cdot 13_4 = 1031_4$.`,
  },
  {
    type: 'example',
    title: 'Oszthatóság 14-gyel a 7-es számrendszerben',
    difficulty: 3,
    basedOn: 'Oszthatósági szabályok más alapú számrendszerben',
    levels: EMELT,
    problem: `Határozd meg az összes $x, y$ számjegyet úgy, hogy a $\\overline{3x5y}_7$ négyjegyű, 7-es számrendszerbeli szám osztható legyen $14$-gyel!`,
    steps: [
      {
        text: `Mivel $14 = 2 \\cdot 7$ és $\\operatorname{lnko}(2; 7) = 1$, a szám pontosan akkor osztható $14$-gyel, ha **7-tel és 2-vel is** osztható. (A jegyekre $0 \\le x, y \\le 6$.)`,
      },
      {
        text: `**7-tel való oszthatóság:** a $7$ maga az alapszám, ezért a szám pontosan akkor osztható $7$-tel, ha $0$-ra végződik: $y = 0$.`,
      },
      {
        text: `**2-vel való oszthatóság:** mivel $2 \\mid (7 - 1) = 6$, a 7-es számrendszerben a **számjegyösszeg** dönti el a párosságot!
$$
2 \\mid (3 + x + 5 + 0) = 8 + x \\iff 2 \\mid x.
$$
A 7-es számrendszer páros számjegyei: $x \\in \\{0, 2, 4, 6\\}$.`,
      },
    ],
    answer: `Négy megoldás van: $y = 0$ és $x \\in \\{0, 2, 4, 6\\}$ (a számok: $3050_7,\\; 3250_7,\\; 3450_7,\\; 3650_7$).`,
  },
  {
    type: 'example',
    title: 'Ismeretlen alapú egyenlet szorzattal',
    difficulty: 3,
    basedOn: 'Ismeretlen alapú számrendszeres egyenletek',
    levels: EMELT,
    problem: `Melyik $a$ számrendszerben teljesül a
$$
14_a \\cdot 23_a = 410_a
$$
egyenlőség?`,
    figure: <UnknownBaseSchema />,
    steps: [
      {
        text: `**Kikötés:** $a$ egész szám, és mivel a legnagyobb szereplő számjegy a $4$, ezért $a \\ge 5$.`,
      },
      {
        text: `**Átírás 10-es számrendszerbe:**
$$
(a + 4)(2a + 3) = 4a^2 + a.
$$`,
      },
      {
        text: `**Megoldás:**
$$
2a^2 + 11a + 12 = 4a^2 + a \\implies 2a^2 - 10a - 12 = 0 \\implies a^2 - 5a - 6 = 0.
$$
Szorzattá alakítva: $(a - 6)(a + 1) = 0$, ahonnan $a_1 = 6$, $a_2 = -1$.`,
      },
      {
        text: `**Szűrés és ellenőrzés:** $a_2 = -1$ nem felel meg az $a \\ge 5$ kikötésnek. Az $a = 6$ jó: $14_6 = 10$, $23_6 = 15$, $10 \\cdot 15 = 150 = 4 \\cdot 36 + 1 \\cdot 6 + 0 = 410_6$ ✓.`,
      },
    ],
    answer: `A $6$-os számrendszerben ($a = 6$).`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'A maradékok felülről lefelé való kiolvasása',
    wrong: `$13_{10}$ kettesben: $13 : 2 = 6$ (m. $1$), $6 : 2 = 3$ (m. $0$), $3 : 2 = 1$ (m. $1$), $1 : 2 = 0$ (m. $1$) → „tehát $1011_2$”.`,
    why: `Az első osztás maradéka az **egyesek** helyiértékének számjegye (a legutolsó jegy), nem az első! Így a kapott szám visszafelé van.`,
    right: `A maradékokat mindig **alulról felfelé** olvassuk ki: $13_{10} = 1101_2$ (ellenőrzés: $8 + 4 + 1 = 13$).`,
  },
  {
    type: 'mistake',
    title: 'A kitevők 1-től való számozása 0 helyett',
    wrong: `„$101_2 = 1 \\cdot 2^3 + 0 \\cdot 2^2 + 1 \\cdot 2^1 = 8 + 2 = 10$.”`,
    why: `Minden számrendszerben a jobb szélső számjegy helyiértéke $a^0 = 1$, nem $a^1$! Az 1-től induló számozás minden számot $a$-szorosára nagyít.`,
    right: `$101_2 = 1 \\cdot 2^2 + 0 \\cdot 2^1 + 1 \\cdot 2^0 = 4 + 0 + 1 = 5$.`,
  },
  {
    type: 'mistake',
    title: 'Alapszámmal egyenlő vagy nagyobb számjegy használata',
    wrong: `„$24_5 + 11_5 = 35_5$” vagy „a 4-es számrendszer legnagyobb számjegye a $4$”.`,
    why: `$a$-as számrendszerben csak a $0, 1, \\dots, a - 1$ számjegyek léteznek; maga az $a$ alapszám már $10_a$.`,
    right: `$24_5 + 11_5 = 40_5$ (mert $4 + 1 = 5 = 10_5$), a 4-es számrendszer legnagyobb számjegye pedig a $3$.`,
  },
  {
    type: 'mistake',
    title: '10-es átvitel más alapú összeadásnál',
    levels: EMELT,
    wrong: `„$34_6 + 25_6$: $4 + 5 = 9$, tehát nincs átvitel, leírjuk a $9$-et...”`,
    why: `A 6-os számrendszerben nem $10$-nél, hanem **$6$-nál** történik az átvitel (és 9-es számjegy sincs!).`,
    right: `$4 + 5 = 9 = 1 \\cdot 6 + 3$ (leírjuk a $3$-at, átvitel $1$), majd $3 + 2 + 1 = 6 = 1 \\cdot 6 + 0$, tehát $34_6 + 25_6 = 103_6$.`,
  },
  {
    type: 'mistake',
    title: 'Párosság eldöntése az utolsó jegyből páratlan alapnál',
    levels: EMELT,
    wrong: `„A $23_5$ páratlan szám, mert $3$-ra végződik.”`,
    why: `Az utolsó számjegy csak akkor dönt a 2-vel való oszthatóságról, ha $2 \\mid a$ (azaz az alapszám **páros**). Páratlan alapnál $2 \\mid (a - 1)$, így a számjegyösszeg dönt!`,
    right: `$23_5 = 2 \\cdot 5 + 3 = 13$ (számjegyösszege $2 + 3 = 5$, páratlan), viszont $13_5 = 1 \\cdot 5 + 3 = 8$ **páros** (számjegyösszege $1 + 3 = 4$, páros)!`,
  },

  // ── Így jöhet az érettségin ────────────────────────────────
  { type: 'section', title: 'Így jöhet az érettségin' },
  {
    type: 'exam-task',
    title: 'Középszintű I. részes feladat – Kettesből 10-esbe és 4-esbe',
    levels: KOZEP,
    points: 3,
    problem: `Egy pozitív egész szám kettes számrendszerbeli alakja $101101_2$.
a) Add meg a szám értékét 10-es számrendszerben!
b) Írd fel ugyanezt a számot 4-es számrendszerben!`,
    steps: [
      {
        text: `**a)** $101101_2 = 1 \\cdot 2^5 + 0 \\cdot 2^4 + 1 \\cdot 2^3 + 1 \\cdot 2^2 + 0 \\cdot 2^1 + 1 \\cdot 2^0 = 32 + 8 + 4 + 1 = 45$.`,
      },
      {
        text: `**b)** 1. út (maradékos osztással): $45 = 4 \\cdot 11 + 1$, $11 = 4 \\cdot 2 + 3$, $2 = 4 \\cdot 0 + 2$ → alulról felfelé $231_4$.
(2. út, 2-es bitcsoportokkal, mivel $4 = 2^2$: $10\\mid 11\\mid 01_2 = 231_4$.)`,
      },
    ],
    answer: `a) $45$; b) $231_4$.`,
    scoring: [
      'a) Helyes 10-es érték ($45$): **1 pont**.',
      'b) Helyes módszer (maradékos osztás vagy 2-es bitcsoportosítás): **1 pont**.',
      'b) Helyes 4-es számrendszerbeli alak ($231_4$): **1 pont**.',
    ],
  },
  {
    type: 'exam-task',
    title: 'Középszintű II. részes feladat – Informatikai verseny sorszámai',
    levels: KOZEP,
    points: 10,
    problem: `Egy informatikai versenyen a csapatok pozitív egész sorszámát 10-es, 2-es és 16-os számrendszerben is nyilvántartják.
a) A $74$-es sorszámú csapat sorszámát írd fel 2-es és 16-os számrendszerben!
b) Egy másik csapat 16-os számrendszerbeli kódja $\\text{5C}_{16}$. Melyik ez a sorszám 10-es számrendszerben, és hány számjegyből áll 2-es számrendszerben?
c) Legfeljebb hány csapatot lehet sorszámozni ($1$-től kezdve), ha minden sorszám legfeljebb 8 számjegyű lehet a 2-es számrendszerben?`,
    steps: [
      {
        text: `**a)** $74 = 64 + 8 + 2 = 2^6 + 2^3 + 2^1 = 1001010_2$.
16-osban (jobbról 4-es bitcsoportokkal): $0100\\mid 1010_2 \\to 4\\text{A}_{16}$ (mert $0100_2 = 4$, $1010_2 = 10 = \\text{A}$). Ell.: $4 \\cdot 16 + 10 = 74$ ✓.`,
      },
      {
        text: `**b)** Mivel $\\text{C} = 12$, ezért $\\text{5C}_{16} = 5 \\cdot 16 + 12 = 92$.
Mivel $2^6 = 64 \\le 92 < 128 = 2^7$, a $92$ pontosan **7 számjegyből** áll 2-es számrendszerben ($1011100_2$).`,
      },
      {
        text: `**c)** A legnagyobb 8-jegyű kettes szám a $11111111_2 = 2^8 - 1 = 255$. Mivel $1$-től sorszámozunk, legfeljebb **$255$** csapat sorszámozható.`,
      },
    ],
    answer: `a) $1001010_2$ és $\\text{4A}_{16}$; b) $92$, és $7$ számjegyű kettesben; c) legfeljebb $255$ csapat.`,
    scoring: [
      'a) $74_{10} = 1001010_2$ (helyes eljárással): **2 pont**.',
      'a) $74_{10} = \\text{4A}_{16}$ (helyes eljárással): **2 pont**.',
      'b) $\\text{5C}_{16} = 92$: **2 pont**.',
      'b) A 2-es jegyszám meghatározása ($7$): **1 pont**.',
      'c) A legnagyobb 8-jegyű kettes szám felírása ($2^8 - 1$): **2 pont**.',
      'c) Végeredmény ($255$ csapat): **1 pont**.',
    ],
  },
  {
    type: 'exam-task',
    title: 'Emelt szintű II. részes feladat – Műveletek, ismeretlen alap és darabszám',
    levels: EMELT,
    points: 14,
    problem: `a) Végezd el közvetlenül 5-ös számrendszerben a $342_5 + 423_5$ összeadást és a $402_5 - 134_5$ kivonást!
b) Melyik $a$ számrendszerben igaz, hogy $121_a = 64_{10}$?
c) Hány olyan háromjegyű pozitív egész szám van a 7-es számrendszerben, amely osztható $6$-tal?`,
    steps: [
      {
        text: `**a) Összeadás 5-ösben:**
$2 + 3 = 5 = 10_5$ (leírjuk a $0$-t, átvitel $1$);
$4 + 2 + 1 = 7 = 12_5$ (leírjuk a $2$-t, átvitel $1$);
$3 + 4 + 1 = 8 = 13_5$ (leírjuk a $13$-at).
Tehát $342_5 + 423_5 = 1320_5$. (Ell.: $97 + 113 = 210 = 125 + 75 + 10$ ✓.)`,
      },
      {
        text: `**a) Kivonás 5-ösben ($402_5 - 134_5$):**
Egyesek: $2 < 4$, de az 5-ösökön $0$ áll, így a 25-ösöktől kölcsönzünk: a $4$-ből $3$ marad, az 5-ösökön $5$-ből $1$-et továbbadva $4$ marad, az egyeseknél $(2 + 5) - 4 = 3$.
Ötösök: $4 - 3 = 1$. Huszonötösök: $3 - 1 = 2$.
Tehát $402_5 - 134_5 = 213_5$. (Ell.: $102 - 44 = 58 = 50 + 5 + 3$ ✓.)`,
      },
      {
        text: `**b)** Kikötés: $a \\in \\mathbb{N},\\; a \\ge 3$.
$a^2 + 2a + 1 = 64 \\implies (a + 1)^2 = 64 \\implies a + 1 = 8$ (a $-8$ kiesik, mert $a \\ge 3$) $\\implies a = 7$.`,
      },
      {
        text: `**c)** A háromjegyű 7-es számok a $[100_7; 666_7] = [49; 342]$ intervallumba esnek.
A legkisebb 6-tal osztható szám itt $54 = 6 \\cdot 9$, a legnagyobb $342 = 6 \\cdot 57$.
A darabszám: $57 - 9 + 1 = 49$.`,
      },
    ],
    answer: `a) $1320_5$ és $213_5$; b) $a = 7$; c) $49$ darab.`,
    scoring: [
      'a) Helyes 5-ös összeadás ($1320_5$) írásbeli levezetéssel: **3 pont**.',
      'a) Helyes 5-ös kivonás ($213_5$) kölcsönzéssel: **3 pont**.',
      'b) Kikötés ($a \\ge 3$) és az $a^2 + 2a + 1 = 64$ egyenlet felírása: **2 pont**.',
      'b) Megoldás és negatív gyök kizárása ($a = 7$): **2 pont**.',
      'c) Az intervallum meghatározása ($49$-től $342$-ig): **2 pont**.',
      'c) A 6-tal osztható számok darabszáma ($49$): **2 pont**.',
    ],
  },
  {
    type: 'exam-task',
    title: 'Emelt szintű II. részes feladat – Oszthatóság 9-es számrendszerben',
    levels: EMELT,
    points: 15,
    problem: `Tekintsük a 9-es számrendszerben felírt négyjegyű $\\overline{5a3b}_9$ számokat ($a, b \\in \\{0, 1, \\dots, 8\\}$).
a) Mely $(a; b)$ számjegypárok esetén osztható a szám $12$-vel?
b) Bizonyítsd be, hogy bármely 9-es számrendszerben felírt nemnegatív egész szám pontosan akkor osztható $5$-tel, ha a váltakozó előjelű számjegyösszege osztható $5$-tel!
c) Az a) és b) rész segítségével add meg az összes olyan $\\overline{5a3b}_9$ számot, amely osztható $60$-nal!`,
    steps: [
      {
        text: `**a)** Mivel $12 = 3 \\cdot 4$ és $\\operatorname{lnko}(3; 4) = 1$, a $3$-mal és $4$-gyel való oszthatóságot vizsgáljuk:
- $3 \\mid 9 \\implies$ az utolsó jegy dönt: $3 \\mid b \\implies b \\in \\{0, 3, 6\\}$.
- $4 \\mid (9 - 1) = 8 \\implies$ a számjegyösszeg dönt: $4 \\mid (5 + a + 3 + b) = 8 + a + b \\iff 4 \\mid (a + b)$.`,
      },
      {
        text: `Esetek $b$ szerint ($0 \\le a \\le 8$):
- $b = 0 \\implies 4 \\mid a \\implies a \\in \\{0, 4, 8\\}$;
- $b = 3 \\implies 4 \\mid (a + 3) \\implies a \\in \\{1, 5\\}$;
- $b = 6 \\implies 4 \\mid (a + 6) \\implies a \\in \\{2, 6\\}$.
Összesen **7 pár**: $(0;0),\\; (4;0),\\; (8;0),\\; (1;3),\\; (5;3),\\; (2;6),\\; (6;6)$.`,
      },
      {
        text: `**b)** Legyen $N = \\sum_{i=0}^{k} d_i \\cdot 9^i$. Mivel $9 = 10 - 1$, ezért $9 \\equiv -1 \\pmod 5$, amiből minden $i \\ge 0$-ra $9^i \\equiv (-1)^i \\pmod 5$.
Így $N \\equiv \\sum_{i=0}^{k} (-1)^i d_i = d_0 - d_1 + d_2 - d_3 + \\dots \\pmod 5$, tehát $5 \\mid N$ pontosan akkor teljesül, ha a váltakozó előjelű számjegyösszeg osztható $5$-tel.`,
      },
      {
        text: `**c)** Mivel $60 = 12 \\cdot 5$ és $\\operatorname{lnko}(12; 5) = 1$, az a) rész 7 párja közül azokat keressük, amelyekre $5 \\mid (b - 3 + a - 5) = a + b - 8$.
A 7 párnál $a + b \\in \\{0, 4, 8, 12\\}$, ezek közül csak $a + b = 8$ esetén osztható $a + b - 8 = 0$ az $5$-tel!
A keresett számok: $5830_9,\\; 5533_9,\\; 5236_9$.`,
      },
    ],
    answer: `a) $(0;0), (4;0), (8;0), (1;3), (5;3), (2;6), (6;6)$; b) lásd a bizonyítást; c) $5830_9$, $5533_9$, $5236_9$.`,
    scoring: [
      'a) $12 = 3 \\cdot 4$ felbontás és a $3$-mal való oszthatóság ($b \\in \\{0, 3, 6\\}$): **2 pont**.',
      'a) A $4$-gyel való oszthatóság a számjegyösszegből ($4 \\mid a + b$): **2 pont**.',
      'a) Mind a 7 $(a; b)$ pár megtalálása: **3 pont**.',
      'b) A $9 \\equiv -1 \\pmod 5$ (vagy $9^i - (-1)^i$ osztható $10$-zel, így $5$-tel) felhasználása és a bizonyítás befejezése: **4 pont**.',
      'c) $60 = 12 \\cdot 5$ és a váltakozó összeg felírása ($5 \\mid a + b - 8$): **2 pont**.',
      'c) Mindhárom helyes szám ($5830_9, 5533_9, 5236_9$): **2 pont**.',
    ],
  },
];
