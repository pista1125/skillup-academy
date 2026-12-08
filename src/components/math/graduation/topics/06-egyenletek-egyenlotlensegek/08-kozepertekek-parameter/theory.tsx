import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  FourMeansNumberLine,
  GraphicalParameterSweep,
  MaxAreaRectangleFigure,
  MinPerimeterRectangleFigure,
  ParametricRootSignsTable,
  ReciprocalSumGraph,
  ThalesAmGmProof,
  ThreeVariableAmGmBox,
} from './figures';

const EMELT: GradLevel[] = ['emelt'];

/**
 * 6.8 Közepek közötti egyenlőtlenségek, paraméteres feladatok – ELMÉLET (Tananyag fül, csak emelt szint).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const kozepertekekParameterTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Ez az altéma **kizárólag emelt szintű** érettségi tananyag, és a vizsga egyik legjobban kiszámítható pontszerző területe. A **számtani és mértani közép közötti egyenlőtlenség bizonyítása** önálló **szóbeli érettségi tétel**, az írásbeliben pedig rendszeresen visszatér szélsőérték-feladatokban (gyakran deriválás helyett vagy mellett, tisztább és gyorsabb megoldást adva). A **paraméteres egyenletek és egyenlőtlenségek** szinte minden emelt feladatsorban felbukkannak — 3–5 pontos rövid feladatként vagy 12–16 pontos II. részes elemzésként. A legtöbb pontot két dolog szokta eldönteni: közepeknél az **egyenlőség megvalósulásának ellenőrzése**, paraméteres feladatoknál pedig a **főegyüttható nullává válásának ($a(p) = 0$) külön vizsgálata**.`,
    typicalTasks: [
      'Bizonyítsa be két nemnegatív valós szám számtani és mértani közepe közötti egyenlőtlenséget algebrai és geometriai úton is, és adja meg az egyenlőség feltételét!',
      'Határozza meg a $f(x) = x + \\dfrac{9}{x}$ ($x > 0$) kifejezés legkisebb értékét, valamint egy adott kerületű téglalap maximális területét!',
      'Mely valós $p$ paraméterek esetén van a $(p - 2)x^2 + 2px + p + 3 = 0$ egyenletnek pontosan egy, illetve két különböző pozitív valós megoldása?',
      'Mely valós $m$ értékekre teljesül minden valós $x$ esetén a $(m - 1)x^2 + 2(m - 1)x + 3 > 0$ egyenlőtlenség?',
    ],
  },
  {
    type: 'text',
    body: `Ebben az altémában két, az emelt szintű algebrában szorosan összekapcsolódó eszköztárat sajátítunk el: először a **nevezetes közepek közötti egyenlőtlenségeket** (amelyekkel deriválás nélkül találhatunk pontos minimumokat és maximumokat), majd a **paraméteres egyenletek és egyenlőtlenségek** rendszerszintű vizsgálatát, ahol egy $p$ vagy $m$ paraméter függvényében kell megállapítanunk a megoldások számát, előjelét vagy minden valós $x$-re való teljesülését.`,
  },

  // ── 1. A négy nevezetes közép és sorrendjük ──
  { type: 'section', title: 'A négy nevezetes közép és sorrendjük' },
  {
    type: 'definition',
    term: 'A négy nevezetes közép két pozitív számra',
    body: `Legyen $a > 0$ és $b > 0$ két pozitív valós szám. A négy nevezetes középértékük:

- **Harmonikus közép ($H$):** a reciprokok számtani közepének reciproka:
  $$
  H = \\frac{2}{\\frac{1}{a} + \\frac{1}{b}} = \\frac{2ab}{a + b}
  $$
- **Mértani közép ($G$):** a szorzat négyzetgyöke (már $a, b \\ge 0$ esetén is értelmezett):
  $$
  G = \\sqrt{ab}
  $$
- **Számtani közép ($A$):** az összeg fele (tetszőleges valós számokra értelmezett):
  $$
  A = \\frac{a + b}{2}
  $$
- **Négyzetes közép ($Q$):** a négyzetek számtani közepének négyzetgyöke:
  $$
  Q = \\sqrt{\\frac{a^2 + b^2}{2}}
  $$`,
  },
  {
    type: 'rule',
    title: 'A közepek közötti egyenlőtlenséglánc (H ≤ G ≤ A ≤ Q)',
    body: `Minden $a, b > 0$ pozitív valós számra teljesül az alábbi sorrend:

$$
\\min(a, b) \\le \\frac{2ab}{a + b} \\le \\sqrt{ab} \\le \\frac{a + b}{2} \\le \\sqrt{\\frac{a^2 + b^2}{2}} \\le \\max(a, b).
$$

Röviden: **$H \\le G \\le A \\le Q$**.

A lánc bármely tagja között **egyenlőség pontosan akkor áll fenn, ha $a = b$**. Ha $a \\ne b$, akkor minden egyenlőtlenség **szigorú** ($H < G < A < Q$).`,
  },
  {
    type: 'figure',
    figure: <FourMeansNumberLine />,
    caption: 'Az $a = 2$ és $b = 8$ számok négy nevezetes közepe a számegyenesen: $H = 3{,}2 < G = 4 < A = 5 < Q = \\sqrt{34} \\approx 5{,}83$.',
  },
  {
    type: 'rule',
    title: 'Általánosítás n darab pozitív számra',
    body: `Az $x_1, x_2, \\dots, x_n > 0$ pozitív valós számokra szintén fennáll a $H \\le G \\le A \\le Q$ egyenlőtlenséglánc:

$$
\\frac{n}{\\frac{1}{x_1} + \\dots + \\frac{1}{x_n}} \\le \\sqrt[n]{x_1 x_2 \\cdots x_n} \\le \\frac{x_1 + x_2 + \\dots + x_n}{n} \\le \\sqrt{\\frac{x_1^2 + x_2^2 + \\dots + x_n^2}{n}}.
$$

Egyenlőség itt is **pontosan akkor** áll fenn, ha $x_1 = x_2 = \\dots = x_n$.`,
  },
  {
    type: 'tip',
    title: 'Gyors memória-trükk a sorrendhez: H–G–A–Q',
    body: `Képzeld el a két szélső esetet: $a = 2$ és $b = 8$. A **mértani közép** szép egész: $G = \\sqrt{16} = 4$, a **számtani közép** $A = 5$, a **harmonikus** $H = \\dfrac{32}{10} = 3{,}2$ (közelebb a kisebbhez!), a **négyzetes** $Q = \\sqrt{34} \\approx 5{,}83$ (közelebb a nagyobbhoz!). A négy betű sorrendje: **H ≤ G ≤ A ≤ Q** (és a Függvénytáblázatban is megtalálható!).`,
  },
  {
    type: 'text',
    body: `**Mikor melyik közép jelenik meg a gyakorlatban?**
- A **harmonikus közép** adja meg az **átlagsebességet**, ha két egyenlő útszakaszt $v_1$ és $v_2$ sebességgel teszünk meg: $v_{\\text{átlag}} = \\dfrac{2v_1 v_2}{v_1 + v_2} \\le \\dfrac{v_1 + v_2}{2}$.
- A **mértani közép** adja az **átlagos növekedési faktort** (pl. két egymást követő év kamatlábainál vagy inflációjánál), valamint egy téglalappal egyenlő területű négyzet oldalát ($\\sqrt{ab}$).
- A **számtani közép** az egyszerű átlag (egy téglalappal egyenlő kerületű négyzet oldala: $\\dfrac{a+b}{2}$).
- A **négyzetes közép** statisztikában (szórás) és fizikában (váltakozó áram effektív értéke) fordul elő.`,
  },

  // ── 2. A számtani–mértani egyenlőtlenség bizonyítása ──
  { type: 'section', title: 'A számtani–mértani egyenlőtlenség bizonyítása' },
  {
    type: 'text',
    body: `A **számtani és mértani közép közötti egyenlőtlenség** ($\\sqrt{ab} \\le \\dfrac{a+b}{2}$ minden $a, b \\ge 0$ esetén) az emelt szintű **szóbeli érettségi kötelező bizonyítási tétele**. Mind az algebrai, mind a geometriai bizonyítást érdemes fejből, lépésről lépésre tudni — mindkettő rövid, elegáns és átlátható.`,
  },
  {
    type: 'rule',
    title: 'Algebrai bizonyítás (teljes négyzet nemnegativitása)',
    body: `**Tétel:** Minden $a, b \\ge 0$ valós számra $\\sqrt{ab} \\le \\dfrac{a + b}{2}$, és egyenlőség pontosan $a = b$ esetén teljesül.

**Bizonyítás:** Mivel $a \\ge 0$ és $b \\ge 0$, léteznek a $\\sqrt{a}$ és $\\sqrt{b}$ valós számok. Bármely valós szám négyzete nemnegatív, ezért:

$$
\\left(\\sqrt{a} - \\sqrt{b}\\right)^2 \\ge 0.
$$

Bontsuk fel a négyzetet:

$$
a - 2\\sqrt{ab} + b \\ge 0.
$$

Adjunk hozzá mindkét oldalhoz $2\\sqrt{ab}$-t, majd osszunk $2$-vel:

$$
a + b \\ge 2\\sqrt{ab} \\iff \\frac{a + b}{2} \\ge \\sqrt{ab}.
$$

**Az egyenlőség feltétele:** A kiinduló $\\left(\\sqrt{a} - \\sqrt{b}\\right)^2 = 0$ egyenlet pontosan akkor teljesül, ha $\\sqrt{a} = \\sqrt{b}$, ami $a, b \\ge 0$ mellett ekvivalens az **$a = b$** feltétellel.`,
  },
  {
    type: 'rule',
    title: 'Geometriai bizonyítás (Thálesz-tétel és magasságtétel)',
    body: `Mérjünk fel egy egyenesre egymás mellé egy $a > 0$ ($AT$) és egy $b > 0$ ($TB$) hosszúságú szakaszt, és rajzoljuk meg az $AB = a + b$ átmérőjű félkört!

1. A félkör sugara $r = \\dfrac{a + b}{2}$ (ez a **számtani közép**).
2. A $T$ pontban állítsunk merőlegest az $AB$ átmérőre; ez metssze a félkört a $C$ pontban!
3. A **Thálesz-tétel** szerint az $ACB$ háromszög $C$-nél derékszögű, ezért a **magasságtétel** alapján $m = CT = \\sqrt{a \\cdot b}$ (ez a **mértani közép**).
4. A félkör egyetlen pontja sem kerülhet a sugárnál messzebb az átmérőtől (az $OTC$ derékszögű háromszögben a $CT = m$ befogó nem lehet hosszabb az $OC = r$ átfogónál), tehát:
   $$
   m \\le r \\iff \\sqrt{ab} \\le \\frac{a + b}{2}.
   $$
5. Egyenlőség ($m = r$) pontosan akkor teljesül, ha $T$ egybeesik az $O$ középponttal, azaz **$a = b$**.`,
  },
  {
    type: 'figure',
    figure: <ThalesAmGmProof />,
    caption: 'A Thálesz-félkörös bizonyítás: a $CT = \\sqrt{ab}$ magasság legfeljebb akkora, mint az $OC = \\dfrac{a+b}{2}$ sugár.',
  },
  {
    type: 'tip',
    title: 'Hogyan bizonyítható a H ≤ G és az A ≤ Q egyenlőtlenség is?',
    body: `Ha szóbelin rákérdeznek a többire is:
- **$H \\le G$:** Írd fel a már bizonyított $\\sqrt{xy} \\le \\dfrac{x+y}{2}$ egyenlőtlenséget az $x = \\dfrac{1}{a}$ és $y = \\dfrac{1}{b}$ pozitív számokra, majd vedd mindkét oldal reciprokát (ekkor az egyenlőtlenség megfordul)!
- **$A \\le Q$:** Indulj az $(a - b)^2 \\ge 0$ egyenlőtlenségből! Ebből $a^2 + b^2 \\ge 2ab$. Adj hozzá mindkét oldalhoz $a^2 + b^2$-et: $2(a^2 + b^2) \\ge (a + b)^2$, ossz $4$-gyel, végül vonj négyzetgyököt!`,
  },

  // ── 3. Az egyenlőség feltétele: miért kötelező ellenőrizni? ──
  { type: 'section', title: 'Az egyenlőség feltétele: miért kötelező ellenőrizni?' },
  {
    type: 'text',
    body: `A számtani–mértani egyenlőtlenséggel kapott korlát **csak alsó (vagy felső) becslést** ad. Önmagában az a tény, hogy $f(x) \\ge K$ minden $x$-re, még **nem jelenti azt**, hogy $K$ a függvény minimuma! Minimumról csak akkor beszélhetünk, ha valóban **létezik olyan megengedett $x$**, amelyre az egyenlőség teljesül.`,
  },
  {
    type: 'rule',
    title: 'A szélsőérték-keresés három kötelező feltétele',
    body: `Ha egy $f(x)$ kifejezés minimumát (vagy maximumát) a számtani–mértani egyenlőtlenséggel keresed, **mindhárom lépést** le kell írnod az érettségin:

1. **Pozitivitás (nemnegativitás):** Igazold, hogy a középbe helyettesített tagok nemnegatívak (pozitívak)!
2. **Állandó korlát:** A szorzatból (vagy összegből) ki kell esnie a változónak, hogy konkrét $K$ számot kapj: $f(x) \\ge K$ (vagy $f(x) \\le K$).
3. **Egyenlőség megvalósulása:** Oldd meg a tagok egyenlőségéből adódó egyenletet! Ha van az értelmezési tartományba eső $x_0$ megoldás, akkor $K$ valóban a minimum (maximum), és meg is kaptad a szélsőérték helyét. Ha **nincs** ilyen $x_0$, akkor $K$ **nem** a szélsőérték!`,
  },
  {
    type: 'tip',
    title: 'Klasszikus csapda: miért NEM 2 az (x² + 4) + 1/(x² + 4) minimuma?',
    body: `Mivel $t = x^2 + 4 > 0$, igaz, hogy $t + \\dfrac{1}{t} \\ge 2$. De mikor állna fenn az egyenlőség? Akkor, ha $t = \\dfrac{1}{t} \\implies t = 1$, vagyis $x^2 + 4 = 1 \\implies x^2 = -3$, aminek **nincs valós megoldása**! Mivel $t = x^2 + 4 \\ge 4$, és a $t + \\dfrac{1}{t}$ függvény $t \\ge 1$-re szigorúan növekvő, a valódi minimum $t = 4$-nél (azaz $x = 0$-nál) van, és értéke $4 + \\dfrac{1}{4} = 4{,}25$ (nem $2$!).`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Mennyi a $3$ és a $12$ számtani, illetve mértani közepe?',
        options: ['$A = 7{,}5$ és $G = 6$', '$A = 6$ és $G = 7{,}5$', '$A = 7{,}5$ és $G = 4{,}8$', '$A = 9$ és $G = 6$'],
        correct: 0,
        feedback: 'Helyes! $A = \\dfrac{3 + 12}{2} = 7{,}5$ és $G = \\sqrt{3 \\cdot 12} = \\sqrt{36} = 6$, valóban $G < A$.',
      },
      {
        question: 'Alkalmazható-e közvetlenül a $\\dfrac{a+b}{2} \\ge \\sqrt{ab}$ egyenlőtlenség az $a = -2,\\ b = -8$ számokra?',
        options: [
          'Igen, mert $ab = 16 > 0$, így $\\sqrt{ab} = 4$',
          'Nem, mert a számtani közép $-5 < 4$, az egyenlőtlenség csak $a, b \\ge 0$ esetén igaz',
          'Igen, ha $a = b$',
          'Csak akkor, ha $a + b > 0$',
        ],
        correct: 1,
        feedback: 'Pontos! A számtani–mértani egyenlőtlenség feltétele, hogy $a \\ge 0$ és $b \\ge 0$. Negatív számoknál a számtani közép negatív, míg $\\sqrt{ab} > 0$, így az egyenlőtlenség megbukik!',
      },
      {
        question: 'Az $x^2 + 2 + \\dfrac{1}{x^2 + 2}$ kifejezésre $t = x^2 + 2$ jelöléssel $t + \\dfrac{1}{t} \\ge 2$. Mi a kifejezés valódi minimuma a valós számok halmazán?',
        options: ['$2$', '$2{,}5$', '$3$', '$1$'],
        correct: 1,
        feedback: 'Remek! Egyenlőség $t = 1$-nél lenne, de $t = x^2 + 2 \\ge 2$, így $t = 1$ nem valósul meg. A $t + \\dfrac{1}{t}$ függvény $t \\ge 1$-re növekvő, ezért a minimum $t = 2$-nél ($x = 0$) van: $2 + \\dfrac{1}{2} = 2{,}5$.',
      },
    ],
  },

  // ── 4. Szélsőérték-feladatok számtani–mértani egyenlőtlenséggel ──
  { type: 'section', title: 'Szélsőérték-feladatok számtani–mértani egyenlőtlenséggel' },
  {
    type: 'text',
    body: `A számtani–mértani egyenlőtlenség két fő szélsőérték-típusra ad azonnali, elegáns megoldást:
- **Adott összeg → maximális szorzat** (például állandó kerületű téglalap maximális területe),
- **Adott szorzat → minimális összeg** (például állandó területű téglalap minimális kerülete).`,
  },
  {
    type: 'rule',
    title: 'Két alaptétel szélsőérték-feladatokhoz',
    body: `Legyen $a, b > 0$:
1. **Ha $a + b = S$ állandó**, akkor a szorzat felülről korlátos:
   $$
   ab \\le \\left(\\frac{a + b}{2}\\right)^2 = \\frac{S^2}{4},
   $$
   és a **maximumot** pontosan $a = b = \\dfrac{S}{2}$ esetén veszi fel.
2. **Ha $a \\cdot b = P$ állandó**, akkor az összeg alulról korlátos:
   $$
   a + b \\ge 2\\sqrt{ab} = 2\\sqrt{P},
   $$
   és a **minimumot** pontosan $a = b = \\sqrt{P}$ esetén veszi fel.`,
  },
  {
    type: 'figure',
    figure: <MaxAreaRectangleFigure />,
    caption: 'Adott $K = 24$ kerületű téglalapok közül a négyzet ($6 \\times 6$) területe a legnagyobb ($T = 36$).',
  },
  {
    type: 'figure',
    figure: <MinPerimeterRectangleFigure />,
    caption: 'Adott $T = 36$ területű téglalapok közül a négyzet ($6 \\times 6$) kerülete a legkisebb ($K = 24$).',
  },
  {
    type: 'tip',
    title: 'Téglalapnál a „súlyozott” oldalak trükkje (pl. fal melletti kerítés)',
    body: `Ha egy téglalap alakú kertet egyik oldalán fal határol, és csak 3 oldalt kerítünk be $L$ méter kerítéssel ($a + 2b = L$), akkor a $T = ab$ terület maximalizálásához ne $a$-ra és $b$-re, hanem **$a$-ra és $2b$-re** írd fel a számtani–mértani egyenlőtlenséget! Így $\\sqrt{a \\cdot 2b} \\le \\dfrac{a + 2b}{2} = \\dfrac{L}{2}$, innen $2ab \\le \\dfrac{L^2}{4} \\implies T \\le \\dfrac{L^2}{8}$, egyenlőség pedig **$a = 2b$** esetén van (nem négyzet!).`,
  },

  // ── 5. A reciprok-összeg és többváltozós, súlyozott esetek ──
  { type: 'section', title: 'A reciprok-összeg és többváltozós, súlyozott esetek' },
  {
    type: 'rule',
    title: 'Pozitív szám és reciprokának összege',
    body: `Minden $x > 0$ valós számra teljesül:

$$
x + \\frac{1}{x} \\ge 2\\sqrt{x \\cdot \\frac{1}{x}} = 2,
$$

és egyenlőség pontosan **$x = 1$** esetén áll fenn.

Általánosabban, minden $a, b > 0$ állandóra és $x > 0$-ra:

$$
ax + \\frac{b}{x} \\ge 2\\sqrt{ax \\cdot \\frac{b}{x}} = 2\\sqrt{ab},
$$

és a minimumot **$ax = \\dfrac{b}{x} \\iff x = \\sqrt{\\dfrac{b}{a}}$** helyen veszi fel. (Negatív $x < 0$ esetén a $-x > 0$ helyettesítéssel $x + \\dfrac{1}{x} \\le -2$, maximuma $-2$ az $x = -1$ helyen!)`,
  },
  {
    type: 'figure',
    figure: <ReciprocalSumGraph />,
    caption: 'Az $f(x) = x + \\dfrac{1}{x}$ ($x > 0$) függvény grafikonja: a minimumpont $(1;\\ 2)$, az $x = 1$ helyen a két tag egyenlő.',
  },
  {
    type: 'rule',
    title: 'Szétszedés (súlyozás) és háromváltozós számtani–mértani közép',
    body: `Gyakran a szorzat csak akkor lesz állandó, ha az egyik tagot **egyenlő részekre bontjuk**, és a **3-változós** egyenlőtlenséget használjuk ($u, v, w > 0$):

$$
\\frac{u + v + w}{3} \\ge \\sqrt[3]{u \\cdot v \\cdot w}, \\qquad \\text{egyenlőség: } u = v = w.
$$

**Példa szétszedésre:** Keressük $x^2 + \\dfrac{16}{x}$ ($x > 0$) minimumát! Két tag szorzata $16x$ lenne (nem állandó!). Bontsuk a $\\dfrac{16}{x}$-et két egyenlő részre:

$$
x^2 + \\frac{8}{x} + \\frac{8}{x} \\ge 3\\sqrt[3]{x^2 \\cdot \\frac{8}{x} \\cdot \\frac{8}{x}} = 3\\sqrt[3]{64} = 12.
$$

Egyenlőség: $x^2 = \\dfrac{8}{x} \\implies x^3 = 8 \\implies x = 2$. A minimum valóban $12$!`,
  },
  {
    type: 'figure',
    figure: <ThreeVariableAmGmBox />,
    caption: 'Háromváltozós számtani–mértani egyenlőtlenség térgeometriában: adott $V = 64$ térfogatú zárt dobozok közül a $4 \\times 4 \\times 4$-es kocka felszíne minimális ($A = 96$).',
  },
  {
    type: 'rule',
    title: 'Hasznos algebrai következmények pozitív számokra',
    body: `Az emelt érettségin gyakran szerepelnek az alábbi, közvetlenül a számtani–mértani (vagy harmonikus–számtani) egyenlőtlenségből következő becslések ($a, b, c > 0$):

1. **Szorzat-becslés reciprokokkal:**
   $$
   (a + b)\\left(\\frac{1}{a} + \\frac{1}{b}\\right) = 2 + \\frac{a}{b} + \\frac{b}{a} \\ge 2 + 2 = 4,
   $$
   és három változóra $(a + b + c)\\left(\\dfrac{1}{a} + \\dfrac{1}{b} + \\dfrac{1}{c}\\right) \\ge 9$.
2. **Négyzetösszeg-becslés:**
   $$
   a^2 + b^2 \\ge 2ab \\qquad \\text{és} \\qquad a^2 + b^2 \\ge \\frac{(a + b)^2}{2}.
   $$
3. **Középpontos szorzat ($a + b$ adott):** ha két pozitív szám összege állandó, négyzetük összege akkor **minimális**, szorzatuk pedig akkor **maximális**, ha a két szám egyenlő.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Mennyi az $f(x) = 4x + \\dfrac{9}{x}$ ($x > 0$) kifejezés legkisebb értéke?',
        options: ['$6$', '$12$', '$13$', '$36$'],
        correct: 1,
        feedback: 'Helyes! $4x + \\dfrac{9}{x} \\ge 2\\sqrt{4x \\cdot \\dfrac{9}{x}} = 2\\sqrt{36} = 12$. Egyenlőség: $4x = \\dfrac{9}{x} \\Rightarrow x = \\dfrac{3}{2} > 0$, tehát a minimum $12$.',
      },
      {
        question: 'Egy téglalap területe $100\\ \\text{cm}^2$. Mennyi a legkisebb lehetséges kerülete?',
        options: ['$20\\ \\text{cm}$', '$40\\ \\text{cm}$', '$50\\ \\text{cm}$', '$25\\ \\text{cm}$'],
        correct: 1,
        feedback: 'Pontos! $K = 2(a + b) \\ge 4\\sqrt{ab} = 4\\sqrt{100} = 40\\ \\text{cm}$, és ezt $a = b = 10\\ \\text{cm}$ (négyzet) esetén veszi fel.',
      },
      {
        question: 'Mennyi az $x + y + z$ összeg minimuma, ha $x, y, z > 0$ és $xyz = 27$?',
        options: ['$3$', '$6$', '$9$', '$27$'],
        correct: 2,
        feedback: 'Szuper! A 3-változós számtani–mértani egyenlőtlenség szerint $x + y + z \\ge 3\\sqrt[3]{xyz} = 3 \\cdot 3 = 9$, és egyenlőség $x = y = z = 3$ esetén teljesül.',
      },
    ],
  },

  // ── 6. Paraméteres egyenletek: a főegyüttható nullává válása ──
  { type: 'section', title: 'Paraméteres egyenletek: a főegyüttható nullává válása' },
  {
    type: 'definition',
    term: 'Paraméteres egyenlet és diszkusszió',
    body: `**Paraméteres egyenletben** az ismeretlen ($x$) mellett egy vagy több betűvel jelölt állandó (**paraméter**, pl. $p, m, k \\in \\mathbb{R}$) is szerepel. Az egyenlet **diszkussziója** azt jelenti, hogy a paraméter lehetséges értékei szerint szétválasztjuk az eseteket, és megadjuk a megoldások számát, tulajdonságait vagy magukat a megoldásokat.`,
  },
  {
    type: 'rule',
    title: 'Első lépés MINDIG: vizsgáld meg a főegyüttható = 0 esetet!',
    body: `1. **Elsőfokú paraméteres egyenletnél** — $A(p) \\cdot x = B(p)$:
   - Ha $A(p) \\ne 0$: **pontosan egy** megoldás van: $x = \\dfrac{B(p)}{A(p)}$.
   - Ha $A(p) = 0$ és $B(p) = 0$: **$0 \\cdot x = 0$**, vagyis **minden valós szám** megoldás (azonosság).
   - Ha $A(p) = 0$ és $B(p) \\ne 0$: **$0 \\cdot x = B(p)$**, vagyis **nincs megoldás** ($M = \\emptyset$).

2. **Másodfokúnak tűnő paraméteres egyenletnél** — $a(p)x^2 + b(p)x + c(p) = 0$:
   - **1. eset: $a(p) = 0$!** Ilyenkor az egyenlet **nem másodfokú**, hanem elsőfokú (vagy konstans)! Helyettesítsd vissza a kapott $p$ értéket az eredeti egyenletbe, és nézd meg, hány megoldást ad! (Gyakran pont ez ad egy plusz „pontosan egy megoldás” esetet!)
   - **2. eset: $a(p) \\ne 0$!** Csak ekkor másodfokú az egyenlet, és csak ekkor használhatod a diszkriminánst és a Viète-formulákat.`,
  },
  {
    type: 'tip',
    title: 'Soha ne írd fel a diszkriminánst, mielőtt megvizsgáltad az a(p) = 0 esetet!',
    body: `Az emelt érettségin a leggyakoribb 1–2 pontos hiba, amikor a feladat „*mely $p$-re van pontosan egy valós megoldása a $(p - 1)x^2 + 2px + p + 2 = 0$ egyenletnek*” kérdésnél a vizsgázó rögtön $D = 0$-t old meg, és elfelejti a $p = 1$ esetet! Pedig $p = 1$-re az egyenlet $2x + 3 = 0$, amelynek **szintén pontosan egy** megoldása van ($x = -1{,}5$).`,
  },

  // ── 7. Paraméteres másodfokú egyenlet: gyökök száma ──
  { type: 'section', title: 'Paraméteres másodfokú egyenlet: gyökök száma' },
  {
    type: 'rule',
    title: 'Megoldások száma a diszkrimináns alapján (a(p) ≠ 0 esetén)',
    body: `Ha $a(p) \\ne 0$, akkor az $a(p)x^2 + b(p)x + c(p) = 0$ egyenlet valóban másodfokú, és a $D(p) = b(p)^2 - 4a(p)c(p)$ diszkrimináns dönti el a valós gyökök számát:

- **$D(p) > 0$:** pontosan **két különböző** valós gyök.
- **$D(p) = 0$:** pontosan **egy** (kétszeres) valós gyök.
- **$D(p) < 0$:** **nincs** valós gyök.
- **$D(p) \\ge 0$:** **van legalább egy** valós gyök (egy vagy kettő).

Ha a főegyüttható $a(p)$ is függ a paramétertől, a végső válaszban **egyesítsd** az $a(p) = 0$ esetből és az $a(p) \\ne 0$ esetből nyert $p$ értékeket!`,
  },
  {
    type: 'tip',
    title: 'Olvasd el szó szerint: „két gyök” vs. „két különböző gyök”!',
    body: `Az érettségi feladatokban a pontos megfogalmazás döntő:
- **„két különböző valós gyök”** $\\implies$ szigorúan $D > 0$;
- **„van valós megoldása”** vagy **„két (nem feltétlenül különböző) valós gyök”** $\\implies$ $D \\ge 0$;
- **„legfeljebb egy valós gyök”** $\\implies$ $D \\le 0$ (plusz az $a(p) = 0$ eset, ha ott 0 vagy 1 gyök van!).`,
  },

  // ── 8. Gyökök előjele paraméterrel és Viète-formulákkal ──
  { type: 'section', title: 'Gyökök előjele paraméterrel és Viète-formulákkal' },
  {
    type: 'rule',
    title: 'A gyökök előjelének feltételrendszere (a(p) ≠ 0)',
    body: `Az $ax^2 + bx + c = 0$ ($a \\ne 0$) egyenlet gyökeinek előjelét a diszkrimináns és a Viète-formulák ($x_1 + x_2 = -\\dfrac{b}{a}$, $x_1 x_2 = \\dfrac{c}{a}$) együttesen határozzák meg:

1. **Két különböző pozitív gyök ($x_1 > 0,\\ x_2 > 0,\\ x_1 \\ne x_2$):**
   $$
   D > 0 \\quad \\text{és} \\quad x_1 + x_2 > 0 \\quad \\text{és} \\quad x_1 x_2 > 0.
   $$
   *(Ha a „különböző” szó nem szerepel, akkor $D \\ge 0$!)*

2. **Két különböző negatív gyök ($x_1 < 0,\\ x_2 < 0,\\ x_1 \\ne x_2$):**
   $$
   D > 0 \\quad \\text{és} \\quad x_1 + x_2 < 0 \\quad \\text{és} \\quad x_1 x_2 > 0.
   $$

3. **Két ellentétes előjelű gyök ($x_1 < 0 < x_2$):**
   $$
   x_1 x_2 = \\frac{c}{a} < 0.
   $$
   *(Itt a $D > 0$ **automatikusan teljesül**, mert $\\dfrac{c}{a} < 0 \\implies ac < 0 \\implies D = b^2 - 4ac > 0$!)*

4. **Az egyik gyök $0$:** $c = 0$ (ekkor $x_1 x_2 = 0$, a másik gyök $-\\dfrac{b}{a}$).`,
  },
  {
    type: 'figure',
    figure: <ParametricRootSignsTable />,
    caption: 'A gyökelőjel-vizsgálat összefoglaló feltételtáblázata: két azonos előjelű gyöknél a $D > 0$ (vagy $D \\ge 0$) feltétel elengedhetetlen!',
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Mely valós $p$ értékekre van a $(p - 3)x^2 + 4x + 2 = 0$ egyenletnek pontosan egy valós megoldása?',
        options: ['Csak $p = 5$', 'Csak $p = 3$', '$p = 3$ vagy $p = 5$', '$p = 3$ vagy $p = 1$'],
        correct: 2,
        feedback: 'Helyes! 1. Ha $p = 3$, akkor $4x + 2 = 0 \\Rightarrow x = -0{,}5$ (1 megoldás!). 2. Ha $p \\ne 3$, akkor $D = 16 - 8(p - 3) = 40 - 8p = 0 \\Rightarrow p = 5$. Tehát $p \\in \\{3;\\ 5\\}$.',
      },
      {
        question: 'Mi a szükséges és elégséges feltétele annak, hogy az $x^2 + bx + c = 0$ egyenletnek két ellentétes előjelű valós gyöke legyen?',
        options: ['$b < 0$ és $c < 0$', '$c < 0$', '$D > 0$ és $b > 0$', '$c > 0$ és $b < 0$'],
        correct: 1,
        feedback: 'Pontos! Két ellentétes előjelű gyök pontosan akkor létezik, ha $x_1 x_2 = c < 0$; ekkor $D = b^2 - 4c > 0$ automatikusan teljesül.',
      },
      {
        question: 'Mely valós $m$ értékekre van az $x^2 - 6x + m = 0$ egyenletnek két különböző pozitív valós gyöke?',
        options: ['$m > 0$', '$m < 9$', '$0 < m < 9$', '$0 < m \\le 9$'],
        correct: 2,
        feedback: 'Remek! $D = 36 - 4m > 0 \\Rightarrow m < 9$; $x_1 + x_2 = 6 > 0$ (mindig igaz); $x_1 x_2 = m > 0$. A metszet: $0 < m < 9$.',
      },
    ],
  },

  // ── 9. Paraméteres egyenlőtlenségek: minden valós x-re teljesül ──
  { type: 'section', title: 'Paraméteres egyenlőtlenségek: minden valós x-re teljesül' },
  {
    type: 'definition',
    term: 'Minden valós számra pozitív vagy negatív másodfokú kifejezés',
    body: `Egy $f(x) = ax^2 + bx + c$ ($a \\ne 0$) másodfokú polinom **minden valós $x$-re pozitív** (pozitív definit), ha grafikonja (parabolája) teljes egészében az $x$-tengely fölött halad, azaz felfelé nyílik ($a > 0$) és nincs valós zérushelye ($D < 0$). Hasonlóan **minden valós $x$-re negatív** (negatív definit), ha lefelé nyílik ($a < 0$) és nincs valós zérushelye ($D < 0$).`,
  },
  {
    type: 'text',
    body: `Az emelt érettségi egyik kedvenc típusa, amikor egy paraméteres másodfokú egyenlőtlenségről azt kérdezik: **„mely $p$ paraméterek esetén teljesül minden valós $x$-re?”** Ennek geometriai jelentése egyszerű: a parabola teljes egészében az $x$-tengely **fölött** (vagy **alatt**) helyezkedik el.`,
  },
  {
    type: 'rule',
    title: 'Mikor teljesül egy másodfokú egyenlőtlenség minden valós x-re?',
    body: `Az $ax^2 + bx + c$ ($a \\ne 0$) másodfokú kifejezés pontosan akkor őrzi meg az előjelét minden $x \\in \\mathbb{R}$ esetén, ha a parabolának nincs két metszéspontja az $x$-tengellyel:

- **$ax^2 + bx + c > 0$ minden $x \\in \\mathbb{R}$-re** $\\iff$ **$a > 0$ és $D < 0$** (felfelé nyíló parabola, nem éri el az $x$-tengelyt).
- **$ax^2 + bx + c \\ge 0$ minden $x \\in \\mathbb{R}$-re** $\\iff$ **$a > 0$ és $D \\le 0$** (felfelé nyíló, legfeljebb érinti az $x$-tengelyt).
- **$ax^2 + bx + c < 0$ minden $x \\in \\mathbb{R}$-re** $\\iff$ **$a < 0$ és $D < 0$** (lefelé nyíló parabola, végig az $x$-tengely alatt).
- **$ax^2 + bx + c \\le 0$ minden $x \\in \\mathbb{R}$-re** $\\iff$ **$a < 0$ és $D \\le 0$** (lefelé nyíló, legfeljebb érinti az $x$-tengelyt).

**Ne feledd:** ha $a = a(p)$ függ a paramétertől, az **$a(p) = 0$ esetet mindig külön ellenőrizd**! Ha $a(p) = 0$ és $b(p) = 0$, akkor egy konstans egyenlőtlenség marad (pl. $3 > 0$), ami szintén teljesül minden valós $x$-re!`,
  },
  {
    type: 'tip',
    title: 'Soha ne keverd össze: D < 0 a szigorúhoz, és az a előjele is KÖTELEZŐ!',
    body: `Ha csak $D < 0$-t írsz fel, az $a < 0$ esetben a parabola végig **negatív** lesz — pontosan az ellenkezője annak, mint amit $ax^2 + bx + c > 0$-nál kért a feladat! Rajzolj magadnak a margóra egy pici felfelé vagy lefelé nyíló parabolát az $x$-tengely fölött/alatt, és 2 másodperc alatt biztosra mész.`,
  },

  // ── 10. Grafikus paramétervizsgálat: az f(x) = p módszer ──
  { type: 'section', title: 'Grafikus paramétervizsgálat: az f(x) = p módszer' },
  {
    type: 'text',
    body: `Sok paraméteres egyenlet (különösen abszolútértékes, gyökös vagy törtes egyenletek) algebrailag nehézkes lenne, de **grafikusan egyetlen pillantással megoldható**, ha a paramétert elkülönítjük az egyik oldalra: $f(x) = p$.`,
  },
  {
    type: 'rule',
    title: 'A grafikus paramétervizsgálat 3 lépése',
    body: `1. **Elkülönítés:** Rendezd az egyenletet $f(x) = p$ alakra (ahol a bal oldal már nem tartalmazza a $p$ paramétert)!
2. **Ábrázolás:** Rajzold fel az $y = f(x)$ függvény grafikonját, és jelöld meg rajta a **szélsőértékeket, töréspontokat, végpontokat és aszimptotákat**!
3. **Vízszintes egyenes mozgatása:** Az $f(x) = p$ egyenlet valós megoldásainak száma megegyezik az $y = f(x)$ görbe és az $y = p$ **vízszintes egyenes metszéspontjainak számával**. Mozgasd végig fejben az $y = p$ egyenest $-\\infty$-től $+\\infty$-ig, és írd le az összes kritikus $p$ érték közötti tartományt!`,
  },
  {
    type: 'figure',
    figure: <GraphicalParameterSweep />,
    caption: 'Az $|x^2 - 4| = p$ egyenlet megoldásszáma az $y = p$ vízszintes egyenes metszéspontjai alapján: $0$, $2$, $4$, $3$, majd ismét $2$ megoldás.',
  },
  {
    type: 'tip',
    title: 'Több gyök elválasztása grafikonnal (pl. gyökök száma adott intervallumon)',
    body: `Ha azt kérdezik, hány **pozitív** gyöke van az $f(x) = p$ egyenletnek, egyszerűen csak az $y$-tengelytől **jobbra** eső metszéspontokat számold meg! Ugyanez működik bármely $[a;\\ b]$ intervallumra is: csak az adott sávon belüli metszéspontok számítanak.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Mely valós $p$ értékekre teljesül minden valós $x$ esetén az $x^2 - 4x + p > 0$ egyenlőtlenség?',
        options: ['$p > 4$', '$p \\ge 4$', '$p < 4$', '$p > 0$'],
        correct: 0,
        feedback: 'Helyes! A főegyüttható $a = 1 > 0$, így a szigorú $> 0$ feltételhez $D = 16 - 4p < 0 \\implies p > 4$ szükséges és elégséges.',
      },
      {
        question: 'Hány valós megoldása van az $|x^2 - 4| = p$ egyenletnek, ha $p = 4$?',
        options: ['$2$', '$3$', '$4$', '$1$'],
        correct: 1,
        feedback: 'Pontos! $x^2 - 4 = 4 \\Rightarrow x = \\pm\\sqrt{8}$ (2 gyök), és $x^2 - 4 = -4 \\Rightarrow x = 0$ (1 gyök), összesen $3$ valós megoldás.',
      },
      {
        question: 'Mely valós $m$ értékre teljesül minden valós $x$ esetén az $(m - 2)x^2 + 2(m - 2)x + 5 > 0$ egyenlőtlenség?',
        options: ['$2 < m < 7$', '$2 \\le m < 7$', '$m > 2$', '$m < 7$'],
        correct: 1,
        feedback: 'Remek! 1. Ha $m = 2$, akkor $5 > 0$ minden $x$-re igaz ($m = 2$ jó!). 2. Ha $m > 2$, akkor $D = 4(m - 2)^2 - 20(m - 2) = 4(m - 2)(m - 7) < 0 \\Rightarrow 2 < m < 7$. Egyesítve: $2 \\le m < 7$.',
      },
    ],
  },

  // ── Összefoglalás ──
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Négy nevezetes közép ($a, b > 0$):** $H = \\dfrac{2ab}{a+b} \\le G = \\sqrt{ab} \\le A = \\dfrac{a+b}{2} \\le Q = \\sqrt{\\dfrac{a^2+b^2}{2}}$, egyenlőség pontosan $a = b$ esetén.',
      '**Szóbeli tétel bizonyítása:** algebrailag $\\left(\\sqrt{a} - \\sqrt{b}\\right)^2 \\ge 0$; geometriailag Thálesz-félkörön a $m = \\sqrt{ab}$ magasság $\\le$ az $r = \\dfrac{a+b}{2}$ sugár.',
      '**Szélsőérték-keresés közepekkel:** mindig igazold a **pozitivitást**, az **állandó korlátot** és az **egyenlőség megvalósulását**! Adott összeg $\\to$ max szorzat; adott szorzat $\\to$ min összeg; $x + \\dfrac{1}{x} \\ge 2$ ($x > 0$).',
      '**Paraméteres egyenletek:** **első lépés mindig az $a(p) = 0$ (lineáris/konstans) eset**, csak utána jöhet $a(p) \\ne 0$ mellett a diszkrimináns ($D > 0,\\ = 0,\\ < 0$).',
      '**Gyökök előjele ($a \\ne 0$):** két különböző pozitív gyök $\\iff D > 0,\\ x_1+x_2 > 0,\\ x_1x_2 > 0$; két különböző negatív $\\iff D > 0,\\ x_1+x_2 < 0,\\ x_1x_2 > 0$; ellentétes előjelű $\\iff x_1x_2 < 0$.',
      '**Minden valós $x$-re teljesülő egyenlőtlenség:** $ax^2+bx+c > 0 \\iff a > 0$ és $D < 0$ (plusz az $a(p) = 0$ konstans eset külön ellenőrzése!).',
      '**Grafikus paramétervizsgálat:** rendezd $f(x) = p$ alakra, és számold meg az $y = f(x)$ görbe és az $y = p$ vízszintes egyenes metszéspontjait!',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Most nézd meg a **Kidolgozott feladatok** fülön a 10 lépésenként megoldott példát, az 5 tipikus vizsgahibát és a 3 teljes pontozású emelt szintű érettségi feladatot!',
  },
];
