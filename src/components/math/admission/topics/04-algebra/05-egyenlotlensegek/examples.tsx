import type { LessonBlock } from '../../../types';
import { InequalityNumberLine, NegativeFlipDiagram, TestPointsLine } from './figures';

/**
 * 4.5 Egyenlőtlenségek – KIDOLGOZOTT FELADATOK (csak 8. osztályosoknak: '9-osztaly').
 * Minden `basedOn` mezőnek karakterre pontosan egyeznie kell a `theory.tsx` egyik szakaszcímével!
 */
export const egyenlotlensegekExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    body: `A 8. osztályos központi felvételin az egyenlőtlenségek többféle formában is felbukkannak: egyrészt önálló feladatként (**„mely egész számok elégítik ki az egyenlőtlenséget?”**, **„mi a legnagyobb egész megoldás?”**), másrészt számegyeneses ábrázolásként (üres vs. teli végpont), illetve **szöveges feladatokban** a *„legalább”* és *„legfeljebb”* kifejezésekkel. A leggyakoribb pontvesztés a **negatív számmal való szorzásnál/osztásnál** elmaradó jelfordítás, valamint a szigorú ($<, >$) és megengedő ($\\le, \\ge$) végpontok összekeverése.`,
    typicalTasks: [
      'Oldd meg a $3(2x - 1) - 5(x + 2) > 4x - 1$ egyenlőtlenséget, és add meg a legnagyobb egész megoldást!',
      'Hány egész megoldása van a $-5 < 3x + 4 \\le 13$ kettős egyenlőtlenségnek?',
      'Egy 20 kérdéses teszten $+5$ és $-2$ pont jár a válaszokért. Legalább hány helyes válasz kell a 68 ponthoz?',
    ],
  },

  // ── Alapfeladatok (difficulty: 1) ──────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Alapvető egyenlőtlenségek megoldása és ábrázolása',
    difficulty: 1,
    basedOn: 'A megoldáshalmaz ábrázolása a számegyenesen',
    problem: `Oldd meg az alábbi egyenlőtlenségeket a valós számok halmazán, és ábrázold a megoldáshalmazt számegyenesen!
a) $3x - 5 < 7$
b) $2x + 3 \\ge -5$`,
    steps: [
      {
        text: `**a)** Adjunk mindkét oldalhoz $5$-öt, majd osszunk pozitív $3$-mal (a relációjel iránya **nem** változik):

$$3x - 5 < 7 \\quad /+5 \\implies 3x < 12 \\quad /:3 \\implies \\mathbf{x < 4}$$

A $4$-hez **üres karika ($\\circ$)** kerül, és a félegyenes **balra** mutat.`,
        figure: (
          <InequalityNumberLine
            min={-2}
            max={6}
            interval={{ to: 4, toInclusive: false, color: 'indigo' }}
            title="a) x < 4 megoldáshalmaza"
            footer="x < 4 (üres karika a 4-nél, balra tartó félegyenes)"
          />
        ),
      },
      {
        text: `**b)** Vonjunk ki $3$-at mindkét oldalból, majd osszunk pozitív $2$-vel (hiába negatív a jobb oldal, az osztó $+2 > 0$, tehát a jel **nem** fordul meg!):

$$2x + 3 \\ge -5 \\quad /-3 \\implies 2x \\ge -8 \\quad /:2 \\implies \\mathbf{x \\ge -4}$$

A $-4$-hez **teli pötty ($\\bullet$)** kerül, és a félegyenes **jobbra** mutat.`,
        figure: (
          <InequalityNumberLine
            min={-6}
            max={2}
            interval={{ from: -4, fromInclusive: true, color: 'purple' }}
            title="b) x ≥ −4 megoldáshalmaza"
            footer="x ≥ −4 (teli pötty a −4-nél, jobbra tartó félegyenes)"
          />
        ),
      },
    ],
    answer: `a) $x < 4$; b) $x \\ge -4$.`,
  },
  {
    type: 'example',
    title: 'Negatív együtthatós egyenlőtlenség megoldása',
    difficulty: 1,
    basedOn: 'Egyenlőtlenségek megoldása és a negatív szorzás szabálya',
    problem: `Oldd meg a $-4x + 5 \\le 17$ egyenlőtlenséget a valós számok halmazán, és ellenőrizd a megoldást!`,
    steps: [
      {
        text: `Vonjunk ki $5$-öt mindkét oldalból:

$$-4x + 5 \\le 17 \\quad /-5 \\implies -4x \\le 12$$`,
      },
      {
        text: `Osszuk el mindkét oldalt **$-4$-gyel**! Mivel **negatív** számmal osztunk, a $\\le$ jel megfordul $\\ge$-re:

$$-4x \\le 12 \\quad /:(-4) \\implies \\mathbf{x \\ge -3}$$`,
        figure: <NegativeFlipDiagram />,
      },
      {
        text: `**Ellenőrzés két ponton:**
- A határszámon ($x = -3$): $-4 \\cdot (-3) + 5 = 12 + 5 = 17 \\le 17$ ✓ (igaz az egyenlőség!).
- A tartomány belsejéből ($x = 0 \\ge -3$): $-4 \\cdot 0 + 5 = 5 \\le 17$ ✓ (teljesül!).`,
      },
    ],
    answer: `$x \\ge -3$.`,
  },
  {
    type: 'example',
    title: 'Magyar kulcsszavak lefordítása két feltételből',
    difficulty: 1,
    basedOn: 'Az egyenlőtlenségi jelek és a magyar kulcsszavak',
    problem: `Mely **egész** számokra teljesül egyszerre mindkét állítás?
- A szám háromszorosa **kevesebb, mint** $18$.
- A szám kétszerese **legalább** $6$.`,
    steps: [
      {
        text: `Fordítsuk le a kulcsszavakat egyenlőtlenségekre ($x \\in \\mathbb{Z}$):
- „háromszorosa kevesebb, mint $18$” $\\implies 3x < 18 \\quad /:3 \\implies x < 6$.
- „kétszerese legalább $6$” $\\implies 2x \\ge 6 \\quad /:2 \\implies x \\ge 3$.`,
      },
      {
        text: `A két feltétel együtt: $3 \\le x < 6$. Mivel $x$ egész szám, a $3$ még beletartozik (teli pötty), a $6$ viszont már nem (üres karika), így a megoldások: **$3, 4, 5$**.`,
      },
    ],
    answer: `A feltételeket kielégítő egész számok: $3, 4, 5$.`,
  },
  {
    type: 'example',
    title: 'Egyenlet és egyenlőtlenség egymás mellett, hárompontos ellenőrzéssel',
    difficulty: 1,
    basedOn: 'Egyenlet és egyenlőtlenség: mi azonos, mi más?',
    problem: `a) Oldd meg az $5 - 2x = 11$ egyenletet!
b) Oldd meg az $5 - 2x \\ge 11$ egyenlőtlenséget a valós számok halmazán, és ellenőrizd a megoldást három számmal!`,
    steps: [
      {
        text: `**a)** Vonjunk ki $5$-öt, majd osszunk $-2$-vel:

$$5 - 2x = 11 \\quad /-5 \\implies -2x = 6 \\quad /:(-2) \\implies x = -3$$

Az egyenletnél a $-2$-vel való osztás semmit nem fordít meg, mert az egyenlőségjelnek nincs iránya.`,
      },
      {
        text: `**b)** Ugyanazok a lépések, de most a $-2$-vel való osztásnál a $\\ge$ jel $\\le$-re fordul:

$$5 - 2x \\ge 11 \\quad /-5 \\implies -2x \\ge 6 \\quad /:(-2) \\implies \\mathbf{x \\le -3}$$

A határpont ($-3$) éppen az a) rész megoldása, ahogy várható volt.`,
      },
      {
        text: `**Ellenőrzés** az eredeti egyenlőtlenségbe helyettesítve:
- határpont, $x = -3$: $5 - 2 \\cdot (-3) = 5 + 6 = 11$, és $11 \\ge 11$ igaz (egyenlőség) ✓;
- belső pont, $x = -5$: $5 + 10 = 15 \\ge 11$ igaz ✓;
- külső pont, $x = 0$: $5 \\ge 11$ hamis ✓, tehát a $0$ valóban nem megoldás.

Ha a jelet elfelejtettük volna megfordítani ($x \\ge -3$), a $0$-nak igaznak kellett volna lennie, de nem az: a próba ezt azonnal megmutatja.`,
        figure: (
          <TestPointsLine
            min={-6}
            max={2}
            boundary={-3}
            points={[
              { value: -5, status: 'ok', tag: 'belső' },
              { value: -3, status: 'edge', tag: 'határ' },
              { value: 0, status: 'bad', tag: 'külső' },
            ]}
            title="5 − 2x ≥ 11 ellenőrzése: x ≤ −3"
            footer="A −3-nál egyenlőség, balra igaz, jobbra hamis"
          />
        ),
      },
    ],
    answer: `a) $x = -3$; b) $x \\le -3$ (a $-3$ is megoldás).`,
  },

  // ── Közepes feladatok (difficulty: 2) ──────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Zárójeles egyenlőtlenség és a legnagyobb egész megoldás',
    difficulty: 2,
    basedOn: 'Egyenlőtlenségek megoldása és a negatív szorzás szabálya',
    problem: `Oldd meg a valós számok halmazán a

$$3(2x - 1) - 5(x + 2) > 4x - 1$$

egyenlőtlenséget, majd add meg a **legnagyobb egész** megoldást!`,
    steps: [
      {
        text: `Bontsuk fel a zárójeleket (figyelj a $-5$ előjelére!):

$$6x - 3 - 5x - 10 > 4x - 1$$

Vonjuk össze az egynemű tagokat a bal oldalon:

$$x - 13 > 4x - 1$$`,
      },
      {
        text: `Rendezzük az $x$-eket egy oldalra: vonjunk ki $4x$-et és adjunk hozzá $13$-at:

$$-3x > 12$$

Most osszunk **$-3$-mal**, és **fordítsuk meg** a relációjelet:

$$\\mathbf{x < -4}$$`,
      },
      {
        text: `**Legnagyobb egész megoldás:** mivel szigorú $<$ jel van, a $-4$ már **NEM** megoldás! A $-4$-től balra eső legnagyobb egész szám a **$-5$**.
*(Ellenőrzés $x = -5$-re: bal oldal $3(-11) - 5(-3) = -33 + 15 = -18$, jobb oldal $4(-5) - 1 = -21$, és $-18 > -21$. ✓ $x = -4$-re mindkét oldal $-17$, tehát nem nagyobb!)*`,
      },
    ],
    answer: `Valós megoldás: $x < -4$; legnagyobb egész megoldás: $-5$.`,
  },
  {
    type: 'example',
    title: 'Törtes egyenlőtlenség mínusz jellel a tört előtt',
    difficulty: 2,
    basedOn: 'Egyenlőtlenségek megoldása és a negatív szorzás szabálya',
    problem: `Oldd meg az alábbi egyenlőtlenséget a valós számok halmazán!

$$\\frac{2x + 1}{3} - \\frac{x - 4}{2} \\le 2$$`,
    steps: [
      {
        text: `Szorozzuk meg mindkét oldalt a nevezők legkisebb közös többszörösével, a **pozitív $6$-tal** (a $\\le$ jel iránya marad):

$$6 \\cdot \\frac{2x + 1}{3} - 6 \\cdot \\frac{x - 4}{2} \\le 6 \\cdot 2$$

$$2(2x + 1) - 3(x - 4) \\le 12$$`,
      },
      {
        text: `Bontsuk fel a zárójeleket, és vigyázz a második tagnál a $-3 \\cdot (-4) = +12$ előjelére:

$$4x + 2 - 3x + 12 \\le 12$$

$$x + 14 \\le 12 \\quad /-14 \\implies \\mathbf{x \\le -2}$$`,
      },
      {
        text: `**Ellenőrzés** a határértékre ($x = -2$):

$$\\frac{2(-2) + 1}{3} - \\frac{-2 - 4}{2} = \\frac{-3}{3} - \\frac{-6}{2} = -1 - (-3) = 2 \\le 2 \\quad \\checkmark$$`,
      },
    ],
    answer: `$x \\le -2$.`,
  },
  {
    type: 'example',
    title: 'Kettős egyenlőtlenség és az egész megoldások összege',
    difficulty: 2,
    basedOn: 'Kettős egyenlőtlenségek és az egész megoldások',
    problem: `Adott a $-5 < 3x + 4 \\le 13$ kettős egyenlőtlenség.
a) Oldd meg a valós számok halmazán, és ábrázold a számegyenesen!
b) Hány **egész** megoldása van, és mennyi ezeknek az **összege**?`,
    steps: [
      {
        text: `**a)** Végezzük el ugyanazt a műveletet mindhárom részen: először vonjunk ki $4$-et, majd osszunk pozitív $3$-mal:

$$-5 < 3x + 4 \\le 13 \\quad /-4 \\implies -9 < 3x \\le 9 \\quad /:3 \\implies \\mathbf{-3 < x \\le 3}$$`,
        figure: (
          <InequalityNumberLine
            min={-4}
            max={4}
            interval={{ from: -3, to: 3, fromInclusive: false, toInclusive: true, color: 'emerald' }}
            integerDots={[-2, -1, 0, 1, 2, 3]}
            title="−3 < x ≤ 3 és egész megoldásai"
            footer="Egész megoldások: −2, −1, 0, 1, 2, 3"
          />
        ),
      },
      {
        text: `**b)** A $-3$ szigorú jel miatt kimarad, a $3$ viszont $\\le$ miatt beletartozik, tehát az egész megoldások:

$$-2,\\ -1,\\ 0,\\ 1,\\ 2,\\ 3$$

Ez **6 darab** egész szám. Összegük (a $-2$ és $+2$, valamint a $-1$ és $+1$ kiütik egymást):

$$(-2 + 2) + (-1 + 1) + 0 + 3 = \\mathbf{3}$$`,
      },
    ],
    answer: `a) $-3 < x \\le 3$; b) $6$ darab egész megoldás, összegük $3$.`,
  },

  // ── Felvételi szintű feladatok (difficulty: 3) ─────────────
  { type: 'section', title: 'Felvételi szintű feladatok' },
  {
    type: 'example',
    title: 'Negatív szorzó kettős egyenlőtlenségben és különleges eset',
    difficulty: 3,
    basedOn: 'Kettős egyenlőtlenségek és az egész megoldások',
    problem: `a) Hány egész megoldása van a $-7 \\le 5 - 3x < 14$ kettős egyenlőtlenségnek?
b) Oldd meg a valós számok halmazán: $2(x - 3) + 5 > 2x + 1$!`,
    steps: [
      {
        text: `**a)** Először vonjunk ki $5$-öt mindhárom részből:

$$-7 - 5 \\le -3x < 14 - 5 \\implies -12 \\le -3x < 9$$

Most osszunk **$-3$-mal**! Mindkét relációjel megfordul:

$$4 \\ge x > -3 \\quad \\text{vagyis} \\quad \\mathbf{-3 < x \\le 4}$$

Az egész megoldások: $-2, -1, 0, 1, 2, 3, 4$, ez összesen **7 darab** egész szám.`,
      },
      {
        text: `**b)** Bontsuk fel a zárójelet és rendezzük az egyenlőtlenséget:

$$2x - 6 + 5 > 2x + 1 \\implies 2x - 1 > 2x + 1 \\quad /-2x \\implies -1 > 1$$

Mivel a $-1 > 1$ állítás **hamis** (ellentmondás), egyetlen valós szám sem elégíti ki az egyenlőtlenséget: **nincs megoldás ($\\emptyset$)**.`,
      },
    ],
    answer: `a) $7$ darab egész megoldás ($-2$-től $4$-ig); b) nincs megoldás ($\\emptyset$).`,
  },
  {
    type: 'example',
    title: 'Pontverseny szöveges feladat: legalább hány jó válasz kell?',
    difficulty: 3,
    basedOn: 'Szöveges feladatok egyenlőtlenséggel',
    problem: `Egy $20$ kérdésből álló matematikaversenyen minden helyes válasz **$+5$ pontot** ér, minden hibás válaszért pedig **$-2$ pont** jár. Anna **mind a $20$ kérdésre** válaszolt, és célja, hogy **legalább $68$ pontot** szerezzen. **Legalább hány** feladatot kell helyesen megoldania?`,
    steps: [
      {
        text: `Legyen a helyes válaszok száma $x$ (egész szám, $0 \\le x \\le 20$). Mivel minden kérdésre válaszolt, a hibás válaszok száma $(20 - x)$.`,
      },
      {
        text: `Írjuk fel Anna pontszámát, és állítsuk fel a *„legalább 68”* ($\\ge 68$) egyenlőtlenséget:

$$5x - 2(20 - x) \\ge 68$$

$$5x - 40 + 2x \\ge 68 \\implies 7x - 40 \\ge 68 \\implies 7x \\ge 108 \\implies x \\ge \\frac{108}{7} = 15\\frac{3}{7}$$`,
      },
      {
        text: `Mivel $x$ csak egész szám lehet, a $15\\frac{3}{7}$-nél nem kisebb legkisebb egész a **$16$**.
**Ellenőrzés a szövegben:**
- $16$ jó és $4$ rossz válasz: $16 \\cdot 5 - 4 \\cdot 2 = 80 - 8 = 72$ pont ($\\ge 68$, teljesül!).
- $15$ jó és $5$ rossz válasz: $15 \\cdot 5 - 5 \\cdot 2 = 75 - 10 = 65$ pont ($< 68$, még kevés!).`,
      },
    ],
    answer: `Legalább $16$ feladatot kell helyesen megoldania.`,
  },
  {
    type: 'example',
    title: 'Osztálykirándulás: „legfeljebb” vagy „kevesebb mint”?',
    difficulty: 3,
    basedOn: 'Szöveges feladatok egyenlőtlenséggel',
    problem: `A 8.b osztály kirándulni megy. A busz bérlése összesen $96\\,000\\text{ Ft}$, a múzeumi belépő fejenként $1800\\text{ Ft}$. A költségeket a résztvevő diákok egyenlő arányban fizetik, és az osztályfőnök azt szeretné, hogy egy diákra **legfeljebb** $5000\\text{ Ft}$ jusson.
a) **Legalább** hány diáknak kell elmennie a kirándulásra?
b) Hogyan változik a válasz, ha a fejenkénti költségnek **kevesebbnek kell lennie, mint** $5000\\text{ Ft}$?`,
    steps: [
      {
        text: `Legyen a résztvevők száma $n$ (pozitív egész). A teljes költség $96\\,000 + 1800n$ forint. Ha mindenki legfeljebb $5000\\text{ Ft}$-ot fizet, akkor együtt legfeljebb $5000n$ forintot fizetnek, és ebből ki kell jönnie a teljes költségnek:

$$96\\,000 + 1800n \\le 5000n$$

Figyeld meg: a szövegben „legfeljebb” áll, a kérdés mégis „legalább”. Nem a kérdés szava dönt, hanem az egyenlőtlenség megoldása.`,
      },
      {
        text: `**a)** Vonjunk ki $1800n$-et mindkét oldalból, majd osszunk pozitív $3200$-zal:

$$96\\,000 \\le 3200n \\quad /:3200 \\implies 30 \\le n \\iff \\mathbf{n \\ge 30}$$

A határszám egész, és a $\\le$ miatt a $30$ is jó: legalább **$30$ diák** kell.
**Ellenőrzés:** $30$ diáknál $96\\,000 + 30 \\cdot 1800 = 150\\,000\\text{ Ft}$, ez fejenként $150\\,000 : 30 = 5000\\text{ Ft}$, éppen a megengedett. $29$ diáknál $148\\,200 : 29 \\approx 5110\\text{ Ft}$, ez már több.`,
        figure: (
          <InequalityNumberLine
            min={26}
            max={35}
            interval={{ from: 30, fromInclusive: true, color: 'purple' }}
            integerDots={[30, 31, 32, 33, 34, 35]}
            title="a) legfeljebb 5000 Ft/fő: n ≥ 30"
            footer="A 30 is jó (teli pötty): éppen 5000 Ft jut egy főre"
          />
        ),
      },
      {
        text: `**b)** Most szigorú a feltétel: $96\\,000 + 1800n < 5000n \\implies 96\\,000 < 3200n \\implies n > 30$.
A $30$ már nem jó (ott pontosan $5000\\text{ Ft}$ jutna egy főre, ami nem kevesebb $5000$-nél), ezért legalább **$31$ diák** kell. Ellenőrzés: $96\\,000 + 31 \\cdot 1800 = 151\\,800\\text{ Ft}$, fejenként $151\\,800 : 31 \\approx 4897\\text{ Ft} < 5000\\text{ Ft}$.`,
        figure: (
          <InequalityNumberLine
            min={26}
            max={35}
            interval={{ from: 30, fromInclusive: false, color: 'indigo' }}
            integerDots={[31, 32, 33, 34, 35]}
            title="b) kevesebb mint 5000 Ft/fő: n > 30"
            footer="A 30 kiesik (üres karika), az első jó egész a 31"
          />
        ),
      },
    ],
    answer: `a) Legalább $30$ diáknak kell mennie; b) ekkor legalább $31$ diáknak.`,
  },
  {
    type: 'example',
    title: 'Háromszög kerülete és a háromszög-egyenlőtlenség',
    difficulty: 3,
    basedOn: 'Szöveges feladatok egyenlőtlenséggel',
    problem: `Egy egyenlő szárú háromszög alapja $x\\text{ cm}$, a két szára pedig egyaránt $(2x - 3)\\text{ cm}$ hosszú. A háromszög kerülete **legfeljebb** $39\\text{ cm}$. Milyen **egész** szám lehet $x$, ha figyelembe vesszük, hogy a háromszög valóban megszerkeszthető legyen?`,
    steps: [
      {
        text: `**Első feltétel: a kerület felső korlátja („legfeljebb 39”):**

$$x + 2(2x - 3) \\le 39 \\implies x + 4x - 6 \\le 39 \\implies 5x \\le 45 \\implies x \\le 9$$`,
      },
      {
        text: `**Második feltétel: a háromszög-egyenlőtlenség és az oldalak pozitivitása:**
Bármely két oldal összege szigorúan nagyobb a harmadiknál! A két szár összege legyen nagyobb az alapnál:

$$(2x - 3) + (2x - 3) > x \\implies 4x - 6 > x \\implies 3x > 6 \\implies x > 2$$

*(Ezzel az oldalak is pozitívak: $x > 2 > 0$ és $2x - 3 > 1 > 0$, és az alap + szár > szár is automatikusan teljesül, mert $x > 0$.)*`,
      },
      {
        text: `A két feltételből: $2 < x \\le 9$. Mivel $x$ egész szám, $x \\in \\{3, 4, 5, 6, 7, 8, 9\\}$, ez **7 különböző** egész érték lehet.
*(Vigyázz: $x = 2$ esetén az oldalak $2, 1, 1$ lennének, amiből nem lesz háromszög, mert $1 + 1 = 2$!)*`,
      },
    ],
    answer: `Az $x$ lehetséges egész értékei: $3, 4, 5, 6, 7, 8, 9$ ($7$ darab).`,
  },

  // ── Tipikus hibák feladatmegoldás közben ───────────────────
  { type: 'section', title: 'Tipikus hibák feladatmegoldás közben' },
  {
    type: 'mistake',
    title: 'Elfelejtett jelfordítás negatívval való szorzáskor vagy osztáskor',
    wrong: `„$5 - 2x < 11 \\implies -2x < 6 \\implies x < -3$.”`,
    why: `A $-2$-vel való osztáskor a relációjel iránya nem maradt ugyanaz: ha kipróbálod az $x = -4$-et (ami $< -3$), akkor $5 - 2(-4) = 13$, és $13 < 11$ **hamis**!`,
    right: `$-2x < 6 \\quad /:(-2) \\implies \\mathbf{x > -3}$. Ellenőrzés $x = 0$-ra: $5 - 0 = 5 < 11$ ✓.`,
  },
  {
    type: 'mistake',
    title: 'Üres karika és teli pötty, illetve szigorú és nem szigorú jel felcserélése',
    wrong: `„Az $x \\le 4$ esetén a $4$-et nem szabad beleszámolni, a $3 < x < 7$ pedig $5$ darab egész számot tartalmaz.”`,
    why: `A $\\le$ jel **megengedi** az egyenlőséget, tehát a $4$ igenis megoldás ($\\bullet$). A $3 < x < 7$ kettős egyenlőtlenségben viszont mindkét végpont szigorú ($\\circ$), így sem a $3$, sem a $7$ nem tartozik bele: csak a $4, 5, 6$ (**3 darab**)!`,
    right: `$\\le, \\ge \\to$ teli pötty (a végpont is megoldás); $<, > \\to$ üres karika (a végpont kimarad).`,
  },
  {
    type: 'mistake',
    title: 'Félreértett negatív határok a legkisebb/legnagyobb egész keresésénél',
    wrong: `„Ha $x < -4{,}2$, akkor a legnagyobb egész megoldás a $-4$.”`,
    why: `A negatív számoknál a számegyenesen **balra** csökken az érték! A $-4$ jobbra van a $-4{,}2$-től, tehát $-4 > -4{,}2$, vagyis a $-4$ **nem** kisebb $-4{,}2$-nél!`,
    right: `Ha $x < -4{,}2$, a $-4{,}2$-től balra eső első egész szám a **$-5$**, ezért ez a legnagyobb egész megoldás.`,
  },
  {
    type: 'tip',
    title: '10 másodperces próbabehelyettesítés a végén',
    body: `Ha megoldottál egy egyenlőtlenséget és mondjuk $x > 2$-t kaptál, **válassz fejben két számot**: a határnál egy **kicsit nagyobbat** (pl. $3$-at) és egy **kicsit kisebbet** (pl. $1$-et), és helyettesítsd be az **eredeti** egyenlőtlenségbe! A $3$-nak igaznak, az $1$-nek hamisnak kell lennie. Ezzel azonnal észreveszed, ha elfelejtetted megfordítani a relációjelet!`,
  },

  // ── Így jöhet a felvételin (exam-task) ─────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Egyenlőtlenségek a 8. osztályos felvételin: összetett feladat',
    points: 6,
    problem: `Oldd meg az alábbi három részfeladatot!
a) Oldd meg a valós számok halmazán a $\\dfrac{3 - 2x}{4} > x - 3$ egyenlőtlenséget, és add meg a **legnagyobb egész** megoldást!
b) Add meg a $-5 < 1 - 2x \\le 7$ kettős egyenlőtlenség összes **egész** megoldását!
c) Peti $5000\\text{ Ft}$-tal ment a papírboltba. Vásárolt egy $1450\\text{ Ft}$-os mappát, a maradék pénzéből pedig egyenként $420\\text{ Ft}$-os füzeteket szeretne venni. **Legfeljebb hány** füzetet tud megvenni?`,
    steps: [
      {
        text: `**a)** Szorozzunk meg pozitív $4$-gyel:

$$3 - 2x > 4x - 12$$

Vonjunk ki $4x$-et és $3$-at:

$$-6x > -15 \\quad /:(-6)$$

Mivel negatív számmal osztunk, a jel megfordul:

$$x < \\frac{15}{6} = 2{,}5$$

A $2{,}5$-nél kisebb legnagyobb egész szám a **$2$**.`,
      },
      {
        text: `**b)** Vonjunk ki $1$-et mindhárom részből, majd osszunk $-2$-vel (a jelek megfordulnak!):

$$-6 < -2x \\le 6 \\quad /:(-2) \\implies 3 > x \\ge -3 \\iff -3 \\le x < 3$$

A $-3$ beletartozik, a $3$ nem, így az egész megoldások: **$-3, -2, -1, 0, 1, 2$** ($6$ darab).`,
      },
      {
        text: `**c)** Legyen a füzetek száma $x$ ($x \\in \\mathbb{N}$). A teljes költés legfeljebb $5000\\text{ Ft}$ lehet:

$$1450 + 420x \\le 5000 \\implies 420x \\le 3550 \\implies x \\le \\frac{3550}{420} = 8\\frac{19}{42} \\approx 8{,}45$$

Egész számú füzetet vehet, ezért lefelé kerekítve legfeljebb **$8$ füzetet** vásárolhat ($1450 + 8 \\cdot 420 = 4810\\text{ Ft} \\le 5000\\text{ Ft}$).`,
      },
    ],
    answer: `a) $x < 2{,}5$, legnagyobb egész: $2$; b) $-3, -2, -1, 0, 1, 2$; c) legfeljebb $8$ füzet.`,
    scoring: [
      `a) 2 pont: 1 pont a helyes megoldásért ($x < 2{,}5$), 1 pont a legnagyobb egész megoldásért ($2$).`,
      `b) 2 pont: 1 pont a $-3 \\le x < 3$ átalakításért (helyes jelfordítással), 1 pont a $6$ egész megoldás hiánytalan felsorolásáért.`,
      `c) 2 pont: 1 pont az egyenlőtlenség felírásáért és megoldásáért, 1 pont a helyes egészre kerekített válaszért ($8$ füzet).`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: 'Ha valamelyik lépés vagy szabály bizonytalan, nézd át újra az elméleti összefoglalót.',
  },
];
