import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  ParabolaCircleIntersectionFigure,
  ParabolaLineRelativePositionFigure,
  ParabolaLocusDefinitionFigure,
  ParabolaOriginCanonicalFigure,
  ParabolaTangentAtPointFigure,
  ParabolicMirrorOpticalFigure,
  QuadraticToCanonicalFigure,
  ShiftedParabolaUpDownFigure,
} from './figures';

const EMELT: GradLevel[] = ['emelt'];

/**
 * 13.5 A parabola (CSAK EMELT SZINT) – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const parabolaTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `A parabola koordinátageometriai tárgyalása (fókusz, vezéregyenes, paraméter, kanonikus egyenlet, érintő és metszéspontok) **kizárólag emelt szintű** tananyag. A vizsgán gyakran kapcsolódik össze a másodfokú függvényekkel, a körrel, az egyenes egyenletével, sőt a differenciálszámítással (érintő meredeksége) is. A siker kulcsa a két szemlélet — a **ponthalmaz-definíció** és a **függvénytani alak** ($y = ax^2 + bx + c$) — magabiztos összekapcsolása, különösen a $p = \\frac{1}{2|a|}$ összefüggés és a $p/2$ félparaméter pontos kezelése.`,
    typicalTasks: [
      'Határozd meg a megadott $y = ax^2 + bx + c$ vagy $(x - u)^2 = \\pm 2p(y - v)$ parabola tengelypontját, fókuszát, vezéregyenesét és paraméterét!',
      'Írd fel annak a parabolának az egyenletét, amelynek adott a fókusza és a vezéregyenese (vagy tengelypontja és fókusza / egy további pontja)!',
      'Vizsgáld meg egy adott parabola és egy paraméteres egyenes kölcsönös helyzetét ($D > 0$, $D = 0$, $D < 0$), és határozd meg az érintő egyenletét!',
      'Írd fel a parabola adott $P_0(x_0; y_0)$ pontjába húzott érintő egyenletét, és számítsd ki az érintő által bezárt háromszög területét!',
      'Határozd meg egy parabola és egy kör (vagy két parabola) metszéspontjait, illetve oldj meg parabolatükörre vagy parabolaívű hídra vonatkozó szöveges feladatot!',
    ],
  },
  {
    type: 'text',
    body: `A másodfokú függvények grafikonjaként már jól ismered a parabola alakját. A koordinátageometriában azonban a parabolát a körhöz hasonlóan **mértani helyként (ponthalmazként)** definiáljuk — ebből a tiszta geometriai definícióból kapjuk meg a fókuszpontot, a vezéregyenest, és ez magyarázza a parabolatükrök fókuszáló hatását is.`,
  },

  // ── 1. A parabola mint ponthalmaz ───────────────────────────
  { type: 'section', title: 'A parabola mint ponthalmaz: fókusz, vezéregyenes és paraméter' },
  {
    type: 'definition',
    term: 'A parabola ponthalmaz-definíciója',
    body: `Adott a síkban egy $v$ egyenes (**vezéregyenes**) és egy rajta kívül fekvő $F$ pont (**fókuszpont** vagy gyújtópont). **Parabolának** nevezzük a sík azon $P$ pontjainak halmazát, amelyek az $F$ fókuszponttól és a $v$ vezéregyenestől egyenlő távolságra vannak:
$$
d(P, F) = d(P, v), \\qquad \\text{vagyis } PF = PQ,
$$
ahol $Q$ a $P$ pont merőleges vetülete a $v$ vezéregyenesen.`,
  },
  {
    type: 'definition',
    term: 'Tengely, tengelypont és paraméter',
    body: `A parabola legfontosabb geometriai elemei:
- **Paraméter ($p > 0$):** a fókuszpont és a vezéregyenes távolsága, $p = d(F, v) > 0$. A paraméter mindig **szigorúan pozitív** távolság!
- **Tengely ($t$):** az $F$ fókuszponton átmenő, a $v$ vezéregyenesre merőleges egyenes. Ez a parabola szimmetriatengelye.
- **Tengelypont ($T$, más néven csúcspont):** a tengely és a parabola egyetlen metszéspontja. A $T$ pont pontosan felezi az $F$ és a $v$ közötti merőleges szakaszt, tehát $TF = d(T, v) = \\frac{p}{2}$.`,
  },
  {
    type: 'figure',
    figure: <ParabolaLocusDefinitionFigure maxWidth={540} />,
    caption: 'A parabola minden P pontjára PF = PQ = d(P, v). A T tengelypont felezi az F fókusz és a v vezéregyenes közötti p távolságot, így mindkettőtől p/2 távolságra van.',
  },
  {
    type: 'tip',
    title: 'Mindig rajzolj vázlatot a p és p/2 megkülönböztetéséhez',
    body: `Az érettségin a leggyakoribb tévesztés, hogy a $T$ tengelypont és az $F$ fókusz távolságát $p$-nek veszik $\\frac{p}{2}$ helyett. Rögzítsd így:
- **Fókusz – vezéregyenes** távolság: teljes $p$;
- **Tengelypont – fókusz** távolság: fél $p$, azaz $\\frac{p}{2}$;
- **Tengelypont – vezéregyenes** távolság: szintén $\\frac{p}{2}$.
A fókusz mindig a parabola **belsejében** (a nyílás irányában) ül, a vezéregyenes pedig **kívül**, a csúcs „hátánál”.`,
  },

  // ── 2. Origó tengelypontú parabola egyenlete ────────────────
  { type: 'section', title: 'Origó tengelypontú parabola egyenlete' },
  {
    type: 'text',
    body: `Helyezzük el a parabolát úgy, hogy tengelypontja az origó ($T(0; 0)$), tengelye az $y$-tengely legyen, és felfelé nyíljon! Ekkor a fókusz $F\\!\\left(0; \\frac{p}{2}\\right)$, a vezéregyenes pedig $v: y = -\\frac{p}{2}$. Egy $P(x; y)$ pont pontosan akkor van rajta a parabolán, ha $PF = d(P, v)$:
$$
\\sqrt{x^2 + \\left(y - \\frac{p}{2}\\right)^2} = \\left|y + \\frac{p}{2}\\right|.
$$
Mindkét oldal nemnegatív, így négyzetre emelhetünk:
$$
x^2 + y^2 - py + \\frac{p^2}{4} = y^2 + py + \\frac{p^2}{4} \\iff x^2 = 2py.
$$`,
  },
  {
    type: 'rule',
    title: 'Origó tengelypontú, y-tengelyű parabola egyenlete',
    body: `Ha a parabola tengelypontja $T(0; 0)$, tengelye az $y$-tengely és paramétere $p > 0$:
- **Felfelé nyíló parabola:**
$$
x^2 = 2py \\quad \\Longleftrightarrow \\quad y = \\frac{1}{2p}x^2,
$$
fókuszpontja $F\\!\\left(0; \\frac{p}{2}\\right)$, vezéregyenese $v: y = -\\frac{p}{2}$.
- **Lefelé nyíló parabola:**
$$
x^2 = -2py \\quad \\Longleftrightarrow \\quad y = -\\frac{1}{2p}x^2,
$$
fókuszpontja $F\\!\\left(0; -\\frac{p}{2}\\right)$, vezéregyenese $v: y = \\frac{p}{2}$.

**Fókuszhúr (latus rectum):** az $y = \\pm\\frac{p}{2}$ fókuszmagasságban a parabola szélessége pontosan $2p$, mert $x^2 = 2p\\cdot\\frac{p}{2} = p^2 \\implies x = \\pm p$.`,
  },
  {
    type: 'figure',
    figure: <ParabolaOriginCanonicalFigure maxWidth={540} />,
    caption: 'Az x² = 2py (felfelé nyíló) és x² = −2py (lefelé nyíló) kanonikus parabolák. A fókusz magasságában a parabola szélessége pontosan 2p.',
  },
  {
    type: 'check',
    questions: [
      {
        question: `Mi az $x^2 = 12y$ parabola fókuszpontja és vezéregyenese?`,
        options: [
          '$F(0; 3)$, $v: y = -3$',
          '$F(0; 6)$, $v: y = -6$',
          '$F(0; 12)$, $v: y = -12$',
          '$F(3; 0)$, $v: x = -3$',
        ],
        correct: 0,
        feedback: `$2p = 12 \\implies p = 6$, így $\\frac{p}{2} = 3$. Mivel felfelé nyíló, $F(0; 3)$ és $v: y = -3$.`,
      },
      {
        question: `Mekkora az $x^2 = -8y$ parabola paramétere ($p$)?`,
        options: ['$-4$', '$4$', '$8$', '$2$'],
        correct: 1,
        feedback: `A paraméter mindig pozitív: $2p = 8 \\implies p = 4$. A mínusz jel csak a lefelé nyílást jelzi.`,
      },
      {
        question: `Az origó tengelypontú parabola fókusza $F(0; -2)$, vezéregyenese $y = 2$. Mi az egyenlete?`,
        options: ['$x^2 = 8y$', '$x^2 = -4y$', '$x^2 = -8y$', '$x^2 = -16y$'],
        correct: 2,
        feedback: `$\\frac{p}{2} = 2 \\implies p = 4$, tehát $2p = 8$. Mivel a fókusz a csúcs alatt van, a parabola lefelé nyílik: $x^2 = -8y$.`,
      },
    ],
  },

  // ── 3. Eltolt, y-tengellyel párhuzamos tengelyű parabola ────
  { type: 'section', title: 'Eltolt, y-tengellyel párhuzamos tengelyű parabola egyenlete' },
  {
    type: 'text',
    body: `Ha az origó tengelypontú parabolát a $\\vec{t}(u; v)$ vektorral eltoljuk, akkor a tengelypont a $T(u; v)$ pontba kerül, a szimmetriatengely az $x = u$ egyenes lesz (párhuzamos az $y$-tengellyel), a fókusz és a vezéregyenes pedig ugyancsak $(u; v)$-vel tolódik el.`,
  },
  {
    type: 'rule',
    title: 'Eltolt parabola kanonikus egyenlete',
    body: `A $T(u; v)$ tengelypontú, $x = u$ tengelyű, $p > 0$ paraméterű parabola egyenlete:
- **Felfelé nyíló ($a > 0$):**
$$
(x - u)^2 = 2p(y - v)
$$
fókusza $F\\!\\left(u;\\; v + \\frac{p}{2}\\right)$, vezéregyenese $y = v - \\frac{p}{2}$.
- **Lefelé nyíló ($a < 0$):**
$$
(x - u)^2 = -2p(y - v)
$$
fókusza $F\\!\\left(u;\\; v - \\frac{p}{2}\\right)$, vezéregyenese $y = v + \\frac{p}{2}$.`,
  },
  {
    type: 'figure',
    figure: <ShiftedParabolaUpDownFigure maxWidth={540} />,
    caption: 'Eltolt parabolák: felfelé nyílónál a fókusz v + p/2, a vezéregyenes v − p/2 magasságban van; lefelé nyílónál ez megfordul.',
  },
  {
    type: 'tip',
    title: 'Előjel-ellenőrzés eltolt parabolánál',
    body: `Ugyanúgy, mint a kör $(x - u)^2 + (y - v)^2 = r^2$ egyenleténél, itt is **ellenkező előjellel** olvasod le a tengelypontot! Például $(x + 3)^2 = -6(y - 2)$ esetén:
- tengelypont: $T(-3; 2)$ (mert $x - (-3)$ és $y - 2$);
- $2p = 6 \\implies p = 3$, $\\frac{p}{2} = 1{,}5$;
- a mínusz miatt **lefelé** nyílik, így $F(-3; 2 - 1{,}5) = (-3; 0{,}5)$ és $v: y = 2 + 1{,}5 = 3{,}5$.`,
  },

  // ── 4. Általános másodfokú alak és teljes négyzetté alakítás
  { type: 'section', title: 'Általános másodfokú alak és teljes négyzetté alakítás' },
  {
    type: 'text',
    body: `Az érettségin a parabola legtöbbször másodfokú függvényként, $y = ax^2 + bx + c$ ($a \\neq 0$) alakban érkezik. Hogyan olvassuk ki belőle a $p$ paramétert, a tengelypontot, a fókuszt és a vezéregyenest? **Teljes négyzetté alakítással** (vagy a csúcspontképlettel) áttérünk a kanonikus alakra!`,
  },
  {
    type: 'rule',
    title: 'Kapcsolat az általános és a kanonikus alak között',
    body: `Az $y = ax^2 + bx + c$ ($a \\neq 0$) egyenletű parabola:
1. **Paramétere** kizárólag az $a$ főegyütthatótól függ:
$$
a = \\pm\\frac{1}{2p} \\quad \\Longleftrightarrow \\quad p = \\frac{1}{2|a|}, \\qquad \\frac{p}{2} = \\frac{1}{4|a|}.
$$
2. **Nyílásiránya:** $a > 0$ esetén felfelé, $a < 0$ esetén lefelé nyílik.
3. **Tengelypontja ($T(u; v)$):** teljes négyzetté alakítással $y = a(x - u)^2 + v$, ahol
$$
u = -\\frac{b}{2a}, \\qquad v = a u^2 + b u + c = c - \\frac{b^2}{4a}.
$$
Ebből $(x - u)^2 = \\frac{1}{a}(y - v)$, ahonnan $F\\!\\left(u;\\; v + \\frac{1}{4a}\\right)$ és $v_{\\text{egyenes}}: y = v - \\frac{1}{4a}$ (figyeld meg: $a < 0$ esetén a $\\frac{1}{4a}$ automatikusan negatív, tehát mindkét irányra egységesen működik!).`,
  },
  {
    type: 'figure',
    figure: <QuadraticToCanonicalFigure maxWidth={540} />,
    caption: 'Az y = ¼x² − x + 2 parabola teljes négyzetté alakítása (x − 2)² = 4(y − 1) alakra, ahonnan T(2; 1), p = 2, F(2; 2) és v: y = 0 közvetlenül leolvasható.',
  },
  {
    type: 'tip',
    title: 'Geometriai intuíció: nagyobb |a|, kisebb p',
    body: `Minél nagyobb $|a|$, annál **keskenyebb** (meredekebb) a parabola, ezért annál **kisebb** a $p = \\frac{1}{2|a|}$ paraméter (a fókusz közelebb húzódik a csúcshoz). Ha $|a|$ kicsi (pl. $a = \\frac{1}{8}$), a parabola szélesre tárul és $p = 4$ nagy. Ha elfelejtenéd a képletet, próbáld ki $y = x^2$-re: $x^2 = 1\\cdot y \\implies 2p = 1 \\implies p = \\frac{1}{2}$, valóban $\\frac{1}{2\\cdot 1}$!`,
  },

  // ── 5. Parabola egyenletének felírása különböző adatokból ───
  { type: 'section', title: 'Parabola egyenletének felírása különböző adatokból' },
  {
    type: 'rule',
    title: 'Három tipikus megadási mód és receptjük',
    body: `Az $y$-tengellyel párhuzamos tengelyű parabola egyenletét a megadott adatok szerint az alábbi lépésekkel írhatod fel a leggyorsabban:
- **1. Adott a fókusz $F(x_F; y_F)$ és a vízszintes vezéregyenes $v: y = y_v$:**
  - Tengelypont: $T\\!\\left(x_F;\\; \\frac{y_F + y_v}{2}\\right)$ (középpontjuk függőlegesen).
  - Paraméter: $p = |y_F - y_v|$.
  - Nyílásirány: ha $y_F > y_v$, felfelé ($+2p$); ha $y_F < y_v$, lefelé ($-2p$).
  - *(Alternatíva: közvetlenül a ponthalmaz-definícióból $\\sqrt{(x - x_F)^2 + (y - y_F)^2} = |y - y_v|$ négyzetre emeléssel!)*
- **2. Adott a tengelypont $T(u; v)$ és a fókusz $F(u; y_F)$:**
  - Mivel $TF = \\frac{p}{2}$, innen $p = 2|y_F - v|$ és $2p = 4|y_F - v|$.
  - Ha $y_F > v$, akkor $(x - u)^2 = 2p(y - v)$, különben $-2p(y - v)$.
- **3. Adott a tengelypont $T(u; v)$ és egy $A(x_1; y_1)$ pontja ($x_1 \\neq u$, $y_1 \\neq v$):**
  - Írd fel az $y = a(x - u)^2 + v$ alakot, és helyettesítsd be $A(x_1; y_1)$-et az $a$ meghatározásához!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Mi a paramétere az $y = -2x^2 + 8x - 5$ parabolának?`,
        options: ['$p = 4$', '$p = \\frac{1}{4}$', '$p = -\\frac{1}{4}$', '$p = 1$'],
        correct: 1,
        feedback: `A főegyüttható $a = -2$, így $p = \\frac{1}{2|a|} = \\frac{1}{2\\cdot 2} = \\frac{1}{4}$.`,
      },
      {
        question: `Mi a fókusza az $y = \\frac{1}{4}(x - 1)^2 + 3$ parabolának?`,
        options: ['$F(1; 5)$', '$F(1; 2)$', '$F(1; 4)$', '$F(2; 3)$'],
        correct: 2,
        feedback: `Átrendezve $(x - 1)^2 = 4(y - 3)$, tehát $T(1; 3)$, $2p = 4 \\implies p = 2$, $\\frac{p}{2} = 1$. Felfelé nyílik, így $F(1; 3 + 1) = (1; 4)$.`,
      },
      {
        question: `Egy parabola fókusza $F(3; 1)$, vezéregyenese $y = 5$. Mi a tengelypontja és nyílásiránya?`,
        options: [
          '$T(3; 3)$, lefelé nyíló',
          '$T(3; 3)$, felfelé nyíló',
          '$T(3; 2)$, lefelé nyíló',
          '$T(1; 3)$, lefelé nyíló',
        ],
        correct: 0,
        feedback: `$y_T = \\frac{1 + 5}{2} = 3$, tehát $T(3; 3)$. Mivel a fókusz ($y = 1$) a vezéregyenes ($y = 5$) alatt van, a parabola lefelé nyílik.`,
      },
    ],
  },

  // ── 6. Parabola és egyenes kölcsönös helyzete ───────────────
  { type: 'section', title: 'Parabola és egyenes kölcsönös helyzete' },
  {
    type: 'text',
    body: `Egy $y = ax^2 + bx + c$ ($a \\neq 0$) parabola és egy egyenes közös pontjait az egyenletrendszerük megoldásával kapjuk. Itt azonban **két alapvető esetet** kell megkülönböztetni aszerint, hogy az egyenes párhuzamos-e a parabola tengelyével (függőleges-e) vagy sem!`,
  },
  {
    type: 'rule',
    title: 'Nem függőleges egyenes (y = mx + k) és parabola',
    body: `Helyettesítsük $y = mx + k$-t az $y = ax^2 + bx + c$ egyenletbe, és rendezzük nullára:
$$
ax^2 + (b - m)x + (c - k) = 0.
$$
Mivel $a \\neq 0$, ez valódi másodfokú egyenlet, amelynek diszkriminánsa $D = (b - m)^2 - 4a(c - k)$:
- **$D > 0$:** az egyenes **metszi** a parabolát ($2$ különböző metszéspont).
- **$D = 0$:** az egyenes **érinti** a parabolát ($1$ közös pont, az érintési pont: $x_0 = -\\frac{b - m}{2a}$).
- **$D < 0$:** az egyenes és a parabola **nem metszi egymást** ($0$ közös pont, külső egyenes).`,
  },
  {
    type: 'rule',
    title: 'Függőleges egyenes (x = c) – fontos emelt szintű csapda!',
    body: `Ha az egyenes párhuzamos az $y$-tengellyel ($x = x_1$), akkor az $y = ax^2 + bx + c$ függvényhez **pontosan egy** $y_1 = ax_1^2 + bx_1 + c$ érték tartozik. Tehát az $x = x_1$ egyenesnek **egyetlen közös pontja** van a parabolával, mégsem érintő, hanem **átmetszi** azt!

**Tanulság:** a „pontosan egy közös pontjuk van” feltétel **nem azonos** az érintéssel, ha az egyenes lehet függőleges ($x = c$)! Érintés csak nem függőleges egyenesnél ($D = 0$) lép fel.`,
  },
  {
    type: 'figure',
    figure: <ParabolaLineRelativePositionFigure maxWidth={540} />,
    caption: 'A parabola és egyenes négy lehetséges helyzete: metsző (D > 0), érintő (D = 0), külső (D < 0), valamint a tengellyel párhuzamos x = c egyenes, amely 1 pontban metszi a görbét, de nem érintője.',
  },
  {
    type: 'tip',
    title: 'Mikor válassz diszkriminánst, mikor deriváltat?',
    body: `Ha egy paraméteres $y = mx + k$ egyenesre kérdezik, hogy **mely $k$ vagy $m$ értékre érintő**, a **diszkrimináns ($D = 0$)** módszer a legtisztább és legkevesebb hibalehetőséggel jár. Ha viszont **adott egy $P_0(x_0; y_0)$ érintési pont** a parabolán, a derivált ($m = 2ax_0 + b$) vagy a kanonikus érintőképlet villámgyors!`,
  },

  // ── 7. A parabola érintőjének egyenlete adott pontban ───────
  { type: 'section', title: 'A parabola érintőjének egyenlete adott pontban' },
  {
    type: 'rule',
    title: 'Érintő egyenlete a parabola adott pontjában (két módszer)',
    body: `Legyen $P_0(x_0; y_0)$ a parabola egy pontja! Az itt húzott érintő egyenlete két egyenértékű módszerrel is felírható:

**1. Deriváltas (függvénytani) módszer** az $y = ax^2 + bx + c$ alakra:
Az érintő meredeksége a derivált értéke $x_0$-ban:
$$
m = y'(x_0) = 2ax_0 + b,
$$
így az érintő egyenlete:
$$
y - y_0 = (2ax_0 + b)(x - x_0).
$$

**2. Kanonikus érintőképlet (felezéses szabály)** az $(x - u)^2 = \\pm 2p(y - v)$ alakra:
Cseréld le $(x - u)^2$-et $(x_0 - u)(x - u)$-ra, és $2(y - v)$-t $(y - v) + (y_0 - v)$-re:
$$
(x_0 - u)(x - u) = \\pm p\\bigl((y - v) + (y_0 - v)\\bigr).
$$
Különösen egyszerű az origó tengelypontú $x^2 = 2py$ esetben:
$$
x_0 x = p(y + y_0).
$$`,
  },
  {
    type: 'figure',
    figure: <ParabolaTangentAtPointFigure maxWidth={540} />,
    caption: 'Az x² = 2py parabola P₀(x₀; y₀) pontjában húzott érintő meredeksége m = x₀/p, és az y-tengelyt mindig a (0; −y₀) pontban metszi.',
  },
  {
    type: 'tip',
    title: 'Külső pontból húzott érintők – két érintő van!',
    body: `Ha a megadott $Q(x_1; y_1)$ pont **nem** rajta van a parabolán (hanem „alatta”, a külső tartományban), akkor belőle **két** érintő húzható a parabolához! Ne alkalmazd vakon a fenti képletet $Q$-ra — először mindig ellenőrizd, rajta van-e a pont a parabolán! Külső pont esetén írd fel a $Q$-n átmenő egyeneseket $y - y_1 = m(x - x_1)$ alakban, helyettesítsd be a parabola egyenletébe, és a $D = 0$ feltételből kapod meg a két érintő $m_1, m_2$ meredekségét.`,
  },
  {
    type: 'tip',
    title: 'Nevezetes emelt szintű érdekesség: érintők a vezéregyenesről',
    body: `A parabola **vezéregyenesének bármely pontjából** a parabolához húzott két érintő **mindig merőleges egymásra** ($m_1 m_2 = -1$), a két érintési pontot összekötő húr pedig **mindig átmegy a fókuszponton**! Továbbá az $x^2 = 2py$ parabola $P_0(x_0; y_0)$ pontjában húzott érintő az $y$-tengelyt mindig a $(0; -y_0)$ pontban metszi — ez gyors ellenőrzési fogás vizsgán.`,
  },
  {
    type: 'text',
    body: `**Érintő vs. normális (merőleges):** Ha a feladat a $P_0(x_0; y_0)$ pontbeli **normális** (az érintőre merőleges egyenes) egyenletét kérdezi, akkor az érintő $m \\neq 0$ meredekségének negatív reciprokát ($m_{\\perp} = -\\frac{1}{m}$) használd: $y - y_0 = -\\frac{1}{m}(x - x_0)$. Ha $P_0 = T$ a tengelypont ($m = 0$), a normális maga a függőleges szimmetriatengely ($x = u$).`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Mely $k$ valós számra érinti az $y = 2x + k$ egyenes az $y = x^2$ parabolát?`,
        options: ['$k = 1$', '$k = -1$', '$k = -2$', '$k = 0$'],
        correct: 1,
        feedback: `$x^2 = 2x + k \\iff x^2 - 2x - k = 0$. Érintés: $D = 4 + 4k = 0 \\implies k = -1$.`,
      },
      {
        question: `Mi az $x^2 = 8y$ parabola $P_0(4; 2)$ pontjában húzott érintőjének meredeksége?`,
        options: ['$m = 1$', '$m = 2$', '$m = \\frac{1}{2}$', '$m = 4$'],
        correct: 0,
        feedback: `$y = \\frac{1}{8}x^2 \\implies y'(x) = \\frac{1}{4}x$, így $m = y'(4) = 1$ (vagy $p = 4 \\implies m = \\frac{x_0}{p} = \\frac{4}{4} = 1$).`,
      },
      {
        question: `Hány közös pontja van az $x = 5$ egyenesnek az $y = x^2 - 4x + 1$ parabolával, és érinti-e azt?`,
        options: [
          '1 közös pont, és érinti',
          '2 közös pont, metszi',
          '1 közös pont, de NEM érinti',
          '0 közös pont',
        ],
        correct: 2,
        feedback: `Az $x = 5$ függőleges egyenes párhuzamos a parabola tengelyével, ezért pontosan 1 pontban ($(5; 6)$) **átmetszi**, nem érinti!`,
      },
      {
        question: `Mi az $y = x^2 - 2x + 3$ parabola $P_0(2; 3)$ pontjában húzott érintőjének egyenlete?`,
        options: ['$y = 2x + 1$', '$y = 4x - 5$', '$y = 2x - 3$', '$y = 2x - 1$'],
        correct: 3,
        feedback: `$y'(x) = 2x - 2 \\implies m = y'(2) = 2$. Az érintő: $y - 3 = 2(x - 2) \\iff y = 2x - 1$.`,
      },
    ],
  },

  // ── 8. Parabola és kör, két parabola, paraméteres feladatok ─
  { type: 'section', title: 'Parabola és kör, két parabola, paraméteres feladatok' },
  {
    type: 'rule',
    title: 'Parabola és kör metszéspontjai',
    body: `Ha az $x^2 = 2py$ parabolát és egy $(x - x_0)^2 + (y - y_0)^2 = r^2$ kört metszünk, a legegyszerűbb stratégia:
- Ha a kör középpontja az $y$-tengelyen van ($x_0 = 0$), akkor az $x^2 + (y - y_0)^2 = r^2$ egyenletben **$x^2$ helyére közvetlenül $2py$-t** helyettesítünk! Ezzel egyetlen másodfokú egyenletet kapunk $y$-ra.
- **Kötelező szűrés:** minden kapott $y$ megoldásnál ellenőrizni kell, hogy $2py \\ge 0$ (vagyis $x^2 \\ge 0$) teljesül-e! Ha $y < 0$ (felfelé nyíló parabolánál), az nem ad valós $x$-et; ha $y = 0$, egyetlen $(0; 0)$ pontot ad; ha $y > 0$, két szimmetrikus pontot ($\\pm\\sqrt{2py}; y$).`,
  },
  {
    type: 'figure',
    figure: <ParabolaCircleIntersectionFigure maxWidth={540} />,
    caption: 'Az x² = 2y parabola és a K(0; 2) középpontú, r = 2 sugarú kör három közös pontja: az origóban érintik egymást, továbbá az A(−2; 2) és B(2; 2) pontokban metszik egymást.',
  },
  {
    type: 'rule',
    title: 'Két parabola metszéspontjai',
    body: `Két $y$-tengellyel párhuzamos tengelyű parabola, $y = a_1 x^2 + b_1 x + c_1$ és $y = a_2 x^2 + b_2 x + c_2$ közös pontjainál a két jobb oldalt egyenlővé tesszük:
$$
(a_1 - a_2)x^2 + (b_1 - b_2)x + (c_1 - c_2) = 0.
$$
- Ha $a_1 \\neq a_2$: másodfokú egyenlet, így **0, 1 vagy 2** metszéspont lehet ($D < 0$, $D = 0$, $D > 0$).
- Ha $a_1 = a_2$ (egybevágó, azonos irányba nyíló parabolák): lineáris egyenlet marad, tehát legfeljebb **1** metszéspont van (vagy $0$, ha $b_1 = b_2$ és $c_1 \\neq c_2$, vagy egybeesnek).`,
  },
  {
    type: 'tip',
    title: 'Szimmetria és gyökpróba kör–parabola rendszernél',
    body: `Kör és parabola metszésénél akár **4 közös pont** is lehet! Ha $x^2 = 2py$-t helyettesíted be és $y$-ra két pozitív gyököt kapsz, mindkettőhöz két-két $x = \\pm\\sqrt{2py}$ tartozik. Ha a feladat „érintésről” szól az origóban, nézd meg, hogy $y = 0$ mellett marad-e másik pozitív $y$ gyök — a fenti ábrán az origóban érintkeznek, de a kör még kétszer metszi a parabolát!`,
  },

  // ── 9. A parabola fókuszáló tulajdonsága és alkalmazásai ────
  { type: 'section', title: 'A parabola fókuszáló tulajdonsága és gyakorlati alkalmazásai' },
  {
    type: 'rule',
    title: 'Optikai (fókuszáló) tulajdonság',
    body: `A parabola bármely $P$ pontjában húzott érintő **egyenlő szöget zár be** a $PF$ fókuszsugárral és a $P$-n átmenő, a parabola tengelyével párhuzamos egyenessel. Ennek fizikai következménye:
- A tengellyel párhuzamosan érkező fény-, hő- vagy rádióhullámok a parabolatükörről visszaverődve **mind az $F$ fókuszpontban gyűlnek össze** (parabolaantenna, tükrös csillagászati távcső, parabolikus napkollektor).
- Megfordítva: az $F$ fókuszpontba helyezett fényforrás sugarai visszaverődés után **párhuzamos fénynyalábot** alkotnak (autófényszóró, reflektor).`,
  },
  {
    type: 'figure',
    figure: <ParabolicMirrorOpticalFigure maxWidth={540} />,
    caption: 'A parabolatükör fókuszáló tulajdonsága: a tengellyel párhuzamosan beérkező sugarak az érintőn azonos szögben verődnek vissza, és mind az F fókuszpontban találkoznak.',
  },
  {
    type: 'rule',
    title: 'Gyakorlati modellezés: hídív, parabolatükör, hajítás',
    body: `Szöveges érettségi feladatokban (parabolikus hídív, parabolatükör mélysége, függőhíd kábele, ferde hajítás pályája) mindig **válassz kényelmes koordinátarendszert**:
1. A parabola tengelypontját helyezd az origóba ($T(0; 0) \\implies x^2 = 2py$) vagy a tengelyt az $y$-tengelyre ($T(0; h) \\implies y = ax^2 + h$)!
2. Egy adott $(x_1; y_1)$ perempont behelyettesítésével határozd meg $p$-t vagy $a$-t!
3. Olvasd le a kérdezett adatot (pl. a vevőfej távolsága a tükör aljától $= \\frac{p}{2}$, vagy a híd magassága adott $x$-nél)!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy parabolatükör átmérője $80\\text{ cm}$, mélysége $10\\text{ cm}$. Milyen távolságra kell helyezni a vevőfejet (fókuszt) a tükör legmélyebb pontjától?`,
        options: ['$20\\text{ cm}$', '$40\\text{ cm}$', '$80\\text{ cm}$', '$160\\text{ cm}$'],
        correct: 1,
        feedback: `Tegyük a csúcsot az origóba: $x^2 = 2py$. A perempont $(40; 10)$, innen $40^2 = 2p\\cdot 10 \\implies 2p = 160 \\implies p = 80\\text{ cm}$. A fókusz távolsága $\\frac{p}{2} = 40\\text{ cm}$!`,
      },
      {
        question: `Hány közös pontja van az $x^2 = 4y$ parabolának és az $x^2 + (y - 1)^2 = 1$ körnek?`,
        options: ['$1$', '$2$', '$3$', '$4$'],
        correct: 0,
        feedback: `$4y + y^2 - 2y + 1 = 1 \\iff y^2 + 2y = 0 \\iff y(y + 2) = 0$. Mivel $y = -2 < 0$ nem ad valós $x$-et ($x^2 = 4y \\ge 0$), csak $y = 0 \\implies (0; 0)$ az egyetlen közös pont!`,
      },
      {
        question: `Egy parabolaívű híd fesztávolsága $20\\text{ m}$, legnagyobb magassága (középen) $5\\text{ m}$. Milyen magas a híd a közepétől $6\\text{ m}$-re?`,
        options: ['$2\\text{ m}$', '$3{,}2\\text{ m}$', '$3{,}5\\text{ m}$', '$4\\text{ m}$'],
        correct: 1,
        feedback: `Legyen $y = ax^2 + 5$, a $(10; 0)$ pontból $100a + 5 = 0 \\implies a = -0{,}05$. Ekkor $x = 6$-nál $y = -0{,}05\\cdot 36 + 5 = -1{,}8 + 5 = 3{,}2\\text{ m}$.`,
      },
    ],
  },

  {
    type: 'text',
    body: `**Áttekintő táblázat a parabola egyenleteiről és fő adatairól:**

| Parabola egyenlete | Tengelypont $T$ | Paraméter $p$ | Fókusz $F$ | Vezéregyenes $v$ |
| --- | --- | --- | --- | --- |
| $x^2 = 2py$ ($p > 0$) | $(0; 0)$ | $p$ | $\\left(0;\\; \\frac{p}{2}\\right)$ | $y = -\\frac{p}{2}$ |
| $x^2 = -2py$ ($p > 0$) | $(0; 0)$ | $p$ | $\\left(0;\\; -\\frac{p}{2}\\right)$ | $y = \\frac{p}{2}$ |
| $(x - u)^2 = 2p(y - v)$ | $(u; v)$ | $p$ | $\\left(u;\\; v + \\frac{p}{2}\\right)$ | $y = v - \\frac{p}{2}$ |
| $(x - u)^2 = -2p(y - v)$ | $(u; v)$ | $p$ | $\\left(u;\\; v - \\frac{p}{2}\\right)$ | $y = v + \\frac{p}{2}$ |
| $y = ax^2 + bx + c$ ($a \\neq 0$) | $\\left(-\\frac{b}{2a};\\; c - \\frac{b^2}{4a}\\right)$ | $\\frac{1}{2\\lvert a\\rvert}$ | $\\left(u;\\; v + \\frac{1}{4a}\\right)$ | $y = v - \\frac{1}{4a}$ |`,
  },

  // ── Összefoglaló + link ─────────────────────────────────────
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Ponthalmaz-definíció:** a parabola azon $P$ pontok halmaza, amelyekre $PF = d(P, v)$. A paraméter $p = d(F, v) > 0$, a $T$ tengelypont távolsága $F$-től és $v$-től is $\\frac{p}{2}$.',
      '**Kanonikus és általános alak:** $(x - u)^2 = \\pm 2p(y - v)$, illetve $y = ax^2 + bx + c$, ahol $p = \\frac{1}{2|a|}$ és $u = -\\frac{b}{2a}$. Felfelé nyílónál ($a > 0$) $F$ van felül, lefelé nyílónál ($a < 0$) a $v$ vezéregyenes van felül.',
      '**Parabola és egyenes:** nem függőleges $y = mx + k$ egyenesnél a behelyettesítés utáni másodfokú egyenlet diszkriminánsa dönt ($D > 0$ metsző, $D = 0$ érintő, $D < 0$ külső); függőleges $x = c$ egyenesnek mindig $1$ közös pontja van, de az **nem** érintő.',
      '**Érintő adott $P_0(x_0; y_0)$ pontban:** $y - y_0 = (2ax_0 + b)(x - x_0)$, illetve kanonikusan $x_0 x = p(y + y_0)$ ($x^2 = 2py$ esetén). Külső pontból két érintő húzható ($D = 0$).',
      '**Alkalmazások:** kör–parabola metszésnél ellenőrizd a $2py \\ge 0$ feltételt; parabolatükörben a tengellyel párhuzamos sugarak az $F$ fókuszban gyűlnek össze.',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Most nézd meg a **Kidolgozott feladatok** fülön a 10 lépésenként megoldott példát, az 5 leggyakoribb emelt érettségi hibát és a 3 teljes OH-pontozású vizsgafeladatot!`,
  },
];
