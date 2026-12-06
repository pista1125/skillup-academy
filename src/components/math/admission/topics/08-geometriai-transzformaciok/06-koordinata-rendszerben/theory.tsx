import type { LessonBlock } from '../../../types';
import {
  CoordAxesReflectionFigure,
  CoordCompositionOrderFigure,
  CoordDiagonalReflectionFigure,
  CoordMirrorLineFigure,
  CoordOriginRotationsAllFigure,
  CoordPointReflectionCenterFigure,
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
    body: `A **6.2-es és 6.3-as altémákban** már begyakoroltad a pontok ábrázolását és a rácssokszögek kezelését. Most összekapcsoljuk ezt a **8. témakör** geometriai transzformációival: minden tükrözést, eltolást és forgatást pontos **koordinátaszabályokkal** írunk le, egészen a tengelypárhuzamos egyenesekig, az $y = x$ egyenesig, a tetszőleges középpontig és a **sokszögek összetett transzformálásáig** — ami a 8. osztályos felvételi **5. feladatának** egyik leggyakoribb témája.`,
  },

  // ── 1. Tükrözés az x-tengelyre és az y-tengelyre ───────────
  { type: 'section', title: 'Tengelyes és origóra vonatkozó tükrözés' },
  {
    type: 'text',
    body: `A koordináta-rendszerben az **$x$-tengelyre** és az **$y$-tengelyre** való tükrözés villámgyors **előjelváltási szabállyal** működik: mindig az a koordináta marad változatlan, amelyik tengelyre tükrözünk, a másik pedig az ellentettjére vált!`,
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
      'Az x-tengelyre tükrözés az y-t, az y-tengelyre tükrözés az x-et, az origóra tükrözés pedig mindkét koordinátát az ellentettjére fordítja.',
  },
  {
    type: 'rule',
    title: 'Tükrözés az x-tengelyre és az y-tengelyre',
    body: `Legyen a kiindulási pont $P(x; y)$:
- **Tükrözés az $x$-tengelyre:** az $x$-koordináta marad, az $y$-koordináta előjelet vált:
  $$
  (x; y) \\mapsto (x; -y)
  $$
- **Tükrözés az $y$-tengelyre:** az $y$-koordináta marad, az $x$-koordináta előjelet vált:
  $$
  (x; y) \\mapsto (-x; y)
  $$

| Transzformáció | Mi marad változatlan? | Koordinátaszabály | Példa: $P(3; -2)$ képe | Fixpontok (helyben maradnak) |
|---|---|---|---|---|
| **Tükrözés az $x$-tengelyre** | az $x$-koordináta | $(x; y) \\mapsto (x; -y)$ | $P_x(3; 2)$ | az $x$-tengely pontjai ($y = 0$) |
| **Tükrözés az $y$-tengelyre** | az $y$-koordináta | $(x; y) \\mapsto (-x; y)$ | $P_y(-3; -2)$ | az $y$-tengely pontjai ($x = 0$) |`,
  },
  {
    type: 'tip',
    title: 'Memóriaszabály: amelyik tengelyre tükrözöl, az a betű marad!',
    body: `Ha az **$x$-tengelyre** tükrözöl, az **$x$ marad** (és az $y$ vált előjelet). Ha az **$y$-tengelyre** tükrözöl, az **$y$ marad** (és az $x$ vált előjelet). Figyelj a negatív számokra: $-(-3) = +3$!`,
  },

  // ── 2. Középpontos tükrözés az origóra ─────────────────────
  { type: 'section', title: 'Középpontos tükrözés az origóra' },
  {
    type: 'definition',
    term: 'Origóra való középpontos tükrözés',
    body: `A $P(x; y)$ pont **origóra** ($O(0; 0)$) vonatkozó tükörképe az a $P_O$ pont, amelyre az origó pontosan a $PP_O$ szakasz **felezőpontja**. Koordinátákkal **mindkét koordináta az ellentettjére vált**:

$$
(x; y) \\mapsto (-x; -y)
$$`,
  },
  {
    type: 'figure',
    figure: (
      <CoordAxesReflectionFigure
        px={3}
        py={-2}
        mode="origin"
        xMax={4}
        yMax={3}
        title="A P(3; -2) pont origóra vonatkozó tükörképe"
        ariaLabel="A P(3; -2) pont középpontos tükrözése az origóra: P'(-3; 2)"
      />
    ),
    caption:
      'Az origóra tükrözve P(3; -2) a IV. síknegyedből a II. síknegyedbe, P\'(-3; 2)-be kerül; az O(0; 0) pont felezi a szakaszt.',
  },
  {
    type: 'rule',
    title: 'Az origóra való tükrözés három fontos tulajdonsága',
    body: `1. **Síknegyed-váltás:** az I. és a III. síknegyed, valamint a II. és a IV. síknegyed pontjai cserélődnek fel.
2. **Azonos a $180^\\circ$-os forgatással:** az origóra való középpontos tükrözés minden pontot pontosan ugyanoda visz, mint az origó körüli $180^\\circ$-os forgatás.
3. **Két tengelyes tükrözés egymásutánja:** ha egy pontot előbb az $x$-tengelyre, majd az $y$-tengelyre tükrözöl (vagy fordítva), pontosan az origóra vonatkozó tükörképét kapod: $(x; y) \\mapsto (x; -y) \\mapsto (-x; -y)$.`,
  },

  // ── 3. Eltolás vektorral a koordináta-rendszerben ──────────
  { type: 'section', title: 'Eltolás vektorral a koordináta-rendszerben' },
  {
    type: 'definition',
    term: 'Eltolásvektor koordinátái',
    body: `A koordináta-rendszerben az eltolást a $\\vec{v}(a; b)$ (vagy $\\vec{v}(v_x; v_y)$) **eltolásvektor** adja meg:
- $a$ (vagy $v_x$) az $x$-irányú elmozdulás ($a > 0$: **jobbra**, $a < 0$: **balra**),
- $b$ (vagy $v_y$) az $y$-irányú elmozdulás ($b > 0$: **felfelé**, $b < 0$: **lefelé**).`,
  },
  {
    type: 'rule',
    title: 'Az eltolás koordinátaszabálya és az eltolásvektor leolvasása',
    body: `1. **Előre (kép kiszámítása):** a $P(x; y)$ pont eltoltja a $\\vec{v}(a; b)$ vektorral:
   $$
   P'(x + a;\\ y + b)
   $$
2. **Eltolásvektor leolvasása két pontból:** ha az $A(x_A; y_A)$ pont képe az $A'(x_{A'}; y_{A'})$ pont, akkor a vektor mindig a **kép mínusz eredeti** különbség:
   $$
   \\vec{v} = (x_{A'} - x_A;\\ y_{A'} - y_A)
   $$
3. **Visszafelé (eredeti pont keresése):** adott $P'(x'; y')$ és $\\vec{v}(a; b)$ esetén az ellentett vektorral lépünk vissza:
   $$
   P(x' - a;\\ y' - b)
   $$
4. **Egymás utáni eltolások:** a $\\vec{v}_1(a_1; b_1)$ és $\\vec{v}_2(a_2; b_2)$ egymás utáni eltolása egyetlen $\\vec{v}(a_1 + a_2;\\ b_1 + b_2)$ eltolással helyettesíthető.`,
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
    body: `Ha az $A(2; -1)$ pont eltoltja az $A'(-1; 4)$ pont, gyakori hiba az $A - A'$ kivonás. Kérdezd meg: *„honnan hová jutottam?”* A $2$-ből úgy lesz $-1$, hogy $-3$-at lépek ($v_x = -1 - 2 = -3$); a $-1$-ből úgy lesz $4$, hogy $+5$-öt lépek ($v_y = 4 - (-1) = 5$). Ellenőrzés: $(2 - 3;\\ -1 + 5) = (-1; 4)$!`,
  },

  // ── 4. 90°-os és 180°-os forgatás az origó körül ───────────
  { type: 'section', title: '90°-os és 180°-os forgatás az origó körül' },
  {
    type: 'text',
    body: `A koordináta-rendszerben az óramutató járásával **ellentétes** irány a **pozitív ($+90^\\circ$)** forgatás, az óramutató járásával **megegyező** irány a **negatív ($-90^\\circ$)** forgatás. A $90^\\circ$-os forgatásoknál a két koordináta **helyet cserél**, és az egyikük előjelet vált!`,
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
      "A P(3; 1) pont „3 jobbra, 1 fel” lépése +90°-os elforgatás után „1 balra, 3 fel” lépéssé alakul, vagyis P'(-1; 3)-ba kerül.",
  },
  {
    type: 'figure',
    figure: (
      <CoordOriginRotationsAllFigure
        px={3}
        py={1}
        xMax={4}
        yMax={4}
        title="A P(3; 1) pont +90°-os, -90°-os és 180°-os elforgatottjai"
        ariaLabel="A P(3; 1) pont elforgatása az origó körül +90°, -90° és 180° szögekkel mind a négy síknegyedben"
      />
    ),
    caption:
      'A P(3; 1) az I. síknegyedből +90°-kal a II.-ba (-1; 3), 180°-kal a III.-ba (-3; -1), -90°-kal a IV.-be (1; -3) kerül.',
  },
  {
    type: 'rule',
    title: 'Origó körüli forgatások koordinátaszabályai',
    body: `Legyen a kiindulási pont $P(x; y)$, a forgatás középpontja az origó $O(0; 0)$:

| Forgatásszög | Irány | Koordinátaszabály | Példa: $P(3; 1)$ képe |
|---|---|---|---|
| **$+90^\\circ$** | óramutatóval ellentétes (balra) | $(x; y) \\mapsto (-y; x)$ | $P_1(-1; 3)$ |
| **$-90^\\circ$** (vagy $+270^\\circ$) | óramutatóval megegyező (jobbra) | $(x; y) \\mapsto (y; -x)$ | $P_3(1; -3)$ |
| **$180^\\circ$** | félfordulat (bármely irány) | $(x; y) \\mapsto (-x; -y)$ | $P_2(-3; -1)$ |`,
  },
  {
    type: 'tip',
    title: 'Síknegyed-próba: így soha nem téveszted el a +90° és -90° előjelét!',
    body: `A $90^\\circ$-os forgatásnál a két szám abszolút értéke mindig **helyet cserél** ($3$ és $1$-ből $1$ és $3$ lesz). Az előjeleket a **síknegyed** azonnal elárulja: az I. síknegyedből $+90^\\circ$ a II.-ba visz ($-$, $+$), míg $-90^\\circ$ a IV.-be visz ($+$, $-$). Ha nem az origó, hanem egy $C(a; b)$ pont körül forgatsz, előbb írd fel a $\\vec{CP} = (x - a;\\ y - b)$ relatív vektort, forgasd el azt, majd add hozzá $C$-hez!`,
  },

  // ── 5. Tükrözés x = c, y = c és y = x tengelyekre ──────────
  { type: 'section', title: 'Tükrözés vízszintes, függőleges és y = x tengelyekre' },
  {
    type: 'text',
    body: `A felvételin gyakran nem a koordináta-tengelyekre, hanem egy tetszőleges **függőleges** ($x = c$), **vízszintes** ($y = c$) vagy az **első síknegyed szögfelezőjére** ($y = x$) kell tükrözni.`,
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
        title="Tükrözés a t: x = 2 függőleges egyenesre"
        ariaLabel="A P(-1; 2) pont tükrözése az x = 2 függőleges egyenesre P'(5; 2) pontba"
      />
    ),
    caption:
      "A P(-1; 2) pont 3 egységre van balra az x = 2 egyenestől, ezért a P'(5; 2) tükörképe 3 egységre van tőle jobbra, azonos y = 2 magasságban.",
  },
  {
    type: 'figure',
    figure: (
      <CoordMirrorLineFigure
        px={2}
        py={3}
        mirrorKind="horizontal"
        mirrorValue={1}
        xMin={-1}
        xMax={5}
        yMin={-2}
        yMax={4}
        title="Tükrözés a t: y = 1 vízszintes egyenesre"
        ariaLabel="A P(2; 3) pont tükrözése az y = 1 vízszintes egyenesre P'(2; -1) pontba"
      />
    ),
    caption:
      "Az y = 1 vízszintes egyenestől P(2; 3) felfelé 2 egységre van, így a tükörképe lefelé 2 egységre kerül: P'(2; -1).",
  },
  {
    type: 'figure',
    figure: (
      <CoordDiagonalReflectionFigure
        px={4}
        py={1}
        xMin={-1}
        xMax={5}
        yMin={-1}
        yMax={5}
        title="Tükrözés az y = x egyenesre"
        ariaLabel="A P(4; 1) pont tükrözése az y = x egyenesre P'(1; 4) pontba, derékszög-jelöléssel"
      />
    ),
    caption:
      "Az y = x egyenesre való tükrözés egyszerűen felcseréli a két koordinátát: P(4; 1) ↦ P'(1; 4).",
  },
  {
    type: 'rule',
    title: 'Tükrözési szabályok az x = c, az y = c és az y = x egyenesekre',
    body: `Legyen a kiindulási pont $P(x; y)$:

| Tükörtengely | Irány | Koordinátaszabály | Példa: $P(4; 1)$ képe |
|---|---|---|---|
| **$x = c$** | függőleges | $(x; y) \\mapsto (2c - x;\\ y)$ | $x = 2$-re: $(0; 1)$ |
| **$y = c$** | vízszintes | $(x; y) \\mapsto (x;\\ 2c - y)$ | $y = 3$-ra: $(4; 5)$ |
| **$y = x$** | $45^\\circ$-os átlós | $(x; y) \\mapsto (y;\\ x)$ | $(1; 4)$ |
| **$y = -x$** | $-45^\\circ$-os átlós | $(x; y) \\mapsto (-y;\\ -x)$ | $(-1; -4)$ |`,
  },
  {
    type: 'mistake',
    title: 'Összekeveri az x = c és az y = c tükörtengely irányát',
    wrong: `„Az $x = 2$ egyenesre való tükrözésnél az $x$-tengellyel párhuzamosan tükrözök.”`,
    why: `Az $x = 2$ egyenlet azt jelenti, hogy a vonal minden pontjának az első koordinátája $2$ — tehát ez egy **függőleges** egyenes (az $y$-tengellyel párhuzamos!). Így az $y$-koordináta marad változatlan, és az $x$ változik.`,
    right: `Az $x = c$ egyenes **függőleges** ($x' = 2c - x$, $y$ marad); az $y = c$ egyenes **vízszintes** ($x$ marad, $y' = 2c - y$).`,
  },

  // ── 6. Középpontos tükrözés tetszőleges O(x0; y0) pontra ───
  { type: 'section', title: 'Középpontos tükrözés tetszőleges pontra' },
  {
    type: 'definition',
    term: 'Középpontos tükrözés adott C(x₀; y₀) pontra',
    body: `Ha a $P(x; y)$ pontot egy tetszőleges $C(x_0; y_0)$ pontra tükrözzük, akkor $C$ a $PP'$ szakasz **felezőpontja**:

$$
x_0 = \\frac{x + x'}{2} \\quad \\text{és} \\quad y_0 = \\frac{y + y'}{2}
$$

Ebből rendezéssel kapjuk a **tükörkép koordinátáit**:

$$
x' = 2x_0 - x, \\qquad y' = 2y_0 - y
$$`,
  },
  {
    type: 'figure',
    figure: (
      <CoordPointReflectionCenterFigure
        px={-1}
        py={3}
        cx={2}
        cy={1}
        xMin={-2}
        xMax={6}
        yMin={-2}
        yMax={4}
        title="Középpontos tükrözés a C(2; 1) pontra: lépés-megismétlés"
        ariaLabel="A P(-1; 3) pont középpontos tükrözése a C(2; 1) pontra P'(5; -1) pontba, egyenlő lépcsőkkel"
      />
    ),
    caption:
      "P(-1; 3)-ból C(2; 1)-be (+3; -2)-t lépünk; ugyanezt megismételve C-ből pontosan P'(5; -1)-be jutunk.",
  },
  {
    type: 'tip',
    title: 'Lépés-megismétlős módszer (képlet nélkül is hibátlan!)',
    body: `Középpontos tükrözésnél számold ki, mennyit lépsz $P$-ből a $C$ középpontba, és **lépj még egyszer ugyanennyit** $C$-ből tovább! A fenti ábrán: $P(-1; 3) \\xrightarrow{(+3;\\ -2)} C(2; 1) \\xrightarrow{(+3;\\ -2)} P'(5; -1)$. Ellenőrzés a felezőpont-képlettel: $\\frac{-1 + 5}{2} = 2$ és $\\frac{3 + (-1)}{2} = 1$ ✓.`,
  },

  // ── 7. Egymás utáni transzformációk összetétele ────────────
  { type: 'section', title: 'Egymás utáni transzformációk összetétele' },
  {
    type: 'text',
    body: `Gyakori felvételi kérdés, hogy egy pontra vagy háromszögre **két egymást követő transzformációt** kell elvégezni (például előbb tükrözés, majd eltolás). Ilyenkor mindig írj fel **köztes pontot ($P_1$)**, mert a sorrend megváltoztatása általában **más végeredményt** ad!`,
  },
  {
    type: 'figure',
    figure: <CoordCompositionOrderFigure />,
    caption:
      'P(1; 2) esetén: (1) előbb x-tengelyre tükrözés, majd v(2; 3) eltolás → A(3; 1); (2) fordított sorrendben → B(3; -5).',
  },
  {
    type: 'rule',
    title: 'Sorrend és különleges összetételek',
    body: `1. **Lépésenkénti táblázat:** készíts három oszlopot ($P \\to P_1 \\to P_2$), és mindig a köztes $P_1$ pontra alkalmazd a második szabályt!
2. **A sorrend általában NEM felcserélhető** (pl. $x$-tengelyre tükrözés + függőleges eltolás).
3. **Két hasznos különleges összetétel:**
   - **Két párhuzamos tengelyre való tükrözés** (pl. $x = a$, majd $x = b$): egyetlen **eltolás** a tengelyekre merőlegesen, a távolság **kétszeresével**, vagyis $\\vec{v}(2(b - a);\\ 0)$.
   - **Két merőleges tengelyre való tükrözés** (pl. $x$-tengely, majd $y$-tengely): egyetlen **középpontos tükrözés** a metszéspontjukra (az origóra).`,
  },
  {
    type: 'mistake',
    title: 'Felcseréli két különböző transzformáció sorrendjét',
    wrong: `„Mindegy, hogy előbb tükrözök az $x$-tengelyre, és utána tolok el $\\vec{v}(2; 3)$-mal, vagy fordítva.”`,
    why: `A $P(1; 2)$ pontnál az első sorrend $(1; 2) \\to (1; -2) \\to (3; 1)$-et ad, a fordított sorrend viszont $(1; 2) \\to (3; 5) \\to (3; -5)$-öt! Az $y$-koordináta teljesen más lett.`,
    right: `Mindig pontosan a feladatban megadott **sorrendben** végezd el a lépéseket, és jegyezd fel a köztes $P_1$ pontot!`,
  },

  // ── 8. Sokszögek transzformálása és összetett feladatok ────
  { type: 'section', title: 'Sokszögek transzformálása és összetett feladatok' },
  {
    type: 'text',
    body: `A 8. osztályos felvételi **5. feladata** rendszerint egy háromszög vagy négyszög ($ABC$, $ABCD$) csúcsainak megadása után tükrözést, eltolást vagy forgatást kér, majd az új csúcsok koordinátáit és a sokszög **területét vagy kerületét**.`,
  },
  {
    type: 'rule',
    title: 'Sokszögek transzformálásának 3 lépése és egybevágósági ellenőrzése',
    body: `1. **Csúcsonként transzformálj:** alkalmazd a koordinátaszabályt sorban az $A$, $B$, $C$, ... csúcsokra ($A'$, $B'$, $C'$, ...).
2. **Körüljárási sorrendben kösd össze** az új csúcsokat ($A' \\to B' \\to C' \\to A'$).
3. **Használd ki az egybevágóságot:** a tükrözés, az eltolás és a forgatás is egybevágósági transzformáció, ezért az $A'B'C'$ képsokszög minden oldalhossza, szöge, kerülete és területe **pontosan megegyezik** az eredetiével! Ha egy oldal vízszintes vagy függőleges, a hossza egyszerűen a koordináták különbsége ($|x_B - x_A|$ vagy $|y_B - y_A|$).`,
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
      "Minden csúcsnál csak az x-koordináta vált előjelet: A'(-1; 1), B'(-4; 1), C'(-3; 4). A terület változatlanul (3 · 3) / 2 = 4,5 területegység.",
  },
  {
    type: 'figure',
    figure: (
      <CoordPolygonTransformFigure
        vertices={[
          { label: 'A', x: 1, y: 1, dx: 10, dy: 14 },
          { label: 'B', x: 4, y: 1, dx: 12, dy: 14 },
          { label: 'C', x: 4, y: 3, dx: 12, dy: -8 },
        ]}
        transform="rot90ccw"
        xMin={-4}
        xMax={5}
        yMin={-1}
        yMax={5}
        title="Derékszögű háromszög +90°-os forgatása az origó körül"
        ariaLabel="Az A(1; 1), B(4; 1), C(4; 3) derékszögű háromszög +90°-os elforgatottja az origó körül"
      />
    ),
    caption:
      "A 3×2-es befogójú derékszögű háromszög +90°-os elforgatás után is 3×2-es befogójú marad (területe 3 területegység), csak a vízszintes AB oldal függőleges A'B' oldallá fordul.",
  },

  // ── 9. Összefoglaló képlettáblázat és tipikus előjel-csapdák
  { type: 'section', title: 'Összefoglaló képlettáblázat és tipikus előjel-csapdák' },
  {
    type: 'rule',
    title: 'Minden koordináta-transzformáció egyetlen táblázatban',
    body: `Legyen a kiindulási pont $P(x; y)$:

| Transzformáció | Koordinátaszabály | Példa: $P(3; -1)$ képe |
|---|---|---|
| **Tükrözés az $x$-tengelyre** | $(x; -y)$ | $(3; 1)$ |
| **Tükrözés az $y$-tengelyre** | $(-x; y)$ | $(-3; -1)$ |
| **Középpontos tükrözés az origóra** | $(-x; -y)$ | $(-3; 1)$ |
| **Tükrözés az $x = c$ egyenesre** | $(2c - x;\\ y)$ | $x = 1$-re: $(-1; -1)$ |
| **Tükrözés az $y = c$ egyenesre** | $(x;\\ 2c - y)$ | $y = 2$-re: $(3; 5)$ |
| **Tükrözés az $y = x$ egyenesre** | $(y;\\ x)$ | $(-1; 3)$ |
| **Középpontos tükrözés $C(x_0; y_0)$-ra** | $(2x_0 - x;\\ 2y_0 - y)$ | $C(1; 1)$-re: $(-1; 3)$ |
| **Eltolás $\\vec{v}(a; b)$ vektorral** | $(x + a;\\ y + b)$ | $\\vec{v}(-2; 4)$-gyel: $(1; 3)$ |
| **Forgatás origó körül $+90^\\circ$** | $(-y;\\ x)$ | $(1; 3)$ |
| **Forgatás origó körül $-90^\\circ$** | $(y;\\ -x)$ | $(-1; -3)$ |
| **Forgatás origó körül $180^\\circ$** | $(-x;\\ -y)$ | $(-3; 1)$ |`,
  },
  {
    type: 'mistake',
    title: 'A 3 leggyakoribb előjel-csapda a felvételin',
    wrong: `1. $-(-4)$-et $-4$-nek írja tükrözésnél vagy $2c - x$ helyettesítésnél.
2. Vektor leolvasásánál $A - A'$-t számol $A' - A$ helyett.
3. $+90^\\circ$ és $-90^\\circ$ forgatást felcseréli anélkül, hogy ránézne a síknegyedre.`,
    why: `A koordináta-feladatok többségében egyetlen eltévesztett mínuszjel is másik síknegyedbe dobja a pontot — és rontja a sokszög alakját.`,
    right: `Mindig tegyél **zárójelet** a negatív koordináták köré behelyettesítéskor ($2 \\cdot 1 - (-4) = 2 + 4 = 6$), ellenőrizd a **síknegyedet**, és nézd meg, megmaradtak-e a sokszög oldalhosszai!`,
  },

  // ── Összefoglalás ──────────────────────────────────────────
  {
    type: 'summary',
    items: [
      `**Tengelyes tükrözések:** $x$-tengelyre $(x; -y)$, $y$-tengelyre $(-x; y)$, $x = c$-re $(2c - x; y)$, $y = c$-re $(x; 2c - y)$, $y = x$-re $(y; x)$.`,
      `**Középpontos tükrözés:** origóra $(-x; -y)$, tetszőleges $C(x_0; y_0)$ pontra $(2x_0 - x;\\ 2y_0 - y)$ (a $C$ felezi a $PP'$ szakaszt).`,
      `**Eltolás $\\vec{v}(a; b)$ vektorral:** $(x; y) \\mapsto (x + a;\\ y + b)$; két pontból a vektor mindig **kép mínusz eredeti**: $\\vec{v} = (x_{A'} - x_A;\\ y_{A'} - y_A)$.`,
      `**Forgatás az origó körül:** $+90^\\circ$-nál $(-y; x)$, $-90^\\circ$-nál $(y; -x)$, $180^\\circ$-nál $(-x; -y)$ — mindig ellenőrizd a síknegyedet!`,
      `**Összetétel és sokszögek:** a sorrend nem felcserélhető (mindig írj köztes pontot!); a képsokszög kerülete és területe megegyezik az eredetiével.`,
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
        question: `Mi a $K(2; -5)$ pont **origóra** vonatkozó tükörképe?`,
        options: ['$(-2; 5)$', '$(2; 5)$', '$(-5; 2)$'],
        correct: 0,
        feedback: `Origóra való középpontos tükrözésnél mindkét koordináta ellentettjére vált: **$(-2; 5)$**.`,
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
        feedback: `Az $x = 4$ függőleges egyenestől $A$ balra $3$ egységre van, ezért a tükörképe jobbra $3$ egységre lesz: $x' = 2 \\cdot 4 - 1 = 7$, $y' = 3$, tehát **$(7; 3)$**.`,
      },
      {
        question: `Mi a $B(-2; 5)$ pont tükörképe az $y = x$ egyenesre?`,
        options: ['$(2; -5)$', '$(5; -2)$', '$(-5; 2)$'],
        correct: 1,
        feedback: `Az $y = x$ egyenesre tükrözve egyszerűen felcseréljük a két koordinátát: **$(5; -2)$**.`,
      },
      {
        question: `Tükrözd a $P(1; 4)$ pontot a $C(3; 2)$ középpontra! Melyik pontot kapod?`,
        options: ['$(5; 0)$', '$(2; 3)$', '$(-5; 0)$'],
        correct: 0,
        feedback: `$x' = 2 \\cdot 3 - 1 = 5$ és $y' = 2 \\cdot 2 - 4 = 0$, tehát **$(5; 0)$**.`,
      },
      {
        question: `A $P(2; 1)$ pontot előbb az $x$-tengelyre tükrözzük, majd eltoljuk a $\\vec{v}(0; 4)$ vektorral. Hol lesz a végpont?`,
        options: ['$(2; -5)$', '$(2; 3)$', '$(-2; 5)$'],
        correct: 1,
        feedback: `1. $x$-tengelyre tükrözés: $(2; 1) \\mapsto (2; -1)$. 2. Eltolás $\\vec{v}(0; 4)$-gyel: $(2; -1 + 4) = \\mathbf{(2; 3)}$.`,
      },
    ],
  },

  {
    type: 'link',
    target: 'examples',
    body: `Nézd meg a kidolgozott felvételi mintapéldákat és az 5. feladat típusú pontozott felvételi feladatokat!`,
  },
];
