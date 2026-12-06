import type { LessonBlock } from '../../../types';
import {
  InterceptTriangleFigure,
  LinearGraphFigure,
  PointOnLineFigure,
  TariffComparisonFigure,
  TwoPointFormulaFigure,
} from './figures';

/**
 * 6.5 Lineáris függvények – KIDOLGOZOTT FELADATOK (csak 8. osztályosoknak: '9-osztaly').
 * Minden `basedOn` mezőnek karakterre pontosan egyeznie kell a `theory.tsx` egyik szakaszcímével!
 */
export const linearisExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    body: `A 8. osztályos központi felvételin az **5. feladat** kedvelt típusa a **lineáris függvény** ($f(x) = ax + b$). Egyetlen megadott egyenlethez általában **4–5 részkérdés** kapcsolódik (összesen $5$–$6$ pontért): függvényérték kiszámítása, a két tengelymetszet és a zérushely meghatározása, annak eldöntése, hogy egy pont rajta van-e a grafikonon, a tengelyekkel közrezárt háromszög területe, valamint egy másik egyenessel alkotott metszéspont vagy párhuzamos egyenes felírása. Gyakoriak továbbá a hétköznapi díjcsomagos és kiürülő tartályos lineáris modellek is.`,
    typicalTasks: [
      'Add meg az f(x) = ax + b függvény x- és y-tengelymetszetét, majd számítsd ki a tengelyekkel bezárt háromszög területét!',
      'Döntsd el számolással, hogy a P(x₀; y₀) pont rajta van-e az egyenesen, és írj fel egy vele párhuzamos egyenest!',
      'Számítsd ki két lineáris függvény metszéspontját, és olvasd le a képletet grafikonról vagy két adott pontból!',
      'Hasonlíts össze két díjcsomagot (alapdíj + egységár) lineáris függvényekkel!',
    ],
  },

  // ── Alapfeladatok (difficulty: 1) ──────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Speciális lineáris függvények: egyenes arányosság és állandó függvény',
    difficulty: 1,
    basedOn: 'A lineáris függvény képlete: f(x) = ax + b és speciális esetei',
    problem: `Adott három lineáris függvény: $f(x) = -4x$, $g(x) = 5$ és $h(x) = 2x - 3$.
a) Melyik grafikonja megy át az origón (egyenes arányosság)?
b) Melyik grafikonja vízszintes egyenes, és van-e ennek zérushelye?
c) Számítsd ki az $f(-2) + g(100) + h(3)$ kifejezés értékét!`,
    steps: [
      {
        text: `**a)** Az $f(x) = ax + b$ egyenes pontosan akkor megy át a $(0; 0)$ origón, ha **$b = 0$**.
Ez az **$f(x) = -4x$** függvénynél teljesül (itt $a = -4$, $b = 0$).`,
      },
      {
        text: `**b)** A grafikon pontosan akkor vízszintes, ha a meredeksége **$a = 0$** (állandó / konstans függvény).
Ez a **$g(x) = 5$** függvény, amely minden $x$-hez $5$-öt rendel. Mivel $g(x) = 5 \\neq 0$, a grafikon párhuzamos az $x$-tengellyel és soha nem metszi azt — tehát **nincs zérushelye**.`,
      },
      {
        text: `**c)** Számoljuk ki külön-külön a három függvényértéket:
- $f(-2) = -4 \\cdot (-2) = 8$
- $g(100) = 5$ *(minden $x$-re $5$!)*
- $h(3) = 2 \\cdot 3 - 3 = 3$
Összegezve: $8 + 5 + 3 = \\mathbf{16}$.`,
      },
    ],
    answer: `a) $f(x) = -4x$; b) $g(x) = 5$, nincs zérushelye; c) $16$.`,
  },
  {
    type: 'example',
    title: 'Meredekség, y-tengelymetszet és függvényérték számítása',
    difficulty: 1,
    basedOn: 'A meredekség (a) jelentése és a lépcső-módszer (Δy / Δx)',
    problem: `Adott az $f(x) = -2x + 7$ lineáris függvény.
a) Mennyi az egyenes meredeksége és hol metszi az $y$-tengelyt?
b) Mennyi $f(-3)$ és $f(5)$ értéke?
c) Melyik $x$ helyen veszi fel a függvény a $15$ értéket?`,
    steps: [
      {
        text: `**a)** Az $f(x) = ax + b$ általános alakkal összehasonlítva $a = \\mathbf{-2}$ (az $x$ együtthatója a meredekség) és $b = 7$.
Mivel $f(0) = 7$, az egyenes az $y$-tengelyt a **$(0; 7)$** pontban metszi.`,
      },
      {
        text: `**b)** Helyettesítsük be a megadott $x$ értékeket a szabályba:
- $f(-3) = -2 \\cdot (-3) + 7 = 6 + 7 = \\mathbf{13}$
- $f(5) = -2 \\cdot 5 + 7 = -10 + 7 = \\mathbf{-3}$`,
      },
      {
        text: `**c)** Olyan $x$-et keresünk, amelyre $f(x) = 15$:
$$-2x + 7 = 15 \\implies -2x = 8 \\implies x = \\mathbf{-4}$$`,
      },
    ],
    answer: `a) Meredekség: $-2$, $y$-tengelymetszet: $(0; 7)$; b) $f(-3) = 13$, $f(5) = -3$; c) $x = -4$.`,
  },
  {
    type: 'example',
    title: 'Zérushely meghatározása és grafikon rajzolása',
    difficulty: 1,
    basedOn: 'Zérushely (f(x) = 0) és a grafikon gyors ábrázolása két ponttal',
    problem: `Adott az $f(x) = \\frac{1}{2}x - 2$ lineáris függvény.
a) Határozd meg a függvény zérushelyét és az $x$-tengellyel alkotott metszéspontját!
b) Rajzold fel a függvény grafikonját a $(0; b)$ pontból induló lépcsőzéssel!`,
    figure: (
      <LinearGraphFigure
        title="Az f(x) = 0,5x − 2 egyenes ábrázolása"
        lines={[{ a: 0.5, b: -2, label: 'f', color: '#4f46e5', labelX: 2.5, labelDy: -14 }]}
        slopeStep={{ fromX: 0, dx: 2, a: 0.5, b: -2, dxLabel: '+2', dyLabel: '+1', color: '#059669' }}
        points={[
          { x: 0, y: -2, label: '(0; −2)', color: '#059669', dx: -48, dy: 4 },
          { x: 4, y: 0, label: '(4; 0)', color: '#d97706', dx: 6, dy: -10 },
        ]}
        bounds={{ xMin: -2, xMax: 6, yMin: -4, yMax: 3 }}
        footer="Lépcső: (0; −2)-ből +2 jobbra, +1 fel → (2; −1), majd újra → (4; 0)!"
      />
    ),
    steps: [
      {
        text: `**a)** A zérushelyen $f(x) = 0$:
$$\\frac{1}{2}x - 2 = 0 \\implies \\frac{1}{2}x = 2 \\implies x = \\mathbf{4}$$
A zérushely tehát $x = 4$, az $x$-tengellyel alkotott metszéspont pedig a **$(4; 0)$** pont.`,
      },
      {
        text: `**b)** Ábrázolás lépcsőzéssel:
1. Jelöljük be az $y$-tengelymetszetet: **$(0; -2)$**.
2. A meredekség $a = \\frac{1}{2}$, vagyis $2$ egységet jobbra lépve $1$ egységet felfelé haladunk: $(0; -2) \\to (2; -1) \\to (4; 0)$.
3. A pontokat összekötve megkapjuk az egyenest.`,
      },
    ],
    answer: `a) Zérushely: $x = 4$, metszéspont: $(4; 0)$; b) $(0; -2)$-ből $+2$ jobbra, $+1$ fel lépcsővel felrajzolt egyenes.`,
  },
  {
    type: 'example',
    title: 'Rajta van-e a pont az egyenesen?',
    difficulty: 1,
    basedOn: 'Pont illeszkedése az egyenesre és hiányzó koordináta keresése',
    problem: `Az alábbi pontok közül melyik fekszik rajta az $f(x) = 3x - 5$ egyenesen: $A(4; 7)$, $B(-2; -1)$, $C(0; -5)$?`,
    steps: [
      {
        text: `Helyettesítsük be az egyes pontok első ($x$) koordinátáját a szabályba, és ellenőrizzük, hogy a kapott érték megegyezik-e a második ($y$) koordinátával:
- **$A(4; 7)$:** $f(4) = 3 \\cdot 4 - 5 = 12 - 5 = 7$. Megegyezik $y_A = 7$-tel $\\implies$ **$A$ rajta van!**`,
      },
      {
        text: `- **$B(-2; -1)$:** $f(-2) = 3 \\cdot (-2) - 5 = -6 - 5 = -11 \\neq -1$ $\\implies$ **$B$ nincs rajta!**
- **$C(0; -5)$:** $f(0) = 3 \\cdot 0 - 5 = -5$. Megegyezik $y_C = -5$-tel $\\implies$ **$C$ rajta van!**`,
      },
    ],
    answer: `Az $A(4; 7)$ és a $C(0; -5)$ pont fekszik rajta az egyenesen, a $B(-2; -1)$ nem.`,
  },

  // ── Közepes feladatok (difficulty: 2) ──────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Függőleges eltolás és a zérushely változása',
    difficulty: 2,
    basedOn: 'Az y-tengelymetszet (b) és a függőleges eltolás',
    problem: `Az $f(x) = \\frac{1}{2}x - 1$ lineáris függvény grafikonját $4$ egységgel **felfelé** toljuk, így megkapjuk a $g$ függvény grafikonját.
a) Írd fel a $g(x)$ hozzárendelési szabályt!
b) Hol metszi a $g$ egyenes az $y$-tengelyt?
c) Határozd meg mindkét függvény zérushelyét!`,
    steps: [
      {
        text: `**a)** Függőleges eltoláskor a meredekség ($a = \\frac{1}{2}$) változatlan marad, csak a $b$ konstans tag nő $4$-gyel:
$$g(x) = \\frac{1}{2}x - 1 + 4 = \\mathbf{\\frac{1}{2}x + 3}$$`,
      },
      {
        text: `**b)** A $g$ szabályában $b = 3$, tehát az $y$-tengelymetszet a **$(0; 3)$** pont.`,
      },
      {
        text: `**c)** A két zérushely az $f(x) = 0$ és a $g(x) = 0$ egyenletből:
- $f$: $\\frac{1}{2}x - 1 = 0 \\implies \\frac{1}{2}x = 1 \\implies x = \\mathbf{2}$
- $g$: $\\frac{1}{2}x + 3 = 0 \\implies \\frac{1}{2}x = -3 \\implies x = \\mathbf{-6}$`,
      },
    ],
    answer: `a) $g(x) = \\frac{1}{2}x + 3$; b) $(0; 3)$; c) $f$ zérushelye $x = 2$, $g$ zérushelye $x = -6$.`,
  },
  {
    type: 'example',
    title: 'Lineáris függvény szabályának leolvasása két pontból',
    difficulty: 2,
    basedOn: 'A képlet leolvasása grafikonról és két megadott pontból',
    problem: `Egy $f$ lineáris függvény grafikonja áthalad az $A(0; -1)$ és a $B(3; 5)$ pontokon. Írd fel az $f(x) = ax + b$ hozzárendelési szabályt!`,
    figure: (
      <LinearGraphFigure
        title="Az A(0; −1) és B(3; 5) pontokon átmenő egyenes"
        lines={[{ a: 2, b: -1, label: 'f', color: '#7c3aed', labelX: 2.3, labelDy: -16 }]}
        slopeStep={{ fromX: 0, dx: 3, a: 2, b: -1, dxLabel: '+3', dyLabel: '+6', color: '#059669' }}
        points={[
          { x: 0, y: -1, label: 'A(0; −1)', color: '#4f46e5', dx: -52, dy: 4 },
          { x: 3, y: 5, label: 'B(3; 5)', color: '#4f46e5', dx: 8, dy: 4 },
        ]}
        bounds={{ xMin: -2, xMax: 5, yMin: -3, yMax: 6 }}
        footer="3 jobbra, 6 fel  →  meredekség a = 6 / 3 = 2, tengelymetszet b = −1"
      />
    ),
    steps: [
      {
        text: `**1. Az $y$-tengelymetszet ($b$) leolvasása:**
Mivel az egyenes átmegy az $A(0; -1)$ ponton, $f(0) = -1$, tehát **$b = -1$**.`,
      },
      {
        text: `**2. A meredekség ($a$) kiszámítása:**
Az $A(0; -1)$-ből a $B(3; 5)$-be jutva $x$ értéke $3 - 0 = 3$-mal, $y$ értéke $5 - (-1) = 6$-tal nő:
$$a = \\frac{y_2 - y_1}{x_2 - x_1} = \\frac{5 - (-1)}{3 - 0} = \\frac{6}{3} = \\mathbf{2}$$`,
      },
      {
        text: `**3. A szabály felírása és ellenőrzés:**
$$f(x) = 2x - 1$$
*Ellenőrzés:* $f(0) = -1$, $f(3) = 2 \\cdot 3 - 1 = 5$. ✓`,
      },
    ],
    answer: `Az egyenes szabálya: $f(x) = 2x - 1$.`,
  },
  {
    type: 'example',
    title: 'Párhuzamos egyenes felírása adott ponton át',
    difficulty: 2,
    basedOn: 'Párhuzamos egyenesek és azonos tengelymetszetű egyenesek',
    problem: `Írd fel annak a $g$ lineáris függvénynek a szabályát, amelynek grafikonja **párhuzamos** az $f(x) = -\\frac{1}{2}x + 4$ egyenessel, és áthalad a $P(6; -1)$ ponton!`,
    steps: [
      {
        text: `**1. Meredekség átvétele:**
Két párhuzamos egyenes meredeksége egyenlő, így a keresett $g$ függvény meredeksége is $a = -\\frac{1}{2}$:
$$g(x) = -\\frac{1}{2}x + b$$`,
      },
      {
        text: `**2. A $b$ tengelymetszet meghatározása a $P(6; -1)$ pontból:**
Mivel $P$ rajta van a grafikonon, $g(6) = -1$:
$$-\\frac{1}{2} \\cdot 6 + b = -1 \\implies -3 + b = -1 \\implies b = \\mathbf{2}$$`,
      },
      {
        text: `Tehát a keresett függvény szabálya: **$g(x) = -\\frac{1}{2}x + 2$**.`,
      },
    ],
    answer: `$g(x) = -\\frac{1}{2}x + 2$.`,
  },
  {
    type: 'example',
    title: 'Két lineáris függvény metszéspontjának kiszámítása',
    difficulty: 2,
    basedOn: 'Két egyenes metszéspontja és a tengelyekkel bezárt háromszög',
    problem: `Számítsd ki az $f(x) = 2x - 3$ és a $g(x) = -x + 6$ lineáris függvények grafikonjának metszéspontját!`,
    figure: (
      <LinearGraphFigure
        title="Két egyenes metszéspontja: f(x) = 2x − 3 és g(x) = −x + 6"
        lines={[
          { a: 2, b: -3, label: 'f', color: '#4f46e5', labelX: 4, labelDy: -12 },
          { a: -1, b: 6, label: 'g', color: '#e11d48', labelX: 0.6, labelDy: -12 },
        ]}
        points={[
          { x: 3, y: 3, label: 'M(3; 3)', color: '#059669', dx: 8, dy: -6 },
        ]}
        bounds={{ xMin: -1, xMax: 6, yMin: -4, yMax: 7 }}
        footer="2x − 3 = −x + 6  →  3x = 9  →  x = 3, y = 3  →  M(3; 3)"
      />
    ),
    steps: [
      {
        text: `**1. A két függvényérték egyenlővé tétele:**
A metszéspontban $f(x) = g(x)$:
$$2x - 3 = -x + 6$$
$$3x = 9 \\implies x = \\mathbf{3}$$`,
      },
      {
        text: `**2. Az $y$ koordináta kiszámítása és ellenőrzés:**
- $f(3) = 2 \\cdot 3 - 3 = 3$
- *Ellenőrzés a $g$-vel:* $g(3) = -3 + 6 = 3$ ✓
Tehát a két egyenes metszéspontja az **$M(3; 3)$** pont.`,
      },
    ],
    answer: `A metszéspont koordinátái: $(3; 3)$.`,
  },
  {
    type: 'example',
    title: 'Hétköznapi modell: két mobil-díjcsomag összehasonlítása',
    difficulty: 2,
    basedOn: 'Hétköznapi lineáris modellek és ellenőrzés',
    problem: `Két mobilnet-díjcsomag közül választhatunk:
- **A csomag:** $3000\\text{ Ft}$ havi alapdíj + $500\\text{ Ft/GB}$ adatdíj;
- **B csomag:** nincs alapdíj, de minden GB adat $1000\\text{ Ft}$-ba kerül.
a) Írd fel a két havi költségfüggvényt (ezer Ft-ban, $x$ a felhasznált GB-ok száma)!
b) Hány GB adatforgalomnál kerül pontosan ugyanannyiba a két csomag?
c) Melyik csomag olcsóbb $10\\text{ GB}$ esetén, és mennyivel?`,
    figure: (
      <TariffComparisonFigure
        title="A csomag (0,5x + 3) és B csomag (1x) havi költsége"
        xAxisLabel="Adatforgalom (GB)"
        yAxisLabel="Költség (ezer Ft)"
      />
    ),
    steps: [
      {
        text: `**a)** Ezer Ft-ban számolva az alapdíjak $b_A = 3$ és $b_B = 0$, az egységárak pedig $a_A = 0{,}5$ és $a_B = 1$:
- $A(x) = 0{,}5x + 3$
- $B(x) = x$`,
      },
      {
        text: `**b)** Akkor kerülnek ugyanannyiba, amikor $A(x) = B(x)$:
$$0{,}5x + 3 = x \\implies 3 = 0{,}5x \\implies x = \\mathbf{6\\text{ GB}}$$
*Ellenőrzés:* $A(6) = 0{,}5 \\cdot 6 + 3 = 6\\text{ ezer Ft} = 6000\\text{ Ft}$, és $B(6) = 6000\\text{ Ft}$. ✓`,
      },
      {
        text: `**c)** Helyettesítsük be $x = 10$-et mindkét képletbe:
- $A(10) = 0{,}5 \\cdot 10 + 3 = 8\\text{ ezer Ft} = 8000\\text{ Ft}$
- $B(10) = 10\\text{ ezer Ft} = 10\\,000\\text{ Ft}$
Tehát $10\\text{ GB}$ esetén az **A csomag** olcsóbb, mégpedig **$2000\\text{ Ft}$-tal**.`,
      },
    ],
    answer: `a) $A(x) = 0{,}5x + 3$, $B(x) = x$ (ezer Ft); b) $6\\text{ GB}$-nál ($6000\\text{ Ft}$); c) az A csomag $2000\\text{ Ft}$-tal olcsóbb.`,
  },

  // ── Nehéz feladatok (difficulty: 3) ────────────────────────
  { type: 'section', title: 'Nehéz feladatok' },
  {
    type: 'example',
    title: 'A tengelyekkel bezárt háromszög területe negatív metszésponttal',
    difficulty: 3,
    basedOn: 'Két egyenes metszéspontja és a tengelyekkel bezárt háromszög',
    problem: `Az $f(x) = \\frac{3}{4}x - 6$ lineáris függvény grafikonja mindkét koordinátatengelyt metszi. Mekkora a grafikon és a két tengely által közrezárt háromszög területe?`,
    figure: (
      <InterceptTriangleFigure
        title="Az f(x) = 0,75x − 6 és a tengelyek által bezárt háromszög"
        a={0.75}
        b={-6}
        bounds={{ xMin: -2, xMax: 10, yMin: -7, yMax: 3 }}
        lineLabel="f"
      />
    ),
    steps: [
      {
        text: `**1. Az $y$-tengelymetszet:**
$x = 0$ helyettesítéssel $f(0) = -6$, tehát a metszéspont $(0; -6)$.
Az $y$-tengelyen fekvő befogó hossza: $\\lvert -6 \\rvert = \\mathbf{6\\text{ egység}}$.`,
      },
      {
        text: `**2. A zérushely ($x$-tengelymetszet):**
$$\\frac{3}{4}x - 6 = 0 \\implies \\frac{3}{4}x = 6 \\implies x = 6 \\cdot \\frac{4}{3} = \\mathbf{8}$$
Az $x$-tengelymetszet $(8; 0)$, tehát az $x$-tengelyen fekvő befogó hossza $\\mathbf{8\\text{ egység}}$.`,
      },
      {
        text: `**3. A derékszögű háromszög területe:**
$$T = \\frac{8 \\cdot 6}{2} = \\mathbf{24\\text{ területegység}}$$`,
      },
    ],
    answer: `A közrezárt háromszög területe $24\\text{ területegység}$.`,
  },
  {
    type: 'example',
    title: 'Hiányzó paraméter meghatározása adott területből',
    difficulty: 3,
    basedOn: 'Két egyenes metszéspontja és a tengelyekkel bezárt háromszög',
    problem: `Az $f(x) = -2x + b$ (ahol $b > 0$) egyenes és a két koordinátatengely által közrezárt háromszög területe pontosan $16\\text{ területegység}$. Határozd meg $b$ értékét!`,
    steps: [
      {
        text: `**1. A két tengelymetszet kifejezése $b$-vel:**
- Az $y$-tengelymetszet $(0; b)$, így az egyik befogó hossza $b$ (mivel $b > 0$).
- A zérushely: $-2x + b = 0 \\implies x = \\frac{b}{2}$, így a másik befogó hossza $\\frac{b}{2}$.`,
      },
      {
        text: `**2. A terület egyenletének felírása:**
$$T = \\frac{b \\cdot \\frac{b}{2}}{2} = \\frac{b^2}{4}$$
Mivel a terület $16$:
$$\\frac{b^2}{4} = 16 \\implies b^2 = 64$$`,
      },
      {
        text: `Mivel a feladat kiköti, hogy $b > 0$, ezért $b = \\mathbf{8}$.
*(Ellenőrzés: $f(x) = -2x + 8$ tengelymetszetei $(0; 8)$ és $(4; 0)$, a terület $\\frac{8 \\cdot 4}{2} = 16$. ✓)*`,
      },
    ],
    answer: `$b = 8$.`,
  },
  {
    type: 'example',
    title: 'Ismeretlen koordináta és egyenlet felírása két általános pontból',
    difficulty: 3,
    basedOn: 'A képlet leolvasása grafikonról és két megadott pontból',
    problem: `Egy $f(x) = ax + b$ lineáris függvény grafikonja áthalad az $A(-2; -1)$ és a $B(4; 11)$ pontokon.
a) Határozd meg $a$ és $b$ értékét!
b) Mekkora legyen $k$, hogy a $C(k; 17)$ pont is rajta legyen az egyenesen?`,
    figure: (
      <TwoPointFormulaFigure
        title="Két általános pontból egyenes: A(−2; −1) és B(4; 11)"
        p1={{ x: -2, y: -1, label: 'A(−2; −1)' }}
        p2={{ x: 4, y: 11, label: 'B(4; 11)' }}
        bounds={{ xMin: -3, xMax: 6, yMin: -2, yMax: 12 }}
        footer="a = (11 − (−1)) / (4 − (−2)) = 12 / 6 = 2   →   b = 11 − 2·4 = 3   →   f(x) = 2x + 3"
      />
    ),
    steps: [
      {
        text: `**a) Meredekség kiszámítása a két pontból:**
$$a = \\frac{11 - (-1)}{4 - (-2)} = \\frac{12}{6} = \\mathbf{2}$$
Így a függvény $f(x) = 2x + b$ alakú.`,
      },
      {
        text: `Helyettesítsük be a $B(4; 11)$ pontot $b$ meghatározásához:
$$2 \\cdot 4 + b = 11 \\implies 8 + b = 11 \\implies b = \\mathbf{3}$$
*(Ellenőrzés $A$-val: $f(-2) = 2 \\cdot (-2) + 3 = -1$. ✓)* Tehát $f(x) = 2x + 3$.`,
      },
      {
        text: `**b)** A $C(k; 17)$ pont akkor van rajta az egyenesen, ha $f(k) = 17$:
$$2k + 3 = 17 \\implies 2k = 14 \\implies k = \\mathbf{7}$$`,
      },
    ],
    answer: `a) $a = 2$, $b = 3$, tehát $f(x) = 2x + 3$; b) $k = 7$.`,
  },
  {
    type: 'example',
    title: 'Azonos y-tengelymetszetű egyenesek és az x-tengellyel bezárt háromszög',
    difficulty: 3,
    basedOn: 'Párhuzamos egyenesek és azonos tengelymetszetű egyenesek',
    problem: `Adott az $f(x) = 2x + 4$ és a $g(x) = -x + 4$ lineáris függvény.
a) Hol metszi egymást a két egyenes?
b) Határozd meg mindkét egyenes $x$-tengellyel alkotott metszéspontját ($A$ és $B$)!
c) Számítsd ki a két egyenes és az $x$-tengely által közrezárt $ABM$ háromszög területét!`,
    figure: (
      <LinearGraphFigure
        title="Az f(x) = 2x + 4 és g(x) = −x + 4 egyenesek háromszöge"
        lines={[
          { a: 2, b: 4, label: 'f', color: '#4f46e5', labelX: -1.5, labelDy: -12 },
          { a: -1, b: 4, label: 'g', color: '#e11d48', labelX: 2.5, labelDy: -12 },
        ]}
        points={[
          { x: 0, y: 4, label: 'M(0; 4)', color: '#059669', dx: 8, dy: -6 },
          { x: -2, y: 0, label: 'A(−2; 0)', color: '#4f46e5', dx: -46, dy: 14 },
          { x: 4, y: 0, label: 'B(4; 0)', color: '#e11d48', dx: 6, dy: 14 },
        ]}
        bounds={{ xMin: -3, xMax: 5, yMin: -1, yMax: 5 }}
        footer="Alap AB = 4 − (−2) = 6, magasság m = 4  →  T = (6 · 4) / 2 = 12 területegység"
      />
    ),
    steps: [
      {
        text: `**a)** Mindkét egyenesben $b = 4$, a meredekségeik viszont különbözőek ($2 \\neq -1$), tehát **számolás nélkül** is látszik, hogy a közös pontjuk az $y$-tengelymetszet: **$M(0; 4)$**.`,
      },
      {
        text: `**b)** Számoljuk ki a két zérushelyet:
- $f(x) = 0 \\implies 2x + 4 = 0 \\implies x = -2$, tehát **$A(-2; 0)$**.
- $g(x) = 0 \\implies -x + 4 = 0 \\implies x = 4$, tehát **$B(4; 0)$**.`,
      },
      {
        text: `**c)** Az $ABM$ háromszög $AB$ alapja az $x$-tengelyen fekszik, hossza $4 - (-2) = 6\\text{ egység}$.
Az $M(0; 4)$ csúcs távolsága az $x$-tengelytől (a háromszög magassága) $m = 4\\text{ egység}$.
$$T = \\frac{6 \\cdot 4}{2} = \\mathbf{12\\text{ területegység}}$$`,
      },
    ],
    answer: `a) $M(0; 4)$; b) $A(-2; 0)$ és $B(4; 0)$; c) $12$ területegység.`,
  },
  {
    type: 'example',
    title: 'Kiürülő víztartály: lineáris modell negatív meredekséggel',
    difficulty: 3,
    basedOn: 'Hétköznapi lineáris modellek és ellenőrzés',
    problem: `Egy $240$ literes víztartályból megnyitott csapon át egyenletesen, percenként $15$ liter víz folyik ki.
a) Írd fel a $t$ perc elteltével a tartályban maradó vízmennyiséget megadó $V(t)$ lineáris függvényt!
b) Hány liter víz van még a tartályban $6$ perc elteltével?
c) Hány perc múlva lesz a tartályban pontosan $60$ liter víz?
d) Mennyi idő alatt ürül ki teljesen a tartály (mi a függvény zérushelye)?`,
    steps: [
      {
        text: `**a)** A kezdőérték $b = 240$ (liter), a változás üteme pedig **negatív**, mert a víz fogy: $a = -15$ (liter/perc).
$$V(t) = -15t + 240 \\quad (0 \\le t \\le 16)$$`,
      },
      {
        text: `**b)** Helyettesítsük be $t = 6$-ot:
$$V(6) = -15 \\cdot 6 + 240 = -90 + 240 = \\mathbf{150\\text{ liter}}$$`,
      },
      {
        text: `**c)** Keressük azt a $t$ időpontot, amikor $V(t) = 60$:
$$-15t + 240 = 60 \\implies 15t = 180 \\implies t = \\mathbf{12\\text{ perc}}$$`,
      },
      {
        text: `**d)** Teljes kiürüléskor $V(t) = 0$:
$$-15t + 240 = 0 \\implies 15t = 240 \\implies t = \\mathbf{16\\text{ perc}}$$
*Ellenőrzés:* $16 \\cdot 15 = 240$ liter folyik ki. ✓`,
      },
    ],
    answer: `a) $V(t) = -15t + 240$; b) $150\\text{ liter}$; c) $12\\text{ perc}$; d) $16\\text{ perc}$.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'Negatív előjel elhagyása a tengelymetszetnél vagy a meredekségnél',
    wrong: `„Az $f(x) = 3 - 4x$ egyenes meredeksége $4$, és $f(x) = 2x - 8$ esetén a terület negatív, vagy a pont $(0; 8)$.”`,
    why: `Az együtthatókhoz és a konstanshoz mindig hozzátartozik a közvetlenül előttük álló előjel! A $3 - 4x$ egyenletben az $x$ előtt $-4$ áll, a $2x - 8$-ban pedig $b = -8$.`,
    right: `Az $f(x) = 3 - 4x$ meredeksége $a = -4$, tengelymetszete $(0; 3)$. A $2x - 8$ tengelymetszetei $(0; -8)$ és $(4; 0)$, a háromszög oldalhosszai pedig $\\lvert -8 \\rvert = 8$ és $4$, területe $\\frac{8 \\cdot 4}{2} = 16$.`,
  },
  {
    type: 'mistake',
    title: 'A metszéspontnak csak az x koordinátáját írják fel',
    wrong: `„A $2x + 1 = -x + 7$ egyenletből $x = 2$, tehát a metszéspont $2$.”`,
    why: `A két egyenes metszéspontja egy **pont a síkban**, ezért **mindkét koordinátájára** $(x; y)$ szükség van!`,
    right: `Miután megkaptad $x = 2$-t, helyettesítsd vissza valamelyik képletbe ($y = 2 \\cdot 2 + 1 = 5$), és írd le rendezett párként: **$(2; 5)$**!`,
  },
  {
    type: 'mistake',
    title: 'Fordított hányados vagy felcserélt sorrend a meredekség képletében',
    wrong: `„Az $A(1; 3)$ és $B(5; 5)$ pontokon átmenő egyenes meredeksége $a = \\frac{5 - 1}{5 - 3} = 2$.”`,
    why: `A meredekség **nem** $\\frac{\\Delta x}{\\Delta y}$, hanem **$\\frac{\\Delta y}{\\Delta x}$** — mindig az $y$-ok különbsége kerül a számlálóba, és az $x$-ek különbsége a nevezőbe, **azonos pontsorrendben**!`,
    right: `Helyesen: $a = \\frac{y_B - y_A}{x_B - x_A} = \\frac{5 - 3}{5 - 1} = \\frac{2}{4} = \\mathbf{\\frac{1}{2}}$.`,
  },
  {
    type: 'mistake',
    title: 'Párhuzamos egyenesnél a tengelymetszetet másolják a meredekség helyett',
    wrong: `„Az $y = 3x - 2$ egyenessel párhuzamos és a $(0; 5)$ ponton átmenő egyenes: $y = 5x - 2$.”`,
    why: `Párhuzamosságnál a **meredekség ($a$) egyezik meg**, nem a $b$! A $(0; 5)$ pont pedig az új $y$-tengelymetszetet ($b = 5$) adja meg.`,
    right: `A meredekség marad $a = 3$, az új tengelymetszet $b = 5$, tehát a helyes egyenlet: **$y = 3x + 5$**.`,
  },
  {
    type: 'tip',
    title: 'Azonnali pontpróba az ellenőrzéshez',
    body: `Ha felírtad egy egyenes egyenletét vagy kiszámoltad két egyenes metszéspontját, mindig végezz **10 másodperces ellenőrzést**:
- Két pontból felírt egyenesnél helyettesítsd be **mindkét** adott pontot!
- Metszéspontnál helyettesítsd be a kapott $x$-et **mindkét** egyenletbe — ha ugyanazt az $y$-t kapod, a megoldásod garantáltan jó!`,
  },

  // ── Így jöhet a felvételin (exam-task) ─────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'OH 8. osztályos 5. feladat minta — Lineáris függvény tulajdonságai és metszéspont',
    points: 5,
    problem: `Az $f$ függvény hozzárendelési szabálya: $f(x) = -\\frac{1}{2}x + 3$.
a) Mennyi $f(-4)$ értéke?
b) Add meg annak a pontnak a koordinátáit, ahol az $f$ grafikonja metszi az $x$-tengelyt!
c) Döntsd el számolással, hogy a $P(8; -1)$ pont rajta van-e az $f$ grafikonján!
d) Hány területegység az $f$ grafikonja és a két koordinátatengely által közrezárt háromszög területe?
e) A $g$ függvény szabálya $g(x) = x - 3$. Add meg az $f$ és a $g$ grafikonjának metszéspontját!`,
    figure: (
      <PointOnLineFigure
        title="Az f(x) = −0,5x + 3 egyenes vázlata"
        a={-0.5}
        b={3}
        bounds={{ xMin: -2, xMax: 7, yMin: -2, yMax: 5 }}
        candidatePoints={[
          { x: 0, y: 3, label: '(0; 3)', color: '#059669', dx: 8, dy: -6 },
        ]}
        footer="Használd a szabályokat vagy készíts vázlatot a válaszaid ellenőrzéséhez!"
        hideAnswer
      />
    ),
    steps: [
      {
        text: `**a)** $f(-4) = -\\frac{1}{2} \\cdot (-4) + 3 = 2 + 3 = \\mathbf{5}$.`,
      },
      {
        text: `**b)** Az $x$-tengelyen $f(x) = 0$:
$$-\\frac{1}{2}x + 3 = 0 \\implies \\frac{1}{2}x = 3 \\implies x = 6$$
A metszéspont koordinátái: **$(6; 0)$**.`,
      },
      {
        text: `**c)** Helyettesítsük be $x = 8$-at:
$$f(8) = -\\frac{1}{2} \\cdot 8 + 3 = -4 + 3 = -1$$
Mivel $f(8) = -1$ megegyezik $P$ második koordinátájával, **igen, rajta van**.`,
      },
      {
        text: `**d)** Az $y$-tengelymetszet $(0; 3)$, az $x$-tengelymetszet $(6; 0)$. A két befogó $3$ és $6$ egység:
$$T = \\frac{6 \\cdot 3}{2} = \\mathbf{9\\text{ területegység}}$$`,
      },
      {
        text: `**e)** Tegyük egyenlővé a két szabályt:
$$-\\frac{1}{2}x + 3 = x - 3 \\implies 6 = \\frac{3}{2}x \\implies x = 4$$
Ekkor $g(4) = 4 - 3 = 1$ (és $f(4) = -2 + 3 = 1$). A metszéspont: **$(4; 1)$**.`,
      },
    ],
    answer: `a) $5$; b) $(6; 0)$; c) igen; d) $9$ területegység; e) $(4; 1)$.`,
    scoring: [
      `a) 1 pont a helyes helyettesítésért ($5$).`,
      `b) 1 pont az $x$-tengelymetszetért ($(6; 0)$).`,
      `c) 1 pont a helyes döntésért és számolásért (igen, $f(8) = -1$).`,
      `d) 1 pont a háromszög területéért ($9$).`,
      `e) 1 pont a metszéspont mindkét koordinátájáért ($(4; 1)$).`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Összetett felvételi feladat — Egyenes egyenlete grafikonról, párhuzamosság és terület',
    points: 6,
    problem: `Az $f$ lineáris függvény grafikonja áthalad a $(0; -4)$ és a $(2; 2)$ pontokon.
a) Írd fel az $f(x) = ax + b$ függvény hozzárendelési szabályát!
b) Írd fel annak a $g$ függvénynek a szabályát, amely párhuzamos $f$-fel, és az $y$-tengelyt a $(0; 5)$ pontban metszi!
c) Hány területegység az $f$ egyenes és a két koordinátatengely által közrezárt háromszög területe?`,
    steps: [
      {
        text: `**a)** Mivel az egyenes áthalad a $(0; -4)$ ponton, $b = -4$.
A meredekség a $(0; -4)$ és a $(2; 2)$ pontokból:
$$a = \\frac{2 - (-4)}{2 - 0} = \\frac{6}{2} = 3$$
Tehát **$f(x) = 3x - 4$**.`,
      },
      {
        text: `**b)** Mivel $g$ párhuzamos $f$-fel, meredeksége szintén $a = 3$. A $(0; 5)$ pont miatt $b = 5$, tehát:
$$g(x) = 3x + 5$$`,
      },
      {
        text: `**c)** Az $f(x) = 3x - 4$ egyenes $y$-tengelymetszete $(0; -4)$, így az egyik befogó hossza $4$ egység.
Az $x$-tengelymetszet (zérushely):
$$3x - 4 = 0 \\implies x = \\frac{4}{3}$$
A háromszög területe:
$$T = \\frac{\\frac{4}{3} \\cdot 4}{2} = \\frac{8}{3} = \\mathbf{2\\frac{2}{3}\\text{ területegység}}$$`,
      },
    ],
    answer: `a) $f(x) = 3x - 4$; b) $g(x) = 3x + 5$; c) $\\frac{8}{3} = 2\\frac{2}{3}$ területegység.`,
    scoring: [
      `a) 2 pont: 1 pont a $b = -4$ megállapításáért, 1 pont a meredekség ($a = 3$) és az $f(x) = 3x - 4$ szabályért.`,
      `b) 2 pont: 1 pont az azonos meredekség ($3$) felismeréséért, 1 pont a helyes $g(x) = 3x + 5$ szabályért.`,
      `c) 2 pont: 1 pont a zérushely ($x = \\frac{4}{3}$) kiszámításáért, 1 pont a helyes területért ($\\frac{8}{3}$).`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: 'Ha szeretnéd átismételni a meredekség, a függőleges eltolás, a zérushely, a párhuzamosság, a területszámítás vagy a hétköznapi modellek szabályait, térj vissza a Tananyag fülre.',
  },
];
