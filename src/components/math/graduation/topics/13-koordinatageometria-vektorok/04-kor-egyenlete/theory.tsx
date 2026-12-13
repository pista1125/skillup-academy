import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  ChordDistanceFigure,
  CircleEquationFigure,
  CircleLinePositionsFigure,
  DiameterCircleFigure,
  ExternalTangentsFigure,
  PointRelativeToCircleFigure,
  TangentNormalFigure,
  TwoCirclesPositionsFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 13.4 A kör egyenlete, kör és egyenes – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const korEgyenleteTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `A **kör egyenlete** a koordinátageometria egyik legkiszámíthatóbb, rendszeresen visszatérő érettségi témája középszinten. Az I. részben szinte minden évben megjelenik **középpont és sugár leolvasása** (középponti vagy általános alakból, teljes négyzetté alakítással), **kör egyenletének felírása** megadott adatokból (középpont + sugár, átmérő két végpontja, tengelyt érintő kör), illetve annak eldöntése, hogy egy adott pont a körön, azon belül vagy kívül helyezkedik-e el. A II. részben a legtipikusabb feladat **kör és egyenes metszéspontjainak** kiszámítása behelyettesítéssel, valamint az így kapott húr hosszának és a hozzá kapcsolódó háromszög területének meghatározása.`,
    typicalTasks: [
      'Írd fel annak a körnek az egyenletét, amelynek középpontja $O(3; -2)$ és sugara $r = 5$!',
      'Határozd meg az $x^2 + y^2 - 6x + 4y - 12 = 0$ egyenletű kör középpontját és sugarát!',
      'Írd fel az $A(-1; 4)$ és $B(5; -2)$ pontok által meghatározott átmérőjű kör egyenletét!',
      'Számítsd ki az $(x - 2)^2 + (y + 1)^2 = 25$ kör és az $y = x + 2$ egyenes metszéspontjainak koordinátáit!',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a középszintű alapokra építve két kulcsfontosságú témakör jelenik meg: a **kör érintőjének egyenlete** (adott körvonalbeli pontban, adott irányban vagy külső pontból húzva), valamint **két kör kölcsönös helyzete és metszéspontjai** (centrális távolság, külső és belső érintkezés, közös húr egyenlete). Gyakoriak a paraméteres feladatok (pl. milyen $m$ vagy $c$ értékre érinti az egyenes a kört, milyen $r$ sugár esetén érintkezik a két kör), illetve az összetett háromszög–kör feladatok (köré írható kör egyenlete oldalfelező merőlegesekkel, érintőnégyszög, látószög).`,
    typicalTasks: [
      'Írd fel az $(x - 1)^2 + (y + 3)^2 = 25$ körhöz a $P_0(4; 1)$ pontjában húzott érintő egyenletét!',
      'Határozd meg az $x^2 + y^2 = 20$ körhöz a $Q(10; 0)$ külső pontból húzott érintők egyenleteit és az érintőszakaszok hosszát!',
      'Döntsd el a $k_1: (x - 1)^2 + (y - 2)^2 = 9$ és $k_2: (x - 6)^2 + (y - 2)^2 = 4$ körök kölcsönös helyzetét, és keresd meg közös pontjaikat!',
      'Milyen $b$ valós értékekre érinti az $y = 2x + b$ egyenes az $x^2 + y^2 = 5$ kört?',
    ],
  },
  {
    type: 'text',
    body: `A síkban a kör azon pontok halmaza, amelyek egy rögzített ponttól (a **középponttól**) adott távolságra (a **sugárra**) vannak. Ha ezt a távolságfeltételt koordinátákkal írjuk fel, közvetlenül megkapjuk a kör algebrai egyenletét — innentől minden geometriai kérdés (metszéspont, érintés, húrhossz) algebrai egyenletekre és egyenletrendszerekre vezethető vissza.`,
  },

  // ── 1. A kör középponti egyenlete ────────────────────────────
  { type: 'section', title: 'A kör középponti egyenlete' },
  {
    type: 'definition',
    term: 'A kör középponti egyenlete',
    body: `Az $O(u; v)$ középpontú, $r > 0$ sugarú kör pontosan azon $P(x; y)$ pontok halmaza a koordinátasíkban, amelyekre $OP = r$. A két pont távolságképletét négyzetre emelve kapjuk a **kör középponti (kanonikus) egyenletét**:
$$
(x - u)^2 + (y - v)^2 = r^2.
$$
Speciálisan, ha a kör középpontja az **origó**, vagyis $O(0; 0)$, az egyenlet:
$$
x^2 + y^2 = r^2.
$$`,
  },
  {
    type: 'rule',
    title: 'Középpont és sugár leolvasása a középponti egyenletből',
    body: `Az $(x - u)^2 + (y - v)^2 = r^2$ alakból a kör adatai közvetlenül leolvashatók — két dologra kell különösen figyelni:
1. **Előjelcsere a zárójelekben:** a zárójelben lévő szám **ellentettje** adja a középpont koordinátáját!
   - $(x - 4)^2 \\implies u = 4$
   - $(y + 3)^2 = (y - (-3))^2 \\implies v = -3$
2. **Gyökvonás a jobb oldalon:** a jobb oldalon a sugár **négyzete** ($r^2$) áll, ezért $r = \\sqrt{\\text{jobb oldal}}$!
   - $(x - 4)^2 + (y + 3)^2 = 16 \\implies O(4; -3)$ és $r = \\sqrt{16} = 4$.
   - $(x + 1)^2 + y^2 = 7 \\implies O(-1; 0)$ és $r = \\sqrt{7}$.`,
  },
  {
    type: 'figure',
    figure: <CircleEquationFigure />,
    caption: 'A P(x; y) pont pontosan akkor van az O(u; v) középpontú, r sugarú körön, ha a két koordináta-különbségből alkotott derékszögű háromszög átfogója r.',
  },
  {
    type: 'tip',
    title: 'Gyors előjelellenőrzés: mikor lesz nulla a zárójel?',
    body: `Ha bizonytalan vagy abban, hogy $u$ pozitív vagy negatív, tedd fel a kérdést: **melyik $x$ értékre válik nullává az $(x - u)$ kifejezés?** Az $(x + 5)^2$ zárójel $x = -5$-re lesz nulla, tehát $u = -5$. Ez a trükk 100%-osan kivédi az előjelcserés hibát!`,
  },

  // ── 2. Pont helyzete a körhöz képest és a körlap ─────────────
  { type: 'section', title: 'Pont helyzete a körhöz képest és a körlap' },
  {
    type: 'rule',
    title: 'Belső pont, körvonalon lévő pont és külső pont',
    body: `Egy $P(x_P; y_P)$ pont helyzetét az $O(u; v)$ középpontú, $r$ sugarú körhöz képest úgy döntjük el, hogy a pont koordinátáit **behelyettesítjük** a kör egyenletének bal oldalába, és az így kapott $d^2 = (x_P - u)^2 + (y_P - v)^2$ értéket összehasonlítjuk $r^2$-tel:

| Feltétel ($d$ és $r$) | Koordinátás egyenlőtlenség / egyenlet | Pont helyzete |
| --- | --- | --- |
| $d < r$ | $(x_P - u)^2 + (y_P - v)^2 < r^2$ | **Belső pont** (a kör belsejében) |
| $d = r$ | $(x_P - u)^2 + (y_P - v)^2 = r^2$ | **A körvonalon** van |
| $d > r$ | $(x_P - u)^2 + (y_P - v)^2 > r^2$ | **Külső pont** (a körön kívül) |

**Körlap (zárt körlemez):** a körvonal és a belseje együtt az
$$
(x - u)^2 + (y - v)^2 \\le r^2
$$
egyenlőtlenséggel írható le. A **nyílt körlap** (körvonal nélkül) szigorú $<$ relációt használ.`,
  },
  {
    type: 'figure',
    figure: <PointRelativeToCircleFigure />,
    caption: 'A középponttól mért d távolság és a sugár (r) viszonya egyértelműen meghatározza, hogy a pont a kör belsejében, a körvonalon vagy a körön kívül van.',
  },
  {
    type: 'tip',
    title: 'Nem kell gyököt vonni a döntéshez!',
    body: `Mivel $d \\ge 0$ és $r > 0$, a $d < r$, $d = r$, $d > r$ viszony teljesen ekvivalens a $d^2 < r^2$, $d^2 = r^2$, $d^2 > r^2$ összehasonlítással. Elég kiszámolni $(x_P - u)^2 + (y_P - v)^2$ értékét és összevetni $r^2$-tel — megspórolod a gyökvonást!`,
  },

  // ── 3. A kör általános egyenlete és teljes négyzetté alakítás ─
  { type: 'section', title: 'A kör általános egyenlete és teljes négyzetté alakítás' },
  {
    type: 'rule',
    title: 'Általános alakból középponti alak teljes négyzetté alakítással',
    body: `Ha az $(x - u)^2 + (y - v)^2 = r^2$ egyenletben felbontjuk a zárójeleket, a **kör általános egyenletét** kapjuk:
$$
x^2 + y^2 + Ax + By + C = 0,
$$
ahol $x^2$ és $y^2$ együtthatója **egyenlő** (általában $1$; ha mindkettő előtt azonos $a \\ne 0$ szám áll, először osszuk el az egész egyenletet $a$-val!), és **nincs $xy$-os tag**.

**Teljes négyzetté alakítás lépései:**
1. Csoportosítsd az $x$-es és $y$-os tagokat, a konstans $C$-t vidd át a jobb oldalra:
   $$(x^2 + Ax) + (y^2 + By) = -C.$$
2. Felezd el $A$-t és $B$-t, és add hozzá mindkét fél négyzetét **mindkét oldalhoz**:
   $$\\left(x + \\frac{A}{2}\\right)^2 + \\left(y + \\frac{B}{2}\\right)^2 = \\left(\\frac{A}{2}\\right)^2 + \\left(\\frac{B}{2}\\right)^2 - C.$$
3. Olvasd le a középpontot: $u = -\\frac{A}{2}$, $v = -\\frac{B}{2}$, és vizsgáld a jobb oldal $R = u^2 + v^2 - C$ előjelét!`,
  },
  {
    type: 'rule',
    title: 'Mikor jelent valódi kört az általános egyenlet?',
    body: `A teljes négyzetté alakítás után a jobb oldalon kapott $R = \\left(\\frac{A}{2}\\right)^2 + \\left(\\frac{B}{2}\\right)^2 - C$ szám előjele három esetet különít el:
- **$R > 0$:** valódi **kör**, amelynek középpontja $O\\left(-\\frac{A}{2}; -\\frac{B}{2}\\right)$ és sugara $r = \\sqrt{R} > 0$.
- **$R = 0$:** **pontkör** (elfajult kör), egyetlen pont elégíti ki az egyenletet: maga az $O\\left(-\\frac{A}{2}; -\\frac{B}{2}\\right)$ pont.
- **$R < 0$:** **üres halmaz** (nincs valós megoldás), hiszen két valós szám négyzetének összege soha nem lehet negatív.`,
  },
  {
    type: 'tip',
    title: 'Ha 2x² + 2y² + ... alakú az egyenlet, először mindig ossz el!',
    body: `Ha az egyenletben például $2x^2 + 2y^2 - 8x + 12y - 6 = 0$ szerepel, **soha ne kezdd el rögtön** teljes négyzetté alakítani! Először oszd el mindkét oldalt $2$-vel ($x^2 + y^2 - 4x + 6y - 3 = 0$), és csak ezután alakíts teljes négyzetté. Ha pedig $x^2$ és $y^2$ együtthatója **különböző** (pl. $2x^2 + 3y^2 = 6$), az már nem kör, hanem ellipszis vagy hiperbola!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Mi az $(x + 4)^2 + (y - 1)^2 = 9$ egyenletű kör középpontja és sugara?`,
        options: [
          '$O(4; -1)$, $r = 9$',
          '$O(-4; 1)$, $r = 3$',
          '$O(-4; 1)$, $r = 9$',
          '$O(4; -1)$, $r = 3$',
        ],
        correct: 1,
        feedback: `A zárójelekben lévő számok ellentettje adja a középpontot: $u = -4$, $v = 1$. A jobb oldalon $r^2 = 9$ áll, így $r = \\sqrt{9} = 3$.`,
      },
      {
        question: `Hogyan helyezkedik el a $P(5; 2)$ pont az $(x - 2)^2 + (y + 2)^2 = 25$ körhöz képest?`,
        options: [
          'A kör belsejében van',
          'A körön kívül van',
          'A körvonalon van',
          'A kör középpontja',
        ],
        correct: 2,
        feedback: `Behelyettesítve: $(5 - 2)^2 + (2 + 2)^2 = 3^2 + 4^2 = 9 + 16 = 25 = r^2$, tehát $P$ pontosan a körvonalon van.`,
      },
      {
        question: `Milyen alakzatot határoz meg az $x^2 + y^2 - 4x + 2y + 8 = 0$ egyenlet a koordinátasíkban?`,
        options: [
          'Egy $\\sqrt{3}$ sugarú kört',
          'Egyetlen pontot (pontkört)',
          'Egy $3$ sugarú kört',
          'Üres halmazt (nincs pontja)',
        ],
        correct: 3,
        feedback: `Teljes négyzetté alakítva: $(x - 2)^2 + (y + 1)^2 = 4 + 1 - 8 = -3 < 0$. Mivel két négyzet összege nem lehet negatív, a megoldáshalmaz üres.`,
      },
    ],
  },

  // ── 4. Kör egyenletének felírása különböző adatokból ─────────
  { type: 'section', title: 'Kör egyenletének felírása különböző adatokból' },
  {
    type: 'rule',
    title: 'Gyakori érettségi adathalmazok kör egyenletéhez',
    body: `A kör egyenletéhez mindig két adat kell: a **középpont** $O(u; v)$ és a **sugár négyzete** $r^2$. A leggyakoribb esetek:
1. **Adott középpont $O(u; v)$ és a kör egy $P(x_1; y_1)$ pontja:**
   a sugár négyzete egyszerűen $r^2 = OP^2 = (x_1 - u)^2 + (y_1 - v)^2$.
2. **Adott egy $AB$ átmérő két végpontja $A(x_1; y_1)$ és $B(x_2; y_2)$:**
   - a középpont az $AB$ szakasz **felezőpontja**: $O\\left(\\frac{x_1 + x_2}{2}; \\frac{y_1 + y_2}{2}\\right)$,
   - a sugár az átmérő fele: $r = OA = \\frac{AB}{2}$, tehát $r^2 = \\frac{(x_2 - x_1)^2 + (y_2 - y_1)^2}{4}$.
3. **A kör érinti az egyik vagy mindkét koordinátatengelyt:**
   - Ha érinti az **$x$-tengelyt**: a középpont távolsága az $x$-tengelytől a sugár, így $r = \\lvert v \\rvert$.
   - Ha érinti az **$y$-tengelyt**: a középpont távolsága az $y$-tengelytől a sugár, így $r = \\lvert u \\rvert$.
   - Ha **mindkét tengelyt** érinti: $\\lvert u \\rvert = \\lvert v \\rvert = r$, tehát a középpont az $y = x$ vagy az $y = -x$ egyenesen van (a síknegyedtől függően $O(\\pm r; \\pm r)$).
4. **Három nem egy egyenesen lévő $A, B, C$ ponton átmenő kör (háromszög köré írt köre):**
   - **Geometriai módszer:** két oldal **oldalfelező merőlegesének** metszéspontja adja $O$-t, majd $r^2 = OA^2$.
   - **Algebrai módszer:** mindhárom pontot behelyettesítjük az $x^2 + y^2 + Ax + By + C = 0$ egyenletbe, és megoldjuk az $A, B, C$-re kapott lineáris egyenletrendszert.`,
  },
  {
    type: 'figure',
    figure: <DiameterCircleFigure />,
    caption: 'Az AB átmérő végpontjaiból a kör középpontja a felezőpont-képlettel, sugara pedig az OA (vagy AB/2) távolsággal azonnal kiszámítható.',
  },
  {
    type: 'tip',
    title: 'Melyik síknegyedben van a tengelyeket érintő kör?',
    body: `Ha a feladat azt mondja, hogy egy $r = 4$ sugarú kör mindkét tengelyt érinti, **négy különböző kör** létezik ($O(4; 4)$, $O(-4; 4)$, $O(-4; -4)$, $O(4; -4)$)! Mindig olvasd el figyelmesen, hogy a feladat megad-e egy síknegyedet vagy egy pontot, amelyen a kör áthalad — ez szűkíti le a megoldásokat.`,
  },

  // ── 5. Kör és egyenes kölcsönös helyzete ─────────────────────
  { type: 'section', title: 'Kör és egyenes kölcsönös helyzete' },
  {
    type: 'rule',
    title: 'Algebrai (diszkrimináns) és geometriai (távolság) vizsgálat',
    body: `Egy kör és egy egyenes kölcsönös helyzetét **két egyenértékű módszerrel** határozhatjuk meg:

1. **Algebrai módszer (egyenletrendszer + diszkrimináns):**
   Fejezd ki az egyenes egyenletéből $y$-t (vagy $x$-et), helyettesítsd be a kör egyenletébe, és rendezd másodfokú egyenletre ($ax^2 + bx + c = 0$). A $\\Delta = b^2 - 4ac$ diszkrimináns előjele dönt:
2. **Geometriai módszer (középpont távolsága az egyenestől):**
   Az $O(u; v)$ középpont távolsága az $Ax + By + C = 0$ egyenestől:
   $$
   d(O, e) = \\frac{\\lvert Au + Bv + C \\rvert}{\\sqrt{A^2 + B^2}}.
   $$

| Közös pontok száma | Elnevezés | Geometriai feltétel | Algebrai feltétel |
| --- | --- | --- | --- |
| **2 pont** | **Szelő** | $d(O, e) < r$ | $\\Delta > 0$ |
| **1 pont** | **Érintő** | $d(O, e) = r$ | $\\Delta = 0$ |
| **0 pont** | **Külső egyenes** (nem metszi) | $d(O, e) > r$ | $\\Delta < 0$ |`,
  },
  {
    type: 'figure',
    figure: <CircleLinePositionsFigure />,
    caption: 'Kör és egyenes három lehetséges kölcsönös helyzete: a d < r, d = r, d > r távolságfeltételek pontosan megfelelnek a Δ > 0, Δ = 0, Δ < 0 diszkrimináns-feltételeknek.',
  },
  {
    type: 'tip',
    title: 'Mikor melyik módszert válaszd?',
    body: `Ha a feladat **csak a kölcsönös helyzetet** kérdezi (vagy paramétert keres érintéshez, pl. $y = 2x + b$), a **távolságképlet** ($d(O, e) = r$) rendszerint sokkal gyorsabb és kevesebb számolási hibával jár, mint a zárójelbontás és diszkriminánsszámítás. Ha viszont **a metszéspontok koordinátáit** is meg kell adni, mindenképp az algebrai behelyettesítés kell.`,
  },

  // ── 6. Kör és egyenes metszéspontjai, húr hossza ─────────────
  { type: 'section', title: 'Kör és egyenes metszéspontjai, húr hossza' },
  {
    type: 'rule',
    title: 'Metszéspontok kiszámítása és a húr hossza',
    body: `**Metszéspontok meghatározása (behelyettesítő módszer):**
1. Az egyenes egyenletéből fejezd ki az egyik változót (amelyiknél nem keletkezik tört, pl. $y = mx + b$ vagy $x = \\dots$).
2. Helyettesítsd be a kör egyenletébe, és bontsd fel a zárójeleket.
3. Oldd meg a kapott másodfokú egyenletet (gyakran osztható egy közös számmal!).
4. Mindegyik kapott $x_1, x_2$ gyökhöz számítsd ki a párját (**mindig az egyenes egyenletébe** visszahelyettesítve!).

**A húr hosszának két számítási módja:**
- **Metszéspontokból:** ha már ismered $A(x_1; y_1)$-et és $B(x_2; y_2)$-t, akkor $h = AB = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$.
- **Közvetlenül a középpont távolságából (Pitagorasz-tétellel):** ha a középpont távolsága a szelőtől $d = d(O, e) < r$, akkor az $OF$ merőleges felezi az $AB$ húrt, így a $\\triangle OFA$ derékszögű háromszögben:
$$
\\left(\\frac{h}{2}\\right)^2 + d^2 = r^2 \\quad \\Longrightarrow \\quad h = 2\\sqrt{r^2 - d^2}.
$$`,
  },
  {
    type: 'figure',
    figure: <ChordDistanceFigure />,
    caption: 'A kör középpontjából a húrra bocsátott merőleges felezi a húrt, ezért a sugár (r), a középpont távolsága (d) és a félhúr (h/2) derékszögű háromszöget alkot.',
  },
  {
    type: 'check',
    questions: [
      {
        question: `Mi a középpontja és sugara annak a körnek, amelynek egyik átmérője az $A(-2; 5)$ és $B(6; -1)$ szakasz?`,
        options: [
          '$O(2; 2)$, $r = 5$',
          '$O(2; 2)$, $r = 10$',
          '$O(4; 2)$, $r = 5$',
          '$O(2; 3)$, $r = 25$',
        ],
        correct: 0,
        feedback: `A felezőpont $O\\left(\\frac{-2+6}{2}; \\frac{5-1}{2}\\right) = O(2; 2)$. A sugár $r = OA = \\sqrt{(2 - (-2))^2 + (2 - 5)^2} = \\sqrt{16 + 9} = 5$.`,
      },
      {
        question: `Egy $r = 10$ sugarú kör középpontja $d = 6$ távolságra van egy szelő egyenestől. Mekkora a körből kimetszett húr hossza?`,
        options: ['$8$', '$12$', '$16$', '$2\\sqrt{34}$'],
        correct: 2,
        feedback: `A félhúr $\\frac{h}{2} = \\sqrt{r^2 - d^2} = \\sqrt{10^2 - 6^2} = \\sqrt{64} = 8$, tehát a teljes húr $h = 2 \\cdot 8 = 16$.`,
      },
      {
        question: `Hány közös pontja van az $x^2 + y^2 = 16$ körnek és az $y = 5$ egyenesnek?`,
        options: ['2 közös pontja', '1 közös pontja', 'Végtelen sok', '0 közös pontja'],
        correct: 3,
        feedback: `Az origó távolsága az $y = 5$ egyenestől $d = 5 > r = 4$ (algebrailag: $x^2 + 25 = 16 \\implies x^2 = -9$, nincs valós megoldás), tehát nincs közös pont.`,
      },
    ],
  },

  // ── 7. A kör érintőjének egyenlete adott pontban (EMELT) ─────
  { type: 'section', levels: EMELT, title: 'A kör érintőjének egyenlete adott pontban' },
  {
    type: 'definition',
    levels: EMELT,
    term: 'A kör érintője a kör egy P₀ pontjában',
    body: `Az $O(u; v)$ középpontú kör egy $P_0(x_0; y_0)$ **körvonalbeli** pontjában húzott érintő merőleges a $P_0$-ba húzott sugárra. Ezért az érintő egyenes egyik **normálvektora** maga a sugárvektor:
$$
\\vec{n} = \\overrightarrow{OP_0} = (x_0 - u;\\; y_0 - v).
$$`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Érintő egyenlete normálvektorral és szétbontási képlettel',
    body: `Ha $P_0(x_0; y_0)$ **rajta van** az $(x - u)^2 + (y - v)^2 = r^2$ körön, akkor az érintő egyenlete két ekvivalens alakban is felírható:

1. **Normálvektoros egyenlet (mindig működik, megjegyezhető képlet nélkül is!):**
   A normálvektor $\\vec{n} = (x_0 - u;\\; y_0 - v)$, és az egyenes átmegy a $P_0(x_0; y_0)$ ponton:
   $$
   (x_0 - u)(x - x_0) + (y_0 - v)(y - y_0) = 0.
   $$
2. **Középponti érintőképlet (a négyzetek „szétbontása”):**
   $$
   (x_0 - u)(x - u) + (y_0 - v)(y - v) = r^2.
   $$
   Speciálisan, az $x^2 + y^2 = r^2$ origó középpontú kör $P_0(x_0; y_0)$ pontjában az érintő egyenlete rendkívül egyszerű:
   $$
   x_0 x + y_0 y = r^2.
   $$

*(Megjegyzés: a két alak azért azonos, mert $(x_0 - u)^2 + (y_0 - v)^2 = r^2$ teljesül, hiszen $P_0$ a körön van!)*`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <TangentNormalFigure />,
    caption: 'A kör P0 pontjában húzott érintőre merőleges az OP0 sugárvektor, így n = (x0 − u; y0 − v) közvetlenül az érintő normálvektora.',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Először MINDIG ellenőrizd, hogy a pont rajta van-e a körön!',
    body: `Az $(x_0 - u)(x - u) + (y_0 - v)(y - v) = r^2$ képlet **kizárólag akkor** adja meg az érintőt, ha $P_0(x_0; y_0)$ **a körvonalon** van! Ha a pont a körön kívül helyezkedik el, ez a képlet nem érintőt, hanem a két érintési pontot összekötő egyenest (a polárist) adná meg. Mindig helyettesítsd be először $P_0$-t a kör egyenletébe!`,
  },

  // ── 8. Külső pontból húzott és adott irányú érintők (EMELT) ──
  { type: 'section', levels: EMELT, title: 'Külső pontból húzott és adott irányú érintők' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Adott irányú érintők és külső pontból húzott érintők',
    body: `**1. Adott irányú (adott meredekségű vagy adott normálvektorú) érintők:**
Ha az érintő párhuzamos egy $Ax + By + C_0 = 0$ egyenessel (vagy adott $m$ meredekségű, azaz $y = mx + b$), akkor az egyenletében csak a konstans tag ($c$ vagy $b$) ismeretlen:
$$
Ax + By + c = 0.
$$
Az érintés feltétele $d(O, e) = r$:
$$
\\frac{\\lvert Au + Bv + c \\rvert}{\\sqrt{A^2 + B^2}} = r \\quad \\Longrightarrow \\quad \\lvert Au + Bv + c \\rvert = r\\sqrt{A^2 + B^2}.
$$
Az abszolútértékes egyenlet **két** $c$ értéket ad — egy adott irányhoz mindig **két párhuzamos érintő** tartozik!

**2. Külső $Q(x_Q; y_Q)$ pontból húzott érintők:**
Egy külső pontból ($d = OQ > r$) mindig **két** érintő húzható a körhöz. Három szabványos módszer létezik:
- **Meredekséges + távolságképletes módszer:** írd fel a $Q$-n átmenő egyeneseket $y - y_Q = m(x - x_Q)$, azaz $mx - y + (y_Q - m x_Q) = 0$ alakban, és oldd meg $d(O, e) = r$ egyenletet $m$-re! *(Figyelem: ha csak egy $m$ gyök adódik, a második érintő függőleges: $x = x_Q$!)*
- **Thalesz-körös módszer:** az $E_1, E_2$ érintési pontokból $OQ$ derékszögben látszik, ezért $E_1$ és $E_2$ az eredeti kör és az $OQ$ átmérőjű **Thalesz-kör** metszéspontjai.
- **Érintőszakasz hossza:** a $\\triangle OE_1 Q$ derékszögű háromszögben
$$
t = QE_1 = QE_2 = \\sqrt{OQ^2 - r^2}.
$$`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <ExternalTangentsFigure />,
    caption: 'Külső Q pontból két egyenlő hosszúságú érintőszakasz húzható a körhöz; az E1 és E2 érintési pontok az OQ átmérőjű Thalesz-körön fekszenek.',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Ne feledd a függőleges érintőt!',
    body: `Ha külső $Q(x_Q; y_Q)$ pontból az $y - y_Q = m(x - x_Q)$ meredekséges alakkal keresed az érintőket, és az $m$-re kapott egyenlet **elsőfokúvá** egyszerűsödik (az $m^2$-es tag kiesik!), az azt jelenti, hogy a második érintőnek nincs véges meredeksége — tehát a **függőleges** $x = x_Q$ egyenes! Egy gyors vázlat azonnal elárulja.`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Mi az $x^2 + y^2 = 25$ körhöz a $P_0(3; -4)$ pontjában húzott érintő egyenlete?`,
        options: [
          '$3x - 4y = 25$',
          '$3x + 4y = 25$',
          '$4x + 3y = 25$',
          '$3x - 4y = 5$',
        ],
        correct: 0,
        feedback: `Mivel $3^2 + (-4)^2 = 25$, $P_0$ a körön van. Az origó középpontú kör érintőképlete $x_0 x + y_0 y = r^2$, tehát $3x - 4y = 25$.`,
      },
      {
        question: `Az $O(1; 2)$ középpontú, $r = 3$ sugarú körhöz a $Q(6; 2)$ pontból húzunk érintőt. Mekkora az érintőszakasz hossza?`,
        options: ['$2$', '$4$', '$\\sqrt{34}$', '$5$'],
        correct: 1,
        feedback: `$OQ = \\sqrt{(6 - 1)^2 + (2 - 2)^2} = 5$. A Pitagorasz-tételből $t = \\sqrt{OQ^2 - r^2} = \\sqrt{25 - 9} = \\sqrt{16} = 4$.`,
      },
      {
        question: `Mely $b$ értékekre érinti az $y = x + b$ egyenes az $x^2 + y^2 = 8$ kört?`,
        options: [
          '$b = \\pm 2\\sqrt{2}$',
          '$b = \\pm 8$',
          '$b = \\pm 4$',
          '$b = \\pm 2$',
        ],
        correct: 2,
        feedback: `Az $x - y + b = 0$ egyenes távolsága az origótól $d = \\frac{\\lvert b \\rvert}{\\sqrt{2}} = r = \\sqrt{8} = 2\\sqrt{2}$, ahonnan $\\lvert b \\rvert = 4$, tehát $b = 4$ vagy $b = -4$.`,
      },
    ],
  },

  // ── 9. Két kör kölcsönös helyzete és metszéspontjai (EMELT) ──
  { type: 'section', levels: EMELT, title: 'Két kör kölcsönös helyzete és metszéspontjai' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A két kör 5 kölcsönös helyzete a centrális távolság alapján',
    body: `Legyen a két kör középpontja $O_1, O_2$, sugaruk $r_1, r_2$, és a középpontok távolsága (a **centrális** hossza) $d = O_1 O_2$. A két kör kölcsönös helyzetét $d$, $r_1 + r_2$ és $\\lvert r_1 - r_2 \\rvert$ összehasonlítása adja meg:

| Feltétel | Kölcsönös helyzet | Közös pontok |
| --- | --- | --- |
| $d > r_1 + r_2$ | Egymáson kívül vannak | **0 pont** |
| $d = r_1 + r_2$ | **Kívülről érintik** egymást | **1 pont** (az $O_1 O_2$ szakaszon) |
| $\\lvert r_1 - r_2 \\rvert < d < r_1 + r_2$ | **Metszik** egymást | **2 pont** |
| $d = \\lvert r_1 - r_2 \\rvert$ ($d > 0$) | **Belülről érintik** egymást | **1 pont** (az $O_1 O_2$ egyenesen) |
| $d < \\lvert r_1 - r_2 \\rvert$ | Egyik a másik belsejében van | **0 pont** |

*(Ha $d = 0$ és $r_1 \\ne r_2$, a körök **koncentrikusak**; ha $d = 0$ és $r_1 = r_2$, a két kör egybeesik.)*`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <TwoCirclesPositionsFigure />,
    caption: 'Két kör öt kölcsönös helyzete a centrális (d = O1O2), a sugarak összege (r1 + r2) és különbsége (|r1 − r2|) alapján.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Két kör metszéspontjai és a közös húr egyenlete',
    body: `Ha két kör egyenlete általános alakban van felírva (mindkettőben $x^2 + y^2$ együtthatója $1$):
$$
k_1:\\; x^2 + y^2 + A_1 x + B_1 y + C_1 = 0, \\qquad
k_2:\\; x^2 + y^2 + A_2 x + B_2 y + C_2 = 0,
$$
akkor **kivonva a két egyenletet egymásból**, az $x^2$ és $y^2$ tagok kiesnek, és egy **lineáris egyenletet** kapunk:
$$
(A_1 - A_2)x + (B_1 - B_2)y + (C_1 - C_2) = 0.
$$
Ez a két kör **hatványvonala** (amely mindig merőleges az $O_1 O_2$ centrálisra):
- Ha a két kör **metszi egymást**, ez a **közös húr egyenlete**; metszéspontjaikat úgy kapjuk, hogy ezt az egyenest elmetsszük az egyik körrel!
- Ha a két kör **érinti egymást**, ez a **közös érintő egyenlete** az érintési pontban.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Érintkezésnél MINDIG vizsgáld mindkét esetet!',
    body: `Ha egy feladat azt kérdezi: „Mekkora $r_2$ sugár esetén érinti a két kör egymást?”, **két külön egyenletet** kell felírnod: a **külső érintkezést** ($r_1 + r_2 = d$) és a **belső érintkezést** ($\\lvert r_1 - r_2 \\rvert = d$, ahonnan $r_2 = r_1 + d$ vagy $r_2 = r_1 - d$, ha pozitív)! A belső érintkezés elhagyása az egyik leggyakoribb emelt szintű pontvesztés.`,
  },

  // ── 10. Összetett koordinátageometriai körfeladatok (EMELT) ──
  { type: 'section', levels: EMELT, title: 'Összetett koordinátageometriai körfeladatok' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Háromszögek nevezetes körei és összetett stratégiák',
    body: `Az emelt szintű II. részben a kör egyenlete gyakran háromszögekkel, egyenesekkel és vektorokkal fonódik össze:
1. **Háromszög köré írt köre:**
   - **Derékszögű háromszög esetén** (Thalesz-tétel!): először ellenőrizd skaláris szorzattal, nincs-e derékszög a háromszögben! Ha $\\overrightarrow{CA} \\cdot \\overrightarrow{CB} = 0$, akkor az $AB$ átfogó felezőpontja a középpont, és $r = \\frac{AB}{2}$ — két sorból megvan!
   - **Általános háromszög esetén:** két oldal felezőmerőlegesének metszéspontja adja $O$-t, majd $r^2 = OA^2$.
2. **Kör érintője és merőlegesség:** két kör akkor metszi egymást **merőlegesen** (ortogonálisan), ha a metszéspontjukban húzott sugaraik merőlegesek, vagyis $d^2 = r_1^2 + r_2^2$.
3. **Körhöz húzott érintők által bezárt szög:** a $\\triangle OE_1 Q$ derékszögű háromszögben a két érintő szögének felére $\\sin\\frac{\\alpha}{2} = \\frac{r}{OQ}$.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Készíts mindig koordináta-vázlatot!',
    body: `Összetett körfeladatoknál egy 10 másodperces kézi vázlat a középpontokkal, sugarakkal és egyenesekkel azonnal megmutatja, hány megoldás várható, létezik-e függőleges érintő, derékszögű-e a háromszög, és a számolt eredmények reálisak-e.`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Két kör sugara $r_1 = 5$ és $r_2 = 2$, középpontjaik távolsága $d = 3$. Mi a két kör kölcsönös helyzete?`,
        options: [
          'Egymáson kívül vannak',
          'Metszik egymást',
          'Belülről érintik egymást',
          'Kívülről érintik egymást',
        ],
        correct: 2,
        feedback: `Mivel $\\lvert r_1 - r_2 \\rvert = \\lvert 5 - 2 \\rvert = 3 = d$, a két kör **belülről érinti** egymást (1 közös pontjuk van).`,
      },
      {
        question: `Mi a közös húr egyenlete az $x^2 + y^2 = 10$ és az $(x - 2)^2 + y^2 = 6$ metsző körök esetén?`,
        options: ['$x = 2$', '$x = 1$', '$x = 4$', '$y = 2$'],
        correct: 0,
        feedback: `A második egyenletet kibontva: $x^2 - 4x + 4 + y^2 = 6 \\implies x^2 + y^2 - 4x - 2 = 0$. Az elsőből ($x^2 + y^2 - 10 = 0$) kivonva: $4x - 8 = 0 \\implies x = 2$.`,
      },
      {
        question: `Az $O_1(0; 0)$ középpontú, $r_1 = 4$ sugarú kört kívülről és belülről is érintheti egy $O_2(6; 0)$ középpontú kör. Mekkora a két lehetséges $r_2$ sugár?`,
        options: [
          '$2$ és $6$',
          '$2$ és $10$',
          '$4$ és $10$',
          '$2$ és $8$',
        ],
        correct: 1,
        feedback: `A centrális $d = O_1 O_2 = 6$. Külső érintés: $4 + r_2 = 6 \\implies r_2 = 2$. Belső érintés: $\\lvert r_2 - 4 \\rvert = 6 \\implies r_2 = 10$ (hiszen $r_2 > 0$).`,
      },
      {
        question: `Az $A(0; 0)$, $B(6; 0)$ és $C(0; 8)$ csúcsú háromszög köré írt körének mi a középpontja és sugara?`,
        options: [
          '$O(3; 4)$, $r = 5$',
          '$O(2; 3)$, $r = 5$',
          '$O(3; 4)$, $r = 10$',
          '$O(6; 8)$, $r = 10$',
        ],
        correct: 0,
        feedback: `A háromszög az $A(0; 0)$ csúcsnál derékszögű ($AB \\perp AC$), ezért Thalesz-tétel szerint a $BC$ átfogó felezőpontja $O(3; 4)$ a középpont, a sugár pedig $r = \\frac{BC}{2} = \\frac{\\sqrt{6^2 + 8^2}}{2} = 5$.`,
      },
    ],
  },

  // ── Összefoglalás ────────────────────────────────────────────
  {
    type: 'summary',
    levels: KOZEP,
    items: [
      '**Középponti egyenlet:** $(x - u)^2 + (y - v)^2 = r^2$, középpont $O(u; v)$ (előjelcsere!), sugár $r = \\sqrt{r^2}$. Origó középpontú kör: $x^2 + y^2 = r^2$.',
      '**Pont helyzete:** $(x_P - u)^2 + (y_P - v)^2 < r^2$ (belső), $= r^2$ (körvonalon), $> r^2$ (külső). Zárt körlap: $\\le r^2$.',
      '**Általános egyenlet:** $x^2 + y^2 + Ax + By + C = 0 \\implies$ teljes négyzetté alakítással $(x + \\frac{A}{2})^2 + (y + \\frac{B}{2})^2 = R$; $R > 0$ valódi kör, $R = 0$ pontkör, $R < 0$ üres halmaz.',
      '**Kör és egyenes:** behelyettesítéssel másodfokú egyenlet ($\\Delta > 0$ szelő, $\\Delta = 0$ érintő, $\\Delta < 0$ külső), vagy távolsággal ($d < r$, $d = r$, $d > r$). Húr hossza: $h = 2\\sqrt{r^2 - d^2}$.',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Középszint alapjai:** középponti és általános egyenlet, teljes négyzetté alakítás, átmérőből és tengelyérintésből kör, kör és egyenes metszéspontjai, húr hossza.',
      '**Érintő adott $P_0(x_0; y_0)$ körvonalbeli pontban:** normálvektor $\\vec{n} = \\overrightarrow{OP_0} = (x_0 - u; y_0 - v)$; képlet $(x_0 - u)(x - u) + (y_0 - v)(y - v) = r^2$ (origónál $x_0 x + y_0 y = r^2$). Mindig ellenőrizd, hogy $P_0$ a körön van-e!',
      '**Külső pontból és adott irányban húzott érintők:** távolságfeltétel $d(O, e) = r$ (figyelj a függőleges $x = x_Q$ érintőre!), Thalesz-kör $OQ$ átmérővel, érintőszakasz $t = \\sqrt{OQ^2 - r^2}$.',
      '**Két kör kölcsönös helyzete:** $d = O_1 O_2$ összevetése $r_1 + r_2$-vel és $\\lvert r_1 - r_2 \\rvert$-vel (5 eset; érintkezésnél külső ÉS belső!). Két általános egyenlet különbsége a közös húr (hatványvonal) egyenlete.',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Most nézd meg a **Kidolgozott feladatok** fülön a 11 lépésről lépésre megoldott példát, az 5 leggyakoribb érettségi hibát és a 4 pontozott érettségi mintafeladatot!',
  },
];
