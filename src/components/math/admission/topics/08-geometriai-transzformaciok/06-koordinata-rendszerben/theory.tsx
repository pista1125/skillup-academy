import type { LessonBlock } from '../../../types';
import {
  CoordAxesReflectionFigure,
  CoordMirrorLineFigure,
  CoordPolygonTransformFigure,
  CoordRotationFigure,
  CoordTranslationFigure,
} from './figures';

/**
 * 8.6 Transzformációk a koordináta-rendszerben – ELMÉLET (8. osztály / '9-osztaly').
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const koordinataTranszfTheory: LessonBlock[] = [
  {
    type: 'text',
    body: `A **6.2-es és 6.3-as altémákban** már begyakoroltad a pontok ábrázolását, a tengelyekre és az origóra való ponttükrözést, valamint a rácssokszögek kezelését. Most mindezt összekapcsoljuk a **8. témakör** geometriai transzformációival: megnézzük, hogyan írhatók le pontos **koordinátaszabályokkal** a tükrözések (tengelypárhuzamos egyenesekre és tetszőleges középpontra is), a **vektoros eltolás**, a **$90^\\circ$-os és $180^\\circ$-os forgatás**, valamint hogyan készül el hibátlanul egy **egész sokszög képe** a 8. osztályos felvételi **5. feladatában**.`,
  },

  // ── 1. Tengelyes és origóra vonatkozó tükrözés ──────────────
  { type: 'section', title: 'Tengelyes és origóra vonatkozó tükrözés' },
  {
    type: 'text',
    body: `A koordináta-rendszerben a tükrözések nemcsak rajzolással, hanem villámgyors **számpár-szabályokkal** is elvégezhetők. Először ismételjük át a három alapesetet, majd bővítsük ki tetszőleges függőleges ($x = a$) és vízszintes ($y = b$) tükörtengelyre, illetve $C(a; b)$ középpontra!`,
  },
  {
    type: 'figure',
    figure: (
      <CoordAxesReflectionFigure
        px={3}
        py={2}
        mode="all"
        xMax={4}
        yMax={3}
        title="A P(3; 2) pont tükörképei a tengelyekre és az origóra"
        ariaLabel="A P(3; 2) pont tükörképei az x-tengelyre, az y-tengelyre és az origóra"
      />
    ),
    caption:
      'Az x-tengelyre tükrözés az y-t, az y-tengelyre tükrözés az x-et, az origóra tükrözés mindkét koordinátát ellentettjére fordítja.',
  },
  {
    type: 'rule',
    title: 'Tükrözések a tengelyekre, az origóra és tengelypárhuzamos egyenesekre',
    body: `Legyen a kiindulási pont $P(x; y)$:

| Transzformáció | Mi marad változatlan? | Koordinátaszabály | Példa: $P(3; -2)$ képe |
|---|---|---|---|
| **Tükrözés az $x$-tengelyre** | az $x$-koordináta | $(x; y) \\mapsto (x; -y)$ | $P_x(3; 2)$ |
| **Tükrözés az $y$-tengelyre** | az $y$-koordináta | $(x; y) \\mapsto (-x; y)$ | $P_y(-3; -2)$ |
| **Tükrözés az origóra** | egyik sem (csak az origó fix) | $(x; y) \\mapsto (-x; -y)$ | $P_O(-3; 2)$ |
| **Tükrözés az $x = a$ egyenesre** | az $y$-koordináta | $(x; y) \\mapsto (2a - x; y)$ | $x = 1$-re: $(-1; -2)$ |
| **Tükrözés az $y = b$ egyenesre** | az $x$-koordináta | $(x; y) \\mapsto (x; 2b - y)$ | $y = 1$-re: $(3; 4)$ |
| **Középpontos tükrözés $C(a; b)$-re** | csak a $C$ középpont | $(x; y) \\mapsto (2a - x; 2b - y)$ | $C(1; 1)$-re: $(-1; 4)$ |`,
  },
  {
    type: 'definition',
    term: 'Tengelytávolság-módszer az x = a és y = b egyeneseknél',
    body: `A $(2a - x; y)$ képletet nem szükséges bemagolnod, mert ugyanazt jelenti, mint a **felezőponti tulajdonság**: a $t: x = a$ tükörtengely pontosan **félúton** van $P(x; y)$ és $P'(x'; y)$ között!

- Ha $P$ az $x = a$ egyenestől balra van $d$ egységre, akkor $P'$ tőle **jobbra** lesz $d$ egységre: $x' = a + d$ (vagy általánosan $x' = 2a - x$).
- Ugyanígy **középpontos tükrözésnél** a $C(a; b)$ középpont felezi a $PP'$ szakaszt: $a = \\frac{x + x'}{2}$ és $b = \\frac{y + y'}{2}$, amiből $x' = 2a - x$, $y' = 2b - y$.`,
  },
  {
    type: 'figure',
    figure: (
      <CoordMirrorLineFigure
        px={-1}
        py={2}
        mirrorKind="vertical"
        mirrorValue={2}
        xMin={-3}
        xMax={6}
        yMin={-1}
        yMax={4}
        title="Tükrözés a t: x = 2 egyenesre"
        ariaLabel="A P(-1; 2) pont tükrözése az x = 2 függőleges egyenesre P'(5; 2) pontba"
      />
    ),
    caption:
      'A P(-1; 2) pont 3 egységre van balra az x = 2 egyenestől, ezért a P\'(5; 2) tükörképe 3 egységre van tőle jobbra, azonos y = 2 magasságban.',
  },
  {
    type: 'mistake',
    title: 'Összekeveri az x = a és az y = b tükörtengely irányát',
    wrong: `„Az $x = 2$ egyenesre való tükrözésnél az $x$ tengellyel párhuzamosan tükrözök.”`,
    why: `Az $x = 2$ egyenlet azt jelenti, hogy a vonal minden pontjának az első koordinátája $2$ — tehát ez egy **függőleges** egyenes (párhuzamos az $y$-tengellyel!). Így az $y$-koordináta marad változatlan, és az $x$ változik.`,
    right: `Az $x = a$ egyenes **függőleges** (az $x$-et tükrözi, $y$ marad); az $y = b$ egyenes **vízszintes** (az $y$-t tükrözi, $x$ marad).`,
  },

  // ── 2. Eltolás vektorral a koordináta-rendszerben ──────────
  { type: 'section', title: 'Eltolás vektorral a koordináta-rendszerben' },
  {
    type: 'definition',
    term: 'Eltolásvektor koordinátái',
    body: `A koordináta-rendszerben az eltolást a $\\vec{v}(v_x; v_y)$ **eltolásvektor** adja meg:
- $v_x$ az $x$-irányú elmozdulás ($v_x > 0$ esetén **jobbra**, $v_x < 0$ esetén **balra**),
- $v_y$ az $y$-irányú elmozdulás ($v_y > 0$ esetén **felfelé**, $v_y < 0$ esetén **lefelé**).`,
  },
  {
    type: 'rule',
    title: 'Az eltolás koordinátaszabálya és az eltolásvektor kiszámítása',
    body: `1. **Előre (kép kiszámítása):** ha a $P(x; y)$ pontot eltoljuk a $\\vec{v}(v_x; v_y)$ vektorral, a kapott kép:
   $$
   P'(x + v_x;\\ y + v_y)
   $$
2. **Vektor leolvasása két pontból:** ha az $A(x_A; y_A)$ pont képe az $A'(x_{A'}; y_{A'})$ pont, akkor a vektor a **kép mínusz eredeti** különbség:
   $$
   \\vec{v} = (x_{A'} - x_A;\\ y_{A'} - y_A)
   $$
3. **Visszafelé (eredeti pont keresése):** ha adott a $P'$ kép és a $\\vec{v}$ vektor, akkor az ellentett vektorral ($-\\vec{v}$) lépünk vissza:
   $$
   P(x' - v_x;\\ y' - v_y)
   $$
4. **Egymás utáni eltolások:** a $\\vec{v}_1$ és $\\vec{v}_2$ egymás utáni eltolása egyetlen eltolással helyettesíthető, amelynek vektora $\\vec{v} = \\vec{v}_1 + \\vec{v}_2 = (v_{1x} + v_{2x};\\ v_{1y} + v_{2y})$.`,
  },
  {
    type: 'figure',
    figure: (
      <CoordTranslationFigure
        points={[
          { label: 'A', x: -3, y: 1, dx: -10, dy: -8 },
          { label: 'B', x: -1, y: 3, dx: 0, dy: -10 },
          { label: 'C', x: 0, y: 0, dx: -10, dy: 14 },
        ]}
        vx={4}
        vy={-2}
        xMin={-4}
        xMax={5}
        yMin={-3}
        yMax={4}
        title="Háromszög eltolása a v(+4; -2) vektorral"
        ariaLabel="ABC háromszög eltolása a (4; -2) vektorral: minden csúcs 4 egységet jobbra és 2 egységet lefelé lép"
      />
    ),
    caption:
      'Minden csúcs ugyanazzal a v(+4; -2) vektorral mozdul el: 4-et jobbra (+4) és 2-t lefelé (-2).',
  },
  {
    type: 'tip',
    title: 'Kivonási sorrend: mindig KÉP mínusz EREDETI!',
    body: `Ha az $A(2; -1)$ pont eltoltja az $A'(-1; 4)$ pont, gyakori hiba az $A - A'$ kivonás. Gondolj arra: *„honnan hová jutottam?”* A $2$-ből úgy lesz $-1$, hogy $-3$-at lépek, azaz $v_x = x_{A'} - x_A = -1 - 2 = -3$; a $-1$-ből úgy lesz $4$, hogy $+5$-öt lépek, azaz $v_y = 4 - (-1) = 5$. Ellenőrzés: $(2 + (-3);\\ -1 + 5) = (-1; 4)$!`,
  },

  // ── 3. 90°-os és 180°-os forgatás az origó körül ───────────
  { type: 'section', title: '90°-os és 180°-os forgatás az origó körül' },
  {
    type: 'text',
    body: `Az óramutató járásával **ellentétes** irány a **pozitív ($+90^\\circ$)** forgatás, az óramutató járásával **megegyező** irány a **negatív ($-90^\\circ$)** forgatás. A $180^\\circ$-os forgatás az origó körül pontosan megegyezik az **origóra való középpontos tükrözéssel**.`,
  },
  {
    type: 'figure',
    figure: (
      <CoordRotationFigure
        px={3}
        py={1}
        cx={0}
        cy={0}
        angleDeg={90}
        xMax={4}
        yMax={4}
        title="A P(3; 1) pont +90°-os forgatása az origó körül"
        ariaLabel="A P(3; 1) pont +90 fokos forgatása az origó körül a P'(-1; 3) pontba, derékszög-jelöléssel"
      />
    ),
    caption:
      'A P(3; 1) pont „3 jobbra, 1 fel” lépése +90°-os elforgatás után „3 fel, 1 balra” lépéssé alakul, vagyis P\'(-1; 3)-ba kerül.',
  },
  {
    type: 'rule',
    title: 'Origó körüli forgatások koordinátaszabályai',
    body: `Legyen a kiindulási pont $P(x; y)$, a forgatás középpontja az origó $O(0; 0)$:

| Forgatásszög | Irány | Koordinátaszabály | Példa: $P(3; 1)$ képe |
|---|---|---|---|
| **$+90^\\circ$** | óramutatóval ellentétes | $(x; y) \\mapsto (-y; x)$ | $P'(-1; 3)$ |
| **$-90^\\circ$** (vagy $+270^\\circ$) | óramutatóval megegyező | $(x; y) \\mapsto (y; -x)$ | $P''(1; -3)$ |
| **$180^\\circ$** | bármelyik irány (félfordulat) | $(x; y) \\mapsto (-x; -y)$ | $P'''(-3; -1)$ |`,
  },
  {
    type: 'tip',
    title: 'Hogyan ellenőrizd a 90°-os forgatást egyetlen pillanat alatt?',
    body: `Ne csak a képletre hagyatkozz — nézd meg a **síknegyedet**! Ha $P(3; 1)$ az **I. síknegyedben** van, akkor $+90^\\circ$-kal (óramutatóval ellentétesen) elforgatva egy negyeddel tovább, a **II. síknegyedbe** kell kerülnie, ahol $x < 0$ és $y > 0$ — tehát $(-1; 3)$ a jó! Ha $-90^\\circ$-kal forgatjuk, a **IV. síknegyedbe** jut ($x > 0, y < 0$), azaz $(1; -3)$-ba.`,
  },

  // ── 4. Sokszögek transzformálása és összetett feladatok ─────
  { type: 'section', title: 'Sokszögek transzformálása és összetett feladatok' },
  {
    type: 'text',
    body: `A 8. osztályos felvételin az **5. feladat** gyakran kér egy háromszög vagy négyszög ($ABC$, $ABCD$) csúcsainak megadása után tükrözést, eltolást vagy forgatást, majd a kapott sokszög **csúcsainak, oldalhosszainak, területének** meghatározását. A módszer minden transzformációnál ugyanaz:`,
  },
  {
    type: 'rule',
    title: 'Sokszögek transzformálásának 3 lépése és megmaradó tulajdonságai',
    body: `1. **Csúcsonként transzformálj:** alkalmazd a koordinátaszabályt sorban az $A$, $B$, $C$, ... csúcsokra ($A'$, $B'$, $C'$, ...).
2. **Körüljárási sorrendben kösd össze** az új csúcsokat ($A' \\to B' \\to C' \\to A'$).
3. **Használd ki az egybevágóságot:** a tükrözés, az eltolás és a forgatás is **egybevágósági transzformáció**, ezért a kapott sokszög minden oldalhossza, szöge, kerülete és területe **pontosan megegyezik** az eredetiével!`,
  },
  {
    type: 'figure',
    figure: (
      <CoordPolygonTransformFigure
        vertices={[
          { label: 'A', x: 1, y: 1, dx: 12, dy: 15 },
          { label: 'B', x: 4, y: 1, dx: 12, dy: 15 },
          { label: 'C', x: 3, y: 4, dx: 10, dy: -9 },
        ]}
        transform="y-axis"
        xMin={-5}
        xMax={5}
        yMin={-1}
        yMax={5}
        title="Az ABC háromszög tükrözése az y-tengelyre"
        ariaLabel="Az A(1; 1), B(4; 1), C(3; 4) háromszög y-tengelyre tükrözött képe"
      />
    ),
    caption:
      'Minden csúcsnál csak az x-koordináta vált előjelet: A\'(-1; 1), B\'(-4; 1), C\'(-3; 4). A háromszög területe változatlanul (3 · 3) / 2 = 4,5 területegység.',
  },
  {
    type: 'mistake',
    title: 'Elfelejti a sorrendet két egymás utáni transzformációnál',
    wrong: `„Mindegy, hogy előbb tükrözök az $x$-tengelyre, és utána tolok el $\\vec{v}(0; 3)$-mal, vagy fordítva.”`,
    why: `Próbáld ki a $P(1; 2)$ ponttal!
- Előbb tükrözés ($x$-re) $\\to (1; -2)$, majd $+3$ fel $\\to (1; 1)$.
- Előbb $+3$ fel $\\to (1; 5)$, majd tükrözés ($x$-re) $\\to (1; -5)$! A sorrend **nem felcserélhető**!`,
    right: `Mindig pontosan a feladatban megadott **sorrendben** hajtsd végre a transzformációkat, köztes pontot ($P'$) is felírva!`,
  },

  // ── Összefoglalás ──────────────────────────────────────────
  {
    type: 'summary',
    items: [
      `**Tengelyes tükrözések:** $x$-tengelyre $(x; -y)$, $y$-tengelyre $(-x; y)$, $x = a$ egyenesre $(2a - x; y)$, $y = b$ egyenesre $(x; 2b - y)$.`,
      `**Középpontos tükrözés:** origóra $(-x; -y)$, tetszőleges $C(a; b)$ középpontra $(2a - x; 2b - y)$.`,
      `**Eltolás $\\vec{v}(v_x; v_y)$ vektorral:** $(x; y) \\mapsto (x + v_x;\\ y + v_y)$; az eltolásvektor két pontból $\\vec{v} = (x_{A'} - x_A;\\ y_{A'} - y_A)$.`,
      `**Forgatás az origó körül:** $+90^\\circ$-nál $(-y; x)$, $-90^\\circ$-nál $(y; -x)$, $180^\\circ$-nál $(-x; -y)$.`,
      `**Sokszögek:** csúcsonként számolunk, a kerület és a terület nem változik; két különböző típusú transzformáció sorrendje általában **nem** cserélhető fel.`,
    ],
  },

  // ── Villámellenőrzés ───────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Mi a $P(-4; 3)$ pont **$y$-tengelyre** vonatkozó tükörképe?`,
        options: ['$(-4; -3)$', '$(4; 3)$', '$(4; -3)$'],
        correct: 1,
        feedback: `Az $y$-tengelyre tükrözve az $y$ marad, az $x$ előjelet vált: **$(4; 3)$**.`,
      },
      {
        question: `A $Q(2; -5)$ pontot eltoljuk a $\\vec{v}(-3; 4)$ vektorral. Hová kerül?`,
        options: ['$(-1; -1)$', '$(5; -9)$', '$(-1; 1)$'],
        correct: 0,
        feedback: `Összeadjuk a koordinátákat: $(2 + (-3);\\ -5 + 4) = \\mathbf{(-1; -1)}$.`,
      },
      {
        question: `Mi az $R(4; 1)$ pont képe, ha az origó körül $+90^\\circ$-kal (óramutatóval ellentétesen) elforgatjuk?`,
        options: ['$(1; -4)$', '$(-1; 4)$', '$(-4; -1)$'],
        correct: 1,
        feedback: `A $+90^\\circ$-os origó körüli forgatás szabálya $(x; y) \\mapsto (-y; x)$, így $(4; 1) \\mapsto \\mathbf{(-1; 4)}$ (a II. síknegyedben).`,
      },
      {
        question: `Melyik pont az $A(1; 3)$ tükörképe az $x = 4$ egyenesre?`,
        options: ['$(7; 3)$', '$(1; 5)$', '$(-7; 3)$'],
        correct: 0,
        feedback: `Az $x = 4$ függőleges egyenestől $A$ balra $3$ egységre van, ezért a tükörképe jobbra $3$ egységre lesz: $x' = 4 + 3 = 7$, $y' = 3$, tehát **$(7; 3)$**.`,
      },
    ],
  },

  {
    type: 'link',
    target: 'examples',
    body: `Nézd meg a kidolgozott felvételi mintapéldákat és az 5. feladat típusú pontozott felvételi feladatokat!`,
  },
];
