import type { LessonBlock } from '../../../types';
import {
  BaseConversionLadder,
  BaseParityRuleCard,
  BasePlaceTable,
  BinaryDotCards,
  BinaryGroupingCard,
} from './figures';

/**
 * 3.10 Számrendszerek – KIDOLGOZOTT FELADATOK (csak 8. osztályosoknak: '9-osztaly').
 * Minden `basedOn` mezőnek karakterre pontosan egyeznie kell a `theory.tsx` egyik szakaszcímével!
 */
export const szamrendszerekExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    body: `A 8. osztályos felvételin (különösen a gondolkodtatóbb, szöveges vagy „szabályjátékos” feladatokban) rendszeresen felbukkan a **kettes és más alapú számrendszer**. Gyakori kérdés az oda-vissza átváltás, a **2-hatványos és csoportosításos gyorsítás** ($2 \\leftrightarrow 8 \\leftrightarrow 16$), a **számjegyek érvényessége**, a **paritás és $(b-1)$-gyel oszthatóság** más alapokban, a **kölcsönzéses kivonás**, illetve az **ismeretlen alap** megtalálása egy egyenlőségből.`,
    typicalTasks: [
      'Írd át a 101101₂ és a 234₅ számokat tízes számrendszerbe, majd az 58-at kettesbe és hármasba!',
      'Alakítsd át a 11011010₂ számot tizenhatos és nyolcas számrendszerbe 4-es, illetve 3-as csoportosítással!',
      'Melyik x ≥ 2 alapú számrendszerben igaz: 23_x = 17₁₀ vagy 24_x + 35_x = 62_x?',
    ],
  },

  // ── Alapfeladatok (difficulty: 1) ──────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Átváltás kettes és ötös számrendszerből tízesbe',
    difficulty: 1,
    basedOn: 'Átváltás más számrendszerből tízesbe',
    problem: `Írd át a következő számokat tízes számrendszerbe!
a) $110101_2$
b) $342_5$`,
    steps: [
      {
        text: `**a)** Írjuk a számjegyek fölé a 2 hatványait jobbról balra ($1, 2, 4, 8, 16, 32$), és adjuk össze azokat, amelyek alatt 1-es áll:
$$
110101_2 = 1 \\cdot 32 + 1 \\cdot 16 + 0 \\cdot 8 + 1 \\cdot 4 + 0 \\cdot 2 + 1 \\cdot 1 = 32 + 16 + 4 + 1 = \\mathbf{53}
$$`,
        figure: <BinaryDotCards values={[32, 16, 8, 4, 2, 1]} bits={[1, 1, 0, 1, 0, 1]} footer="110101₂ = 32 + 16 + 4 + 1 = 53₁₀" />,
      },
      {
        text: `**b)** Ötös számrendszerben a helyi értékek jobbról balra: $1, 5, 25$. Szorozzuk meg az egyes számjegyeket a saját helyi értékükkel:
$$
342_5 = 3 \\cdot 25 + 4 \\cdot 5 + 2 \\cdot 1 = 75 + 20 + 2 = \\mathbf{97}
$$`,
        figure: (
          <BasePlaceTable
            baseLabel="Ötös számrendszer (b = 5)"
            powers={['5²', '5¹', '5⁰']}
            headers={['25', '5', '1']}
            digits={['3', '4', '2']}
            values={['75', '20', '2']}
            footer="342₅ = 75 + 20 + 2 = 97₁₀"
          />
        ),
      },
    ],
    answer: `a) $53_{10}$; b) $97_{10}$.`,
  },
  {
    type: 'example',
    title: 'Átváltás tízesből kettes és hármas számrendszerbe',
    difficulty: 1,
    basedOn: 'Átváltás tízesből más számrendszerbe',
    problem: `Írd át az **$58_{10}$** számot
a) kettes számrendszerbe;
b) hármas számrendszerbe!`,
    steps: [
      {
        text: `**a) Kettesbe** kétféleképpen is mehet:
- *Osztólétrával:* osztjuk 2-vel a hányados 0-ig, a maradékok alulról felfelé: $1, 1, 1, 0, 1, 0$.
- *2-hatványok levonásával:* $58 - 32 = 26$; $26 - 16 = 10$; $10 - 8 = 2$; $2 - 2 = 0$. Vagyis $58 = 32 + 16 + 8 + 2 = \\mathbf{111010_2}$.`,
        figure: (
          <BaseConversionLadder
            base={2}
            rows={[
              { dividend: '58', remainder: '0' },
              { dividend: '29', remainder: '1' },
              { dividend: '14', remainder: '0' },
              { dividend: '7', remainder: '1' },
              { dividend: '3', remainder: '1' },
              { dividend: '1', remainder: '1' },
              { dividend: '0', remainder: '' },
            ]}
            resultLabel="58₁₀ = 111010₂"
          />
        ),
      },
      {
        text: `**b) Hármasba** maradékos osztásokkal (3-mal osztva):
- $58 : 3 = 19$, maradék **1**
- $19 : 3 = 6$, maradék **1**
- $6 : 3 = 2$, maradék **0**
- $2 : 3 = 0$, maradék **2**

Lentről felfelé olvasva: **$2011_3$**.
*(Ellenőrzés: $2 \\cdot 27 + 0 \\cdot 9 + 1 \\cdot 3 + 1 = 54 + 3 + 1 = 58$. ✓)*`,
      },
    ],
    answer: `a) $111010_2$; b) $2011_3$.`,
  },
  {
    type: 'example',
    title: 'Érvényes számjegyek, legkisebb és legnagyobb számok',
    difficulty: 1,
    basedOn: 'A helyiértékes írásmód és az alap fogalma',
    problem: `a) Melyik írásmód **hibás** az alábbiak közül: $102_3$, $241_4$, $150_6$, $707_8$?
b) Mi a **legkisebb** és a **legnagyobb** háromjegyű szám a **négyes** számrendszerben? Add meg az értéküket tízes számrendszerben is!`,
    steps: [
      {
        text: `**a)** Egy $b$ alapú számrendszerben csak a $0, 1, \\dots, b - 1$ jegyek engedélyezettek:
- $102_3$: $0, 1, 2 < 3$ ✓
- $241_4$: szerepel benne a **4-es** jegy, pedig négyes számrendszerben csak $0, 1, 2, 3$ lehet! ✗
- $150_6$: $0, 1, 5 < 6$ ✓
- $707_8$: $0, 7 < 8$ ✓`,
      },
      {
        text: `**b)** Négyes számrendszerben a háromjegyű számok helyi értékei: $16, 4, 1$.
- **Legkisebb háromjegyű:** elöl 1, utána nullák → **$100_4$** $= 1 \\cdot 16 = \\mathbf{16}$.
- **Legnagyobb háromjegyű:** minden jegye a legnagyobb megengedett jegy (3) → **$333_4$** $= 3 \\cdot 16 + 3 \\cdot 4 + 3 = 48 + 12 + 3 = \\mathbf{63}$ (gyorsabban: $4^3 - 1 = 64 - 1 = 63$).`,
      },
    ],
    answer: `a) $241_4$ hibás; b) legkisebb: $100_4 = 16$, legnagyobb: $333_4 = 63$.`,
  },

  // ── Közepes feladatok (difficulty: 2) ──────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Tizenhatos és nyolcas számrendszer betűjegyekkel',
    difficulty: 2,
    basedOn: 'Kettes, hármas, ötös, nyolcas és tizenhatos számrendszer',
    problem: `a) Váltsd át tízes számrendszerbe a **$2\\text{D}_{16}$** és a **$207_8$** számokat!
b) Írd fel a **$143_{10}$** számot **tizenhatos** számrendszerben!`,
    steps: [
      {
        text: `**a)** Tizenhatosban $A=10, B=11, C=12, D=13$:
$$
2\\text{D}_{16} = 2 \\cdot 16 + 13 \\cdot 1 = 32 + 13 = \\mathbf{45}
$$
Nyolcas számrendszerben a helyi értékek $64, 8, 1$:
$$
207_8 = 2 \\cdot 64 + 0 \\cdot 8 + 7 \\cdot 1 = 128 + 7 = \\mathbf{135}
$$`,
        figure: (
          <BasePlaceTable
            baseLabel="Tizenhatos számrendszer (b = 16)"
            powers={['16¹', '16⁰']}
            headers={['16', '1']}
            digits={['2', 'D']}
            values={['32', '13']}
            highlight={1}
            footer="2D₁₆ = 32 + 13 = 45₁₀"
          />
        ),
      },
      {
        text: `**b)** Osszuk el a 143-at 16-tal:
- $143 : 16 = 8$, maradék $143 - 128 = \\mathbf{15}$
- $8 : 16 = 0$, maradék **8**

A 15-öt tizenhatosban az **F** betű jelöli, tehát lentről felfelé olvasva: **$8\\text{F}_{16}$**.`,
      },
    ],
    answer: `a) $2\\text{D}_{16} = 45$, $207_8 = 135$; b) $143_{10} = 8\\text{F}_{16}$.`,
  },
  {
    type: 'example',
    title: 'Gyors bináris–oktális és bináris–hexadecimális átváltás',
    difficulty: 2,
    basedOn: 'Kettes számrendszer és 2-hatványok gyors összeadásos átváltása',
    problem: `Tízes számrendszerbe való átszámolás nélkül végezd el a következő átváltásokat!
a) Írd át a **$11011010_2$** számot **tizenhatos** és **nyolcas** számrendszerbe!
b) Írd át a **$3\\text{F}_{16}$** és az **$507_8$** számokat **kettes** számrendszerbe!`,
    steps: [
      {
        text: `**a) Tizenhatosba ($16 = 2^4$)** jobbról balra 4-es blokkokra osztjuk a biteket:
$$
1101 \\mid 1010
$$
- $1101_2 = 8 + 4 + 1 = 13 \\to \\mathbf{\\text{D}}$
- $1010_2 = 8 + 2 = 10 \\to \\mathbf{\\text{A}}$

Tehát $11011010_2 = \\mathbf{\\text{DA}_{16}}$.

**Nyolcasba ($8 = 2^3$)** jobbról balra 3-as blokkokra osztjuk (a bal szélső $11$-et egy vezető $0$-val egészítjük ki):
$$
011 \\mid 011 \\mid 010
$$
- $011_2 = 3$, $011_2 = 3$, $010_2 = 2 \\implies \\mathbf{332_8}$. *(Ellenőrzés tízesben: $13 \\cdot 16 + 10 = 218$, és $3 \\cdot 64 + 3 \\cdot 8 + 2 = 192 + 24 + 2 = 218$. ✓)*`,
        figure: <BinaryGroupingCard />,
      },
      {
        text: `**b)** Visszafelé minden tizenhatos jegyet 4 bitre, minden nyolcas jegyet 3 bitre bontunk:
- $3\\text{F}_{16}$: $3 = 0011_2$, $\\text{F} = 15 = 1111_2 \\implies 0011\\,1111_2 = \\mathbf{111111_2}$ (a vezető nullák elhagyhatók!).
- $507_8$: $5 = 101_2$, $0 = 000_2$, $7 = 111_2 \\implies \\mathbf{101000111_2}$. *(Figyeld meg: a középső $0$-ból három darab $0$-t kötelező kiírni!)*`,
      },
    ],
    answer: `a) $\\text{DA}_{16}$ és $332_8$; b) $111111_2$ és $101000111_2$.`,
  },
  {
    type: 'example',
    title: 'Összeadás és kivonás más számrendszerben',
    difficulty: 2,
    basedOn: 'Műveletek és összefüggések számrendszerekben',
    problem: `Végezd el a műveleteket közvetlenül az adott számrendszerben, majd ellenőrizd tízes számrendszerbe átváltva!
a) $1101_2 + 1011_2$
b) $342_5 + 144_5$
c) $412_5 - 134_5$`,
    steps: [
      {
        text: `**a)** Kettesben $1 + 1 = 10_2$ (leírjuk a 0-t, átvisszük az 1-et):
- Egyesek: $1 + 1 = 10_2$ → **0**, marad 1.
- Kettesek: $0 + 1 + 1 = 10_2$ → **0**, marad 1.
- Négyesek: $1 + 0 + 1 = 10_2$ → **0**, marad 1.
- Nyolcasok: $1 + 1 + 1 = 11_2$ → **1**, előre 1.

Eredmény: **$11000_2$**. *(Ellenőrzés: $13 + 11 = 24 = 16 + 8$. ✓)*`,
      },
      {
        text: `**b)** Ötösben 5-nél van átvitel:
- Egyesek: $2 + 4 = 6 = 1 \\cdot 5 + 1$ → **1**, marad 1.
- Ötösök: $4 + 4 + 1 = 9 = 1 \\cdot 5 + 4$ → **4**, marad 1.
- Huszonötösök: $3 + 1 + 1 = 5 = 1 \\cdot 5 + 0$ → **0**, előre 1.

Eredmény: **$1041_5$**. *(Ellenőrzés: $97 + 49 = 146 = 125 + 20 + 1$. ✓)*`,
      },
      {
        text: `**c)** Kivonás ötösben (kölcsönzéskor 5-öt adunk hozzá):
- Egyesek: 2-ből 4 nem megy, kölcsönzünk 1 ötöst → $(2 + 5) - 4 = \\mathbf{3}$.
- Ötösök: az 1-ből elvettünk 1-et, maradt 0; 0-ból 3 nem megy, kölcsönzünk a 4-től → $(0 + 5) - 3 = \\mathbf{2}$.
- Huszonötösök: maradt 3 → $3 - 1 = \\mathbf{2}$.

Eredmény: **$223_5$**. *(Ellenőrzés: $107 - 44 = 63 = 2 \\cdot 25 + 2 \\cdot 5 + 3$. ✓)*`,
      },
    ],
    answer: `a) $11000_2$; b) $1041_5$; c) $223_5$.`,
  },
  {
    type: 'example',
    title: 'Kivonás és kölcsönzés más számrendszerekben',
    difficulty: 2,
    basedOn: 'Műveletek és összefüggések számrendszerekben',
    problem: `Végezd el a kivonásokat közvetlenül az adott számrendszerben (figyelve a nullákon való átkölcsönzésre!), majd ellenőrizd tízesben!
a) $10010_2 - 1101_2$
b) $302_5 - 134_5$
c) $412_8 - 157_8$`,
    steps: [
      {
        text: `**a)** Kettesben kölcsönzéskor $+2$ érkezik, és ha nullán lépünk át, a köztes 0-ból $2 - 1 = 1$ lesz:
- Egyesek ($1$): $0 - 1$ nem megy, kölcsönzünk a kettesektől ($1 \\to 0$): $(0 + 2) - 1 = \\mathbf{1}$.
- Kettesek ($2$): maradt $0$, $0 - 0 = \\mathbf{0}$.
- Négyesek ($4$): $0 - 1$ nem megy; a nyolcasok helyén $0$ áll, ezért a tizenhatosoktól ($1 \\to 0$) kölcsönzünk, így a nyolcasok helyén $1$ marad: $(0 + 2) - 1 = \\mathbf{1}$.
- Nyolcasok ($8$): $1 - 1 = 0$, tizenhatosok: $0$.

Eredmény: **$101_2$**. *(Ellenőrzés: $18 - 13 = 5 = 4 + 1 = 101_2$. ✓)*`,
      },
      {
        text: `**b)** Ötösben kölcsönzéskor $+5$ érkezik, a köztes 0-ból $5 - 1 = 4$ marad:
- Egyesek: $2 - 4$ nem megy, az ötösök helyén $0$ áll, így a huszonötösöktől ($3 \\to 2$) kölcsönzünk! A köztes $0$ helyére **4** kerül, az egyesekhez $+5$: $(2 + 5) - 4 = \\mathbf{3}$.
- Ötösök: $4 - 3 = \\mathbf{1}$.
- Huszonötösök: $2 - 1 = \\mathbf{1}$.

Eredmény: **$113_5$**. *(Ellenőrzés: $77 - 44 = 33 = 25 + 5 + 3 = 113_5$. ✓)*`,
      },
      {
        text: `**c)** Nyolcasban kölcsönzéskor $+8$ érkezik:
- Egyesek: $2 - 7$ nem megy, kölcsönzünk 1 nyolcast ($1 \\to 0$): $(2 + 8) - 7 = \\mathbf{3}$.
- Nyolcasok: maradt $0$; $0 - 5$ nem megy, kölcsönzünk a 64-esektől ($4 \\to 3$): $(0 + 8) - 5 = \\mathbf{3}$.
- Hatvannégyesek: $3 - 1 = \\mathbf{2}$.

Eredmény: **$233_8$**. *(Ellenőrzés: $266 - 111 = 155 = 2 \\cdot 64 + 3 \\cdot 8 + 3$. ✓)*`,
      },
    ],
    answer: `a) $101_2$; b) $113_5$; c) $233_8$.`,
  },
  {
    type: 'example',
    title: 'Különböző számrendszerű számok sorrendje és párossága',
    difficulty: 2,
    basedOn: 'Oszthatósági és paritási szabályok más számrendszerben',
    problem: `Adott négy szám: **$11010_2$**, **$221_3$**, **$104_5$**, **$33_8$**.
a) Tedd őket növekvő sorrendbe!
b) Melyikük **páros**, és melyik osztható közülük **4-gyel**?`,
    steps: [
      {
        text: `**a)** Váltsuk át mindegyiket tízes számrendszerbe:
- $11010_2 = 16 + 8 + 2 = \\mathbf{26}$
- $221_3 = 2 \\cdot 9 + 2 \\cdot 3 + 1 = 18 + 6 + 1 = \\mathbf{25}$
- $104_5 = 1 \\cdot 25 + 0 \\cdot 5 + 4 = \\mathbf{29}$
- $33_8 = 3 \\cdot 8 + 3 = \\mathbf{27}$

Növekvő sorrendben: $221_3 < 11010_2 < 33_8 < 104_5$ (mert $25 < 26 < 27 < 29$).`,
      },
      {
        text: `**b)** Csak a **$11010_2$** ($= 26$) páros! Figyeld meg a két szabályt átváltás nélkül is:
- Páros alapok ($2, 8$): az utolsó jegy dönt ($11010_2$ végén $0$ → páros; $33_8$ végén $3$ → páratlan).
- Páratlan alapok ($3, 5$): a **számjegyek összege** dönt! A $104_5$ utolsó jegye 4, mégis **páratlan**, mert $1 + 0 + 4 = 5$ páratlan; a $221_3$-nál $2 + 2 + 1 = 5$ szintén páratlan.
- **4-gyel oszthatóság:** négy számból csak a páros $26$ jöhetne szóba, de $26$ nem osztható 4-gyel (hiszen $11010_2$ utolsó két jegye $10$, nem $00$!). Tehát **egyik sem** osztható 4-gyel.`,
        figure: <BaseParityRuleCard />,
      },
    ],
    answer: `a) $221_3 < 11010_2 < 33_8 < 104_5$; b) csak a $11010_2$ páros, 4-gyel egyik sem osztható.`,
  },

  // ── Felvételi szintű feladatok (difficulty: 3) ─────────────
  { type: 'section', title: 'Felvételi szintű feladatok' },
  {
    type: 'example',
    title: 'Ismeretlen számrendszer alapjának meghatározása',
    difficulty: 3,
    basedOn: 'Ismeretlen alapú számrendszeres felvételi egyenletek',
    problem: `Határozd meg a $b$ számrendszer alapját ($b \\ge 2$ egész), ha:
a) $\\overline{35}_b = 29_{10}$
b) $24_b + 35_b = 62_b$`,
    steps: [
      {
        text: `**a)** Írjuk fel a $\\overline{35}_b$ számot helyiértékes alakban:
$$
3b + 5 = 29 \\implies 3b = 24 \\implies b = 8
$$
Ellenőrzés: a 3 és az 5 is kisebb 8-nál, és $3 \\cdot 8 + 5 = 29$. ✓`,
      },
      {
        text: `**b)** Írjuk fel az egész egyenlőséget tízes számrendszerben (vagy nézzük meg az egyesek helyét!):
$$
(2b + 4) + (3b + 5) = 6b + 2
$$
$$
5b + 9 = 6b + 2 \\implies b = 7
$$
Ellenőrzés: minden szereplő számjegy ($2, 3, 4, 5, 6$) kisebb 7-nél! Tízesben: $24_7 = 18$, $35_7 = 26$, összegük $44 = 6 \\cdot 7 + 2 = 62_7$. ✓`,
      },
    ],
    answer: `a) $b = 8$; b) $b = 7$.`,
  },
  {
    type: 'example',
    title: 'Ismeretlen alapú felvételi egyenletek (23ₓ = 17₁₀ és többjegyű egyenlet)',
    difficulty: 3,
    basedOn: 'Ismeretlen alapú számrendszeres felvételi egyenletek',
    problem: `Oldd meg az alábbi ismeretlen alapú egyenleteket ($x \\ge 2$ egész szám)! Mindig ellenőrizd a számjegyek érvényességét is!
a) $\\overline{23}_x = 17_{10}$
b) $\\overline{121}_x = 36_{10}$
c) $52_x - 24_x = 25_x$
d) $\\overline{35}_x = 20_{10}$`,
    steps: [
      {
        text: `**a)** Számjegykorlát: $x > 3$. Helyiértékes egyenlet:
$$
2x + 3 = 17 \\implies 2x = 14 \\implies x = \\mathbf{7}
$$
Mindkét jegy ($2, 3$) kisebb $7$-nél. ✓`,
      },
      {
        text: `**b)** Számjegykorlát: $x > 2$. A háromjegyű szám felbontása:
$$
x^2 + 2x + 1 = 36 \\implies (x + 1)^2 = 36
$$
Mivel $x \\ge 2$ pozitív egész, csak $x + 1 = 6$ lehetséges, ahonnan $x = \\mathbf{5}$. *(Ellenőrzés: $1, 2 < 5$, és $25 + 10 + 1 = 36$. ✓)*`,
      },
      {
        text: `**c)** Számjegykorlát: a legnagyobb jegy az 5, tehát $x \\ge 6$. Írjuk fel tízesben:
$$
(5x + 2) - (2x + 4) = 2x + 5 \\implies 3x - 2 = 2x + 5 \\implies x = \\mathbf{7}
$$
Minden számjegy ($2, 4, 5$) kisebb $7$-nél; tízesben $37 - 18 = 19 = 2 \\cdot 7 + 5$. ✓`,
      },
      {
        text: `**d)** Számjegykorlát: szerepel benne az $5$-ös jegy, tehát kötelező, hogy $x \\ge 6$.
$$
3x + 5 = 20 \\implies 3x = 15 \\implies x = 5
$$
Mivel $5$-ös számrendszerben **nem létezik $5$-ös számjegy**, az $x = 5$ **hamis gyök**: az egyenletnek **nincs megoldása**!`,
      },
    ],
    answer: `a) $x = 7$; b) $x = 5$; c) $x = 7$; d) nincs megoldás (mert $x = 5$ esetén az 5-ös jegy érvénytelen).`,
  },
  {
    type: 'example',
    title: 'Mérés kétkarú mérleggel — kettes számrendszer a gyakorlatban',
    difficulty: 3,
    basedOn: 'Átváltás tízesből más számrendszerbe',
    problem: `Egy kereskedőnek **1 g, 2 g, 4 g, 8 g, 16 g és 32 g** tömegű súlyai vannak, mindegyikből pontosan **1 darab**. A kétkarú mérleg egyik serpenyőjébe teszi az árut, a másikba pedig a súlyokat.
a) Mely súlyokkal tudja pontosan kimérni a **43 grammos** csomagot?
b) Legfeljebb hány grammos csomagot tud kimérni ezekkel a súlyokkal?`,
    steps: [
      {
        text: `**a)** Mivel a súlyok pontosan a **2 hatványai** ($1, 2, 4, 8, 16, 32$), bármelyik súly kiválasztása vagy elhagyása egy 6 jegyű **kettes számrendszerbeli** számnak felel meg! Írjuk fel a 43-at kettes számrendszerben:
- $43 - 32 = 11$ (a 16 nem kell)
- $11 - 8 = 3$ (a 4 nem kell)
- $3 - 2 = 1$
- $1 - 1 = 0$

Tehát $43 = 32 + 8 + 2 + 1 = 101011_2$, vagyis a **32 g, 8 g, 2 g és 1 g** súlyokra van szüksége.`,
        figure: <BinaryDotCards values={[32, 16, 8, 4, 2, 1]} bits={[1, 0, 1, 0, 1, 1]} footer="43 = 32 + 8 + 2 + 1 = 101011₂" />,
      },
      {
        text: `**b)** Akkor mérjük ki a legnagyobb tömeget, ha **mind a 6 súlyt** feltesszük ($111111_2$):
$$
32 + 16 + 8 + 4 + 2 + 1 = 2^6 - 1 = 64 - 1 = \\mathbf{63\\text{ g}}
$$`,
      },
    ],
    answer: `a) 32 g, 8 g, 2 g, 1 g; b) 63 g.`,
  },
  {
    type: 'example',
    title: 'Hány számrendszerben háromjegyű az 50?',
    difficulty: 3,
    basedOn: 'Kettes, hármas, ötös, nyolcas és tizenhatos számrendszer',
    problem: `Hány olyan $b \\ge 2$ számrendszer létezik, amelyben az **$50_{10}$** szám pontosan **háromjegyű** számként írható fel? Add meg az összes ilyen alapot!`,
    steps: [
      {
        text: `Egy $b$ alapú számrendszerben a háromjegyű számok a legkisebb háromjegyűtől ($100_b = b^2$) a legnagyobb háromjegyűig tartanak, vagyis kisebbek a legkisebb négyjegyű számnál ($1000_b = b^3$):
$$
b^2 \\le 50 < b^3
$$`,
      },
      {
        text: `Vizsgáljuk meg külön a két egyenlőtlenséget pozitív egész $b$-kre:
- $b^2 \\le 50 \\implies b \\le 7$ (mert $7^2 = 49 \\le 50$, de $8^2 = 64 > 50$).
- $b^3 > 50 \\implies b \\ge 4$ (mert $3^3 = 27 \\le 50$, de $4^3 = 64 > 50$).`,
      },
      {
        text: `A kettő együtt: $4 \\le b \\le 7$, tehát **4 darab** ilyen alap van: **$b = 4, 5, 6, 7$**.
*(Ellenőrzés: $50 = 302_4 = 200_5 = 122_6 = 101_7$ — mindegyik pontosan háromjegyű! $50 = 1212_3$ négyjegyű, $50 = 62_8$ kétjegyű. ✓)*`,
      },
    ],
    answer: `4 darab: $b = 4, 5, 6, 7$.`,
  },

  // ── Tipikus hibák feladatmegoldás közben ───────────────────
  { type: 'section', title: 'Tipikus hibák feladatmegoldás közben' },
  {
    type: 'mistake',
    title: 'Túl nagy számjegy elfogadása ismeretlen alapnál',
    wrong: `„A $25_b = 17_{10}$ egyenletből $2b + 5 = 17$, vagyis $b = 6$. És mi van, ha $36_b = 18_{10}$? Akkor $3b + 6 = 18 \\implies b = 4$!”`,
    why: `A második egyenlet algebrailag $b = 4$-et ad, csakhogy **4-es számrendszerben nem létezik 6-os számjegy**! A $36_4$ ezért értelmetlen, nem létező számírás.`,
    right: `Mindig ellenőrizd a kapott $b$ értékre, hogy a feladatban szereplő **minden számjegy kisebb legyen $b$-nél**!`,
  },
  {
    type: 'mistake',
    title: 'A 10-esből való átváltásnál rossz sorrendben írt maradékok',
    wrong: `„$25_{10} \\to 25:2 = 12\\ (1),\\ 12:2 = 6\\ (0),\\ 6:2 = 3\\ (0),\\ 3:2 = 1\\ (1),\\ 1:2 = 0\\ (1) \\implies 10011_2$.”`,
    why: `A maradékokat fentről lefelé olvasta össze, pedig az első maradék az egyesek helyére kerül, az utolsó pedig a legnagyobb helyi értékre.`,
    right: `Lentről felfelé olvasva: $25_{10} = 11001_2$ ($16 + 8 + 1 = 25$).`,
  },
  {
    type: 'mistake',
    title: 'Tízesből átváltásnál a 10-es átvitel használata más alapban',
    wrong: `„$34_5 + 13_5$: $4 + 3 = 7$, leírom a 7-et… vagy átviszek 1-et a 10-ből és marad 0.”`,
    why: `Ötös számrendszerben egy helyi értéken már **5-nél** megtelik a rekesz, nem 10-nél! Ráadásul a 7-es nem is létezik az ötös számrendszerben.`,
    right: `$4 + 3 = 7 = 1 \\cdot 5 + 2$, tehát **2**-t írunk le és **1**-et viszünk át: $34_5 + 13_5 = 102_5$.`,
  },
  {
    type: 'mistake',
    title: 'Páratlan alapnál az utolsó jegyből állapítja meg a párosságot',
    wrong: `„A $242_7$ páros szám, mert az utolsó számjegye 2.”`,
    why: `Páratlan alapnál ($b = 7$) a magasabb helyi értékek ($7, 49, \\dots$) is páratlanok! Itt $242_7 = 2 \\cdot 49 + 4 \\cdot 7 + 2 = 98 + 28 + 2 = 128$ véletlenül páros, de csak azért, mert a jegyek összege $2 + 4 + 2 = 8$ páros. Ugyanazzal a $2$-es végződéssel a $142_7 = 49 + 28 + 2 = 79$ már **páratlan**!`,
    right: `Páratlan alapban mindig a **számjegyek összegének** paritását vizsgáld: ha az összeg páros, a szám páros; ha páratlan, a szám páratlan.`,
  },
  {
    type: 'tip',
    title: 'Mindig ellenőrizz visszafelé (tízesben)!',
    body: `Ha 10-esből átírtál egy számot $b$-esbe, vagy összeadtál / kivontál két számot $b$ alapban, **10 másodperc alatt** ellenőrizheted: számold ki a $b$ alapú végeredmény értékét tízesben a helyi értékekkel! Ha visszakapod az eredeti eredményt, biztosan nem fordítottad meg a jegyeket és nem számoltál el átvitelt vagy kölcsönzést.`,
  },
  {
    type: 'tip',
    title: '2-es ↔ 8-as ↔ 16-os: kerüld el a felesleges tízes átváltást!',
    body: `Ha $2$-es és $8$-as vagy $16$-os között kell váltanod, ne számold át tízesbe! A **3-as** ($8=2^3$) és **4-es** ($16=2^4$) bitcsoportosítás gyorsabb, és sokkal kisebb az esélye a számolási hibának.`,
  },

  // ── Így jöhet a felvételin (exam-task) ─────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Számrendszerek a felvételin — komplex feladat',
    points: 6,
    problem: `Oldd meg az alábbi három részfeladatot!
a) Írd át a **$43_{10}$** számot **kettes** számrendszerbe, majd add hozzá az **$1101_2$** számot! Az eredményt add meg kettes számrendszerben!
b) Tedd növekvő sorrendbe az alábbi három számot: **$1021_3$**, **$124_5$**, **$2\\text{A}_{16}$**!
c) Melyik $b$ alapú számrendszerben igaz az alábbi egyenlőség: $15_b + 24_b = 42_b$?`,
    steps: [
      {
        text: `**a)** A $43_{10}$ átírása kettesbe: $43 = 32 + 8 + 2 + 1 = \\mathbf{101011_2}$.
Ezután összeadás kettesben: $101011_2 + 1101_2$:
- Egyesek: $1 + 1 = 10_2$ (0, marad 1)
- Kettesek: $1 + 0 + 1 = 10_2$ (0, marad 1)
- Négyesek: $0 + 1 + 1 = 10_2$ (0, marad 1)
- Nyolcasok: $1 + 1 + 1 = 11_2$ (1, marad 1)
- Tizenhatosok: $0 + 1 = 1$
- Harminckettesek: $1$

Összesen: **$111000_2$**. *(Ellenőrzés: $1101_2 = 13$, $43 + 13 = 56 = 32 + 16 + 8$. ✓)*`,
      },
      {
        text: `**b)** Váltsuk át mindhármat tízesbe:
- $1021_3 = 1 \\cdot 27 + 0 \\cdot 9 + 2 \\cdot 3 + 1 = 27 + 6 + 1 = \\mathbf{34}$
- $124_5 = 1 \\cdot 25 + 2 \\cdot 5 + 4 = 25 + 10 + 4 = \\mathbf{39}$
- $2\\text{A}_{16} = 2 \\cdot 16 + 10 = 32 + 10 = \\mathbf{42}$

Növekvő sorrendben: **$1021_3 < 124_5 < 2\\text{A}_{16}$**.`,
      },
      {
        text: `**c)** Írjuk fel tízes számrendszerben:
$$
(b + 5) + (2b + 4) = 4b + 2
$$
$$
3b + 9 = 4b + 2 \\implies b = 7
$$
Ellenőrzés: minden számjegy ($1, 2, 4, 5$) kisebb 7-nél! Tízesben: $12 + 18 = 30 = 4 \\cdot 7 + 2$. ✓`,
      },
    ],
    answer: `a) $43_{10} = 101011_2$, összeg: $111000_2$; b) $1021_3 < 124_5 < 2\\text{A}_{16}$; c) $b = 7$.`,
    scoring: [
      `a) 2 pont: 1 pont a helyes átírásért ($101011_2$), 1 pont a helyes összegért ($111000_2$).`,
      `b) 2 pont: 1 pont a három helyes tízesbeli értékért (34, 39, 42), 1 pont a helyes sorrendért.`,
      `c) 2 pont: 1 pont a helyes egyenlet felírásáért, 1 pont a $b = 7$ megoldásért és érvényességi ellenőrzésért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Felvételi gyakorló — csoportosítás, paritás és másodfokú alapkeresés',
    points: 6,
    problem: `Oldd meg az alábbi feladatokat!
a) Írd át a **$10111101_2$** számot **tizenhatos** számrendszerbe közvetlen 4-es csoportosítással!
b) Átváltás nélkül döntsd el és indokold: osztható-e **5-tel** a $341_6$ szám, és **páros**-e a $214_5$ szám?
c) Melyik $x \\ge 2$ alapú számrendszerben teljesül a $\\overline{132}_x = 42_{10}$ egyenlet?`,
    steps: [
      {
        text: `**a)** Osszuk fel a $10111101_2$ számot jobbról balra 4-es blokkokra:
$$
1011 \\mid 1101
$$
- $1011_2 = 8 + 2 + 1 = 11 \\to \\mathbf{\\text{B}}$
- $1101_2 = 8 + 4 + 1 = 13 \\to \\mathbf{\\text{D}}$

Tehát $10111101_2 = \\mathbf{\\text{BD}_{16}}$.`,
      },
      {
        text: `**b)** Alkalmazzuk a más alapú szabályokat:
- $341_6$ oszthatósága $5 = (6 - 1)$-gyel: a számjegyek összege $3 + 4 + 1 = 8$, ami **nem osztható 5-tel**, ezért a $341_6$ **nem osztható 5-tel**. *(Tízesben $3\\cdot 36 + 24 + 1 = 133$, valóban nem. ✓)*
- $214_5$ paritása: mivel az alap ($5$) **páratlan**, a számjegyek összege dönt: $2 + 1 + 4 = 7$ **páratlan**, ezért a $214_5$ **páratlan**. *(Tízesben $50 + 5 + 4 = 59$. ✓)*`,
      },
      {
        text: `**c)** Számjegykorlát: $x \\ge 4$. Írjuk fel a $\\overline{132}_x$ számot tízesben:
$$
x^2 + 3x + 2 = 42 \\implies x(x + 3) = 40
$$
Pozitív egészekre próbálva ($x \\ge 4$):
- $x = 4$: $4 \\cdot 7 = 28 < 40$
- $x = 5$: $5 \\cdot 8 = 40$ ✓

Tehát $x = \\mathbf{5}$. Minden számjegy ($1, 2, 3$) kisebb $5$-nél! ✓`,
      },
    ],
    answer: `a) $\\text{BD}_{16}$; b) a $341_6$ nem osztható 5-tel, a $214_5$ páratlan; c) $x = 5$.`,
    scoring: [
      `a) 2 pont: 1 pont a helyes 4-es blokkokért ($1011 \\mid 1101$), 1 pont a $\\text{BD}_{16}$ eredményért.`,
      `b) 2 pont: 1 pont a $341_6$ oszthatóságának helyes indoklásáért, 1 pont a $214_5$ paritásának helyes indoklásáért.`,
      `c) 2 pont: 1 pont a helyes egyenletért ($x^2 + 3x + 2 = 42$), 1 pont az $x = 5$ megoldásért és érvényességi ellenőrzésért.`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: 'Ha valamelyik lépés nem világos, nézd át újra a hozzá tartozó elméleti részt.',
  },
];
