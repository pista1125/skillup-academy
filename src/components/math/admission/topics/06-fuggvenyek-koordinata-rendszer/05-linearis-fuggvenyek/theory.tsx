import type { LessonBlock } from '../../../types';
import {
  InterceptTriangleFigure,
  LinearGraphFigure,
  PointOnLineFigure,
  SlopeComparisonFigure,
} from './figures';

/**
 * 6.5 Lineáris függvények – ELMÉLET (Tananyag fül, csak 8. osztályosoknak: '9-osztaly').
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const linearisTheory: LessonBlock[] = [
  {
    type: 'text',
    body: `A 8. osztályos központi felvételin az **5. feladat** rendszeresen a koordináta-rendszert és a **lineáris függvényeket** kéri számon: egy megadott $f(x) = ax + b$ szabály alapján kell függvényértéket számolni, tengelymetszeteket és zérushelyet meghatározni, eldönteni, hogy egy pont rajta van-e az egyenesen, kiszámítani a tengelyekkel bezárt háromszög területét, vagy két egyenes metszéspontját megkeresni. Ebben a leckében a **6.2-es** és **6.4-es** leckében tanult koordinátás és grafikonos alapokra építve mindent megtanulsz az egyenesek világáról.`,
  },

  // ── 1. A lineáris függvény képlete: f(x) = ax + b ───────────
  { type: 'section', title: 'A lineáris függvény képlete: f(x) = ax + b' },
  {
    type: 'definition',
    term: 'Lineáris függvény',
    body: `Minden olyan függvényt, amelynek hozzárendelési szabálya felírható
$$f(x) = a \\cdot x + b \\quad (\\text{vagy röviden } y = ax + b)$$
alakban (ahol $a$ és $b$ adott valós számok), **lineáris függvénynek** nevezünk.
- A grafikonja a derékszögű koordináta-rendszerben mindig egy **egyenes** (innen a *lineáris* név).
- Különleges esetei:
  - Ha **$b = 0$**, akkor $f(x) = ax$: az egyenes átmegy az **origón**, vagyis $(0; 0)$-n — ez a **6. osztályban és az 5.1-es leckében** tanult **egyenes arányosság**!
  - Ha **$a = 0$**, akkor $f(x) = b$: minden $x$-hez ugyanazt a $b$ értéket rendeli, grafikonja az **$x$-tengellyel párhuzamos (vízszintes) egyenes**.`,
  },
  {
    type: 'text',
    body: `Az alábbi táblázat összefoglalja a legfontosabb lineáris függvénytípusokat és jellemzőiket:

| Szabály | $a$ és $b$ értéke | A grafikon iránya és helyzete | Példa |
|---|---|---|---|
| $f(x) = ax + b$ | $a > 0$, $b \\neq 0$ | Balról jobbra **emelkedő** egyenes, $(0; b)$-ben metszi az $y$-tengelyt | $f(x) = 2x - 1$ |
| $f(x) = ax + b$ | $a < 0$, $b \\neq 0$ | Balról jobbra **süllyedő** egyenes, $(0; b)$-ben metszi az $y$-tengelyt | $f(x) = -\\frac{1}{2}x + 3$ |
| $f(x) = ax$ | $a \\neq 0$, $b = 0$ | **Origón átmenő** egyenes (egyenes arányosság) | $f(x) = 3x$ |
| $f(x) = b$ | $a = 0$ | **Vízszintes** egyenes az $y = b$ magasságban | $f(x) = 4$ |`,
  },

  // ── 2. A meredekség (a) és az y-tengelymetszet (b) jelentése ─
  { type: 'section', title: 'A meredekség (a) és az y-tengelymetszet (b) jelentése' },
  {
    type: 'definition',
    term: 'Meredekség és y-tengelymetszet',
    body: `Az $f(x) = ax + b$ egyenes két száma pontosan meghatározza az egyenes helyzetét:
1. **$b$ az $y$-tengelymetszet:** megmutatja, hogy az egyenes **hol metszi az $y$-tengelyt**.
   - Az $y$-tengelyen minden pont első koordinátája $x = 0$, és $f(0) = a \\cdot 0 + b = b$.
   - Tehát az $y$-tengellyel alkotott metszéspont mindig a **$(0; b)$** pont!
2. **$a$ a meredekség** (gyakran $m$-mel is jelölik): megmutatja, hogy ha az $x$ értéke **$1$ egységgel nő**, akkor az $y$ értéke **mennyivel változik**:
   - ha $a > 0$, az egyenes **szigorúan növekvő** (1-et jobbra, $a$-t **fel**);
   - ha $a < 0$, az egyenes **szigorúan csökkenő** (1-et jobbra, $\\lvert a \\rvert$-t **le**);
   - minél nagyobb $\\lvert a \\rvert$, annál **meredekebb** az egyenes.`,
  },
  {
    type: 'figure',
    figure: <SlopeComparisonFigure />,
    caption: 'Balra: pozitív (a > 0), negatív (a < 0) és nulla (a = 0) meredekségű egyenesek. Jobbra: két párhuzamos egyenes meredeksége azonos (a₁ = a₂ = 1), csak a tengelymetszetük (b) különbözik.',
  },
  {
    type: 'rule',
    title: 'Meredekség leolvasása két rácspontból (lépcsőháromszög)',
    body: `Ha a grafikonon két könnyen leolvasható rácspontot látsz — legyen $P_1(x_1; y_1)$ és $P_2(x_2; y_2)$ —, akkor a meredekség a két koordináta-változás hányadosa:
$$a = \\frac{y_2 - y_1}{x_2 - x_1} = \\frac{\\text{függőleges elmozdulás}}{\\text{vízszintes elmozdulás}}$$
Például ha az egyenes a $(0; 1)$ pontból $2$ egységet jobbra és $3$ egységet felfelé lépve a $(2; 4)$ pontba jut, akkor a meredeksége $a = \\frac{3}{2} = 1{,}5$.`,
  },
  {
    type: 'mistake',
    title: 'Az a és a b felcserélése a képletben',
    wrong: `„Az $f(x) = 5 - 2x$ egyenes meredeksége $5$, és az $y$-tengelyt a $(0; -2)$ pontban metszi.”`,
    why: `A meredekség **mindig az $x$ szorzószáma (együtthatója)**, a tengelymetszet pedig a **szabadon álló konstans tag** — akkor is, ha a képletben fordított sorrendben írták fel őket!`,
    right: `Rendezd gondolatban $ax + b$ sorrendbe: $f(x) = -2x + 5$, így a meredekség $a = -2$, az $y$-tengelymetszet pedig $b = 5$, vagyis a $(0; 5)$ pont.`,
  },

  // ── 3. Zérushely és a grafikon ábrázolása ─────────────────
  { type: 'section', title: 'Zérushely és a grafikon ábrázolása' },
  {
    type: 'definition',
    term: 'Zérushely (x-tengelymetszet)',
    body: `Egy függvény **zérushelye** az a bemeneti $x$ érték, amelyre a függvény értéke **nulla**, azaz **$f(x) = 0$**.
- Számítása $a \\neq 0$ esetén:
  $$ax + b = 0 \\implies ax = -b \\implies x = -\\frac{b}{a}$$
- Grafikusan a zérushely megmutatja, hogy az egyenes **hol metszi az $x$-tengelyt**: a metszéspont koordinátája **$(x_0; 0)$**!
- *(Figyelj a különbségre: a **zérushely** egyetlen szám, pl. $x = 3$; az **$x$-tengelymetszet pontja** pedig koordinátapár: $(3; 0)$!)*`,
  },
  {
    type: 'rule',
    title: 'A grafikon megrajzolásának két leggyorsabb módja',
    body: `Mivel két különböző pont egyértelműen meghatároz egy egyenest, a lineáris függvény grafikonjához **elég 2 biztos pont** (plusz egy 3. pont ellenőrzésnek):
1. **Lépcsőzés az $y$-tengelymetszetből (leggyorsabb egész vagy tört meredekségnél):**
   - Jelöld be a $(0; b)$ pontot az $y$-tengelyen!
   - Ha a meredekség tört, pl. $a = \\frac{p}{q}$, akkor a $(0; b)$ pontból lépj **$q$ egységet jobbra** és **$p$ egységet fel** (ha $p < 0$, akkor $\\lvert p \\rvert$ egységet **le**).
   - Kösd össze a kapott pontokat vonalzóval, és húzd túl rajtuk az egyenest!
2. **Értéktáblázat / két tengelymetszet módszere:**
   - Számold ki $f(0)$-t (ez a $(0; b)$ pont), majd válassz még egy vagy két szép egész értéket adó $x$-et (törtes meredekségnél a nevező többszörösét!).`,
  },
  {
    type: 'figure',
    figure: (
      <LinearGraphFigure
        title="Az f(x) = 2x − 2 egyenes ábrázolása lépcsővel és zérushellyel"
        lines={[{ a: 2, b: -2, label: 'f(x) = 2x − 2', color: '#4f46e5', labelX: 2.3, labelDy: -14 }]}
        slopeStep={{ fromX: 0, dx: 1, a: 2, b: -2, dxLabel: '+1', dyLabel: '+2', color: '#059669' }}
        points={[
          { x: 0, y: -2, label: '(0; −2)', color: '#059669', dx: -48, dy: 4 },
          { x: 1, y: 0, label: 'zérushely: (1; 0)', color: '#d97706', dx: 10, dy: 14 },
          { x: 2, y: 2, label: '(2; 2)', color: '#7c3aed', dx: 8, dy: -6 },
        ]}
        bounds={{ xMin: -2, xMax: 4, yMin: -4, yMax: 5 }}
        footer="Indulás: (0; −2)  →  +1 jobbra, +2 fel  →  (1; 0) zérushely!"
      />
    ),
    caption: 'Az f(x) = 2x − 2 függvény y-tengelymetszete (0; −2), meredeksége a = 2 (+1 jobbra, +2 fel), zérushelye pedig x = 1, vagyis az x-tengelyt az (1; 0) pontban metszi.',
  },
  {
    type: 'mistake',
    title: 'Az x- és az y-tengelymetszet összekeverése',
    wrong: `„Az $f(x) = 2x - 6$ egyenes $y$-tengelymetszete $(3; 0)$, az $x$-tengelymetszete pedig $(0; -6)$.”`,
    why: `Az $y$-tengely minden pontjának **$x$-koordinátája $0$** (tehát $(0; y)$ alakú), az $x$-tengely minden pontjának pedig **$y$-koordinátája $0$** (tehát $(x; 0)$ alakú)!`,
    right: `$x = 0$ helyettesítéssel az $y$-tengelymetszet $(0; -6)$; az $f(x) = 0$ egyenletből pedig $2x - 6 = 0 \\implies x = 3$, tehát az $x$-tengelymetszet $(3; 0)$.`,
  },

  // ── 4. Pont illeszkedése az egyenesre és párhuzamos egyenesek ──
  { type: 'section', title: 'Pont illeszkedése az egyenesre és párhuzamos egyenesek' },
  {
    type: 'rule',
    title: 'Rajta van-e egy pont az egyenesen?',
    body: `Annak eldöntéséhez, hogy a $P(x_0; y_0)$ pont rajta van-e az $f(x) = ax + b$ egyenesen, **nincs szükséged ábrázolásra** (főleg nagy számoknál!):
1. Helyettesítsd be a pont első koordinátáját ($x_0$) az $f(x)$ szabályba: számold ki $f(x_0) = a \\cdot x_0 + b$ értékét!
2. Hasonlítsd össze a kapott számot a pont második koordinátájával ($y_0$):
   - ha **$f(x_0) = y_0$**, akkor a pont **rajta van** (illeszkedik) az egyenesen;
   - ha **$f(x_0) \\neq y_0$**, akkor a pont **nincs rajta** az egyenesen.`,
  },
  {
    type: 'figure',
    figure: <PointOnLineFigure />,
    caption: 'Az f(x) = 2x − 1 egyenesnél f(2) = 3 (A rajta van), f(−1) = −3 (C rajta van), viszont f(1) = 1 ≠ 4, így B(1; 4) kívül esik az egyenesen.',
  },
  {
    type: 'rule',
    title: 'Párhuzamos egyenesek feltétele',
    body: `Két lineáris függvény ($f(x) = a_1 x + b_1$ és $g(x) = a_2 x + b_2$) grafikonja pontosan akkor **párhuzamos** (és nem esik egybe), ha:
$$a_1 = a_2 \\quad \\text{és} \\quad b_1 \\neq b_2$$
Vagyis **ugyanaz a meredekségük**, de más magasságban metszik az $y$-tengelyt!
- *Tipikus felvételi feladat:* „Adj meg olyan egyenest, amely párhuzamos $y = 3x - 2$-vel, és átmegy a $P(2; 11)$ ponton!”
  - Mivel párhuzamosak, az új meredekség is $a = 3$, tehát $g(x) = 3x + b$.
  - Helyettesítsük be $P(2; 11)$-et: $3 \\cdot 2 + b = 11 \\implies b = 5$, így **$g(x) = 3x + 5$**.`,
  },

  // ── 5. Két egyenes metszéspontja és a tengelyekkel bezárt háromszög ──
  { type: 'section', title: 'Két egyenes metszéspontja és a tengelyekkel bezárt háromszög' },
  {
    type: 'rule',
    title: 'Két egyenes metszéspontjának meghatározása',
    body: `Ha $a_1 \\neq a_2$, akkor az $f(x) = a_1 x + b_1$ és $g(x) = a_2 x + b_2$ egyenesek **egyetlen közös pontban metszik egymást**. A metszéspontban mindkét függvény értéke azonos:
1. **Tedd egyenlővé** a két szabályt: $a_1 x + b_1 = a_2 x + b_2$, és oldd meg az egyenletet $x$-re!
2. **Helyettesítsd vissza** a kapott $x$ értéket az egyik (majd ellenőrzésképpen a másik) szabályba, hogy megkapd az $y$ koordinátát!
3. A metszéspont: $M(x; y)$.`,
  },
  {
    type: 'rule',
    title: 'A tengelyekkel bezárt háromszög területe (OH 5. feladat klasszikus)',
    body: `Ha egy egyenes mindkét koordinátatengelyt metszi ($a \\neq 0$ és $b \\neq 0$), akkor az egyenes és a két tengely egy **derékszögű háromszöget** zár közre, amelynek a derékszögű csúcsa az origó $O(0; 0)$!
- Az egyik befogó hossza az $y$-tengelyen van: hossza **$\\lvert b \\rvert$**.
- A másik befogó hossza az $x$-tengelyen van: hossza **$\\lvert x_0 \\rvert$** (a zérushely abszolút értéke!).
- A háromszög területe ezért mindig:
$$T = \\frac{\\lvert x_0 \\rvert \\cdot \\lvert b \\rvert}{2}$$`,
  },
  {
    type: 'figure',
    figure: <InterceptTriangleFigure />,
    caption: 'Az f(x) = −0,5x + 3 egyenes az y-tengelyt a (0; 3), az x-tengelyt a (6; 0) pontban metszi. A két befogó hossza 3 és 6 egység, így a háromszög területe (6 · 3) / 2 = 9 területegység.',
  },
  {
    type: 'tip',
    title: 'Vigyázz a negatív metszéspontokkal a területszámításnál!',
    body: `Ha például az $y$-tengelymetszet $(0; -4)$ vagy a zérushely $(-6; 0)$, a **háromszög oldalhosszai akkor is pozitívak** ($4$ és $6$ egység)! Soha ne adj meg negatív területet: mindig vedd a két tengelymetszet **abszolút értékét**, mielőtt összeszorzod és elosztod $2$-vel.`,
  },

  // ── Összefoglalás ──────────────────────────────────────────
  {
    type: 'summary',
    items: [
      `**Alapegyenlet ($f(x) = ax + b$):** $a$ a **meredekség** ($1$-et jobbra, $a$-t fel/le), $b$ az **$y$-tengelymetszet**, az $y$-tengellyel alkotott metszéspont a **$(0; b)$**.`,
      `**Zérushely ($x$-tengelymetszet):** az $ax + b = 0$ egyenlet megoldása ($x_0 = -\\frac{b}{a}$), a pont koordinátája **$(x_0; 0)$**.`,
      `**Pont illeszkedése:** a $P(x_0; y_0)$ pont akkor van az egyenesen, ha behelyettesítve **$f(x_0) = y_0$**.`,
      `**Párhuzamos egyenesek:** akkor párhuzamosak, ha meredekségük egyenlő (**$a_1 = a_2$**) és $b_1 \\neq b_2$.`,
      `**Metszéspont és tengely-háromszög:** a metszéspont az $a_1 x + b_1 = a_2 x + b_2$ egyenletből adódik; a két tengellyel közrezárt derékszögű háromszög területe **$T = \\frac{\\lvert x_0 \\rvert \\cdot \\lvert b \\rvert}{2}$**.`,
    ],
  },

  // ── Villámellenőrzés ───────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Mi a meredeksége és az $y$-tengelymetszete az $f(x) = -3x + 7$ lineáris függvénynek?`,
        options: [
          'Meredeksége $7$, $y$-tengelymetszete $(0; -3)$',
          'Meredeksége $-3$, $y$-tengelymetszete $(0; 7)$',
          'Meredeksége $3$, $y$-tengelymetszete $(7; 0)$',
        ],
        correct: 1,
        feedback: `Az $f(x) = ax + b$ alakban $a = -3$ a meredekség és $b = 7$, tehát az $y$-tengelymetszet $(0; 7)$.`,
      },
      {
        question: `Hol van az $f(x) = 4x - 12$ függvény zérushelye?`,
        options: ['$x = 3$', '$x = -3$', '$x = -12$'],
        correct: 0,
        feedback: `Zérushelyen $f(x) = 0 \\implies 4x - 12 = 0 \\implies 4x = 12 \\implies x = \\mathbf{3}$.`,
      },
      {
        question: `Rajta van-e a $P(3; 5)$ pont az $f(x) = 2x - 1$ függvény grafikonján?`,
        options: ['Nem, mert $f(3) = 7$', 'Igen, mert $f(3) = 5$', 'Nem lehet eldönteni ábra nélkül'],
        correct: 1,
        feedback: `Behelyettesítve $x = 3$-at: $f(3) = 2 \\cdot 3 - 1 = 6 - 1 = 5$, ami megegyezik $y = 5$-tel, tehát **igen**!`,
      },
      {
        question: `Melyik egyenes párhuzamos az $y = -2x + 5$ egyenessel?`,
        options: ['$y = 2x + 5$', '$y = 5x - 2$', '$y = -2x - 1$'],
        correct: 2,
        feedback: `Párhuzamos egyenesek meredeksége egyenlő ($a = -2$), csak a $b$ eltérő: **$y = -2x - 1$**.`,
      },
      {
        question: `Hány területegység az $f(x) = 2x - 6$ egyenes és a két koordinátatengely által közrezárt háromszög területe?`,
        options: ['$9$', '$18$', '$6$'],
        correct: 0,
        feedback: `Az $y$-tengelymetszet $(0; -6)$ (befogó: $6$), az $x$-tengelymetszet $(3; 0)$ (befogó: $3$). Terület: $\\frac{6 \\cdot 3}{2} = \\mathbf{9}$ területegység.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Kidolgozott felvételi mintapéldák: egyenlet felírása grafikonról és két pontból, zérushely, pont illeszkedése, metszéspont és a tengelyekkel bezárt háromszög területe pontozott 8. osztályos feladatokkal.`,
  },
];
