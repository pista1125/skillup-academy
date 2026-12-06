import type { LessonBlock } from '../../../types';
import {
  EquilateralCentersFigure,
  EquilateralRatioScaleFigure,
  IsoscelesCoincidentLineFigure,
  RightTriangleCentroidAndCircumcenterFigure,
  RightTriangleSpecialLinesFigure,
  TriangleTypesCentersComparisonFigure,
} from './figures';

/**
 * 9.6 Nevezetes vonalak különleges háromszögekben – KIDOLGOZOTT FELADATOK (csak 8. osztályosoknak: '9-osztaly').
 * Minden `basedOn` mező karakterre pontosan megegyezik a `theory.tsx` egyik szakaszcímével!
 */
export const kulonlegesExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    body: `A 8. osztályos központi felvételin a **különleges háromszögek nevezetes vonalai** szinte mindig szögszámítással, rövid hossz-számítással vagy igaz-hamis állításokkal jelennek meg: az **egyenlő szárú háromszög** szimmetriatengelye körüli szögek, a **szabályos háromszög** $R = 2r$ és $m = 3r$ kapcsolata, a **derékszögű háromszög** $s_c = R = \\frac{c}{2}$, $CS = \\frac{c}{3}$, $SK = \\frac{c}{6}$ és $r = \\frac{a + b - c}{2}$ tulajdonságai, valamint a nevezetes pontok elhelyezkedése hegyes-, derék- és tompaszögű háromszögben.`,
    typicalTasks: [
      'Egyenlő szárú háromszög szögeinek és alapfelezésének kiszámítása a szimmetriatengely alapján',
      'Szabályos háromszög magasságának, beírt és köré írt körének sugarának meghatározása ($R : r : m = 2 : 1 : 3$)',
      'Derékszögű háromszög átfogóhoz tartozó súlyvonalának, súlypont-távolságainak és szögeinek kiszámítása',
      'Derékszögű háromszög beírt körének sugara ($r = (a + b - c) / 2$) és magasságpontja ($M = C$)',
      'Hegyesszögű, derékszögű és tompaszögű háromszögek nevezetes pontjainak elhelyezkedése',
      'Felvételi igaz-hamis állítások és háromszögtípus felismerése nevezetes pontokból',
    ],
  },

  // ── Alapfeladatok (difficulty: 1) ──────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Egyenlő szárú háromszög: szögszámítás az egybeeső szimmetriatengellyel',
    difficulty: 1,
    basedOn: 'Egyenlő szárú háromszög: az alaphoz tartozó nevezetes vonalak egybeesése',
    problem: `Az $ABC$ egyenlő szárú háromszögben ($AC = BC$) a $C$ csúcsból az $AB$ alapra húzott $m_c$ magasság talppontja $T$, és tudjuk, hogy az alaphoz tartozó $\\sphericalangle CAB$ szög $64^\\circ$.
a) Hány fokos az $m_c$ magasság és az $AC$ szár által bezárt $\\sphericalangle ACT$ szög?
b) Hány fokos a teljes $\\sphericalangle ACB$ szárszög?
c) Ha $AB = 10\\text{ cm}$, mekkora az $AT$ szakasz hossza?`,
    figure: (
      <IsoscelesCoincidentLineFigure
        showCenters={false}
        showRightAngle
        baseAngleLabel="64°"
        halfApexLabel="?"
        baseLabel="AB = 10 cm"
        title="Egyenlő szárú háromszög: szimmetriatengely"
        footer="Az alaphoz tartozó magasság egyben szögfelező és súlyvonal is."
      />
    ),
    steps: [
      {
        text: `**a)** Mivel az $m_c = CT$ szakasz merőleges az $AB$ alapra, az $ATC$ háromszög derékszögű ($\\sphericalangle ATC = 90^\\circ$). Ezért:
$$\\sphericalangle ACT = 90^\\circ - 64^\\circ = \\mathbf{26^\\circ}.$$`,
      },
      {
        text: `**b)** Egyenlő szárú háromszögben az alaphoz tartozó magasság egyben a szárszög **szögfelezője** is, tehát a teljes szárszög:
$$\\sphericalangle ACB = 2 \\cdot 26^\\circ = \\mathbf{52^\\circ}.$$`,
      },
      {
        text: `**c)** Ugyanez a vonal egyben **súlyvonal** (és az alap felezőmerőlegese), így $T$ felezi az $AB$ alapot:
$$AT = \\frac{10}{2} = \\mathbf{5\\text{ cm}}.$$`,
      },
    ],
    answer: `a) $\\sphericalangle ACT = \\mathbf{26^\\circ}$; b) $\\sphericalangle ACB = \\mathbf{52^\\circ}$; c) $AT = \\mathbf{5\\text{ cm}}$.`,
  },
  {
    type: 'example',
    title: 'Szabályos háromszög sugarai és magassága',
    difficulty: 1,
    basedOn: 'Szabályos háromszög: a köré írt és beírt kör sugarának 2 : 1 aránya',
    problem: `Egy szabályos háromszög magassága $m = 15\\text{ cm}$. Számítsd ki:
a) a háromszög **beírt körének** sugarát ($r$);
b) a háromszög **köré írt körének** sugarát ($R$)!`,
    figure: (
      <EquilateralCentersFigure
        rLabel="r = ?"
        RLabel="R = ?"
        mLabel="m = 15 cm"
        title="Szabályos háromszög: m = 15 cm"
        footer="A közös középpont 2 : 1 arányban osztja a magasságot."
      />
    ),
    steps: [
      {
        text: `**a)** Szabályos háromszögben mind a négy nevezetes pont egybeesik, így a középpont egyben a **súlypont** is, amely $2 : 1$ arányban osztja a magasságot. A beírt kör sugara a kisebbik, egyharmados rész:
$$r = \\frac{m}{3} = \\frac{15}{3} = \\mathbf{5\\text{ cm}}.$$`,
      },
      {
        text: `**b)** A köré írt kör sugara a csúcs felőli kétharmados rész (vagyis $r$ kétszerese):
$$R = \\frac{2}{3}m = 2 \\cdot 5 = \\mathbf{10\\text{ cm}}.$$`,
      },
    ],
    answer: `a) $r = \\mathbf{5\\text{ cm}}$; b) $R = \\mathbf{10\\text{ cm}}$.`,
  },
  {
    type: 'example',
    title: 'Szabályos háromszög magassága és köré írt sugara a beírt sugárból',
    difficulty: 1,
    basedOn: 'Szabályos háromszög: a köré írt és beírt kör sugarának 2 : 1 aránya',
    problem: `Egy szabályos háromszög beírt körének sugara $r = 4{,}2\\text{ cm}$.
a) Mekkora a köré írt kör sugara ($R$)?
b) Mekkora a háromszög magassága ($m$)?`,
    figure: (
      <EquilateralRatioScaleFigure
        rValue="r = 4,2 cm"
        RValue="R = ?"
        mValue="m = ?"
        title="Szabályos háromszög: r = 4,2 cm"
        footer="Ha r = 1 egység, akkor R = 2 egység és m = 3 egység!"
      />
    ),
    steps: [
      {
        text: `**a)** A $2 : 1$ arány miatt $R = 2r$:
$$R = 2 \\cdot 4{,}2 = \\mathbf{8{,}4\\text{ cm}}.$$`,
      },
      {
        text: `**b)** A magasság $m = R + r = 3r$:
$$m = 3 \\cdot 4{,}2 = \\mathbf{12{,}6\\text{ cm}}.$$`,
      },
    ],
    answer: `a) $R = \\mathbf{8{,}4\\text{ cm}}$; b) $m = \\mathbf{12{,}6\\text{ cm}}$.`,
  },
  {
    type: 'example',
    title: 'Nevezetes pontok azonosítása szögtípus szerint',
    difficulty: 1,
    basedOn: 'Hegyesszögű, derékszögű és tompaszögű háromszög összehasonlítása',
    problem: `Egy $ABC$ háromszög belső szögei $35^\\circ$, $40^\\circ$ és $105^\\circ$. A négy nevezetes pont ($K, O, M, S$) közül:
a) melyek találhatók a háromszög **belsejében**?
b) melyek találhatók a háromszögön **kívül**?`,
    figure: <TriangleTypesCentersComparisonFigure />,
    steps: [
      {
        text: `**1. A háromszög szögtípusa:** Mivel a legnagyobb szög $105^\\circ > 90^\\circ$, a háromszög **tompaszögű**.`,
      },
      {
        text: `**2. Elhelyezkedés:**
- **a) Belül:** a beírt kör középpontja (**$O$**) és a súlypont (**$S$**) minden háromszögben (így a tompaszögűben is) a háromszög **belsejében** van.
- **b) Kívül:** tompaszögű háromszögben a köré írt kör középpontja (**$K$**) és a magasságpont (**$M$**) a háromszögön **kívülre** kerül.`,
      },
    ],
    answer: `a) Belül: **$O$ és $S$**; b) Kívül: **$K$ és $M$**.`,
  },
  {
    type: 'example',
    title: 'A négy nevezetes pont gyors párosítása definícióval',
    difficulty: 1,
    basedOn: 'A négy nevezetes vonal és négy nevezetes pont összefoglalása',
    problem: `Párosítsd a háromszög négy nevezetes pontját ($K, O, M, S$) a rájuk jellemző egyedi tulajdonsággal!
1. Egyenlő távolságra van a háromszög mindhárom oldalegyenesétől.
2. Egyenlő távolságra van a háromszög mindhárom csúcsától.
3. A csúcsokból a szemközti oldal felezőpontjához húzott szakaszokat $2 : 1$ arányban osztja.
4. Derékszögű háromszögben pontosan a derékszögű csúccsal esik egybe.`,
    steps: [
      {
        text: `- **1. → $O$** (beírt kör középpontja: a belső szögfelezők metszéspontja, mindhárom oldaltól $r$ távolságra).
- **2. → $K$** (köré írt kör középpontja: az oldalfelező merőlegesek metszéspontja, mindhárom csúcstól $R$ távolságra).
- **3. → $S$** (súlypont: a súlyvonalak metszéspontja, $2 : 1$ arányban oszt).
- **4. → $M$** (magasságpont: a magasságvonalak metszéspontja; derékszögűben $M = C$).`,
      },
    ],
    answer: `1 → **$O$**; 2 → **$K$**; 3 → **$S$**; 4 → **$M$**.`,
  },

  // ── Közepes feladatok (difficulty: 2) ──────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Derékszögű háromszög: átfogóhoz tartozó súlyvonal és szögszámítás',
    difficulty: 2,
    basedOn: 'Derékszögű háromszög nevezetes pontjai és az átfogóhoz tartozó súlyvonal',
    problem: `Egy $ABC$ derékszögű háromszögben $\\sphericalangle C = 90^\\circ$, $\\sphericalangle CAB = 34^\\circ$, és az $AB$ átfogó hossza $16\\text{ cm}$. Az átfogó felezőpontja $K$.
a) Mekkora a $CK$ súlyvonal hossza?
b) Hány fokos a $\\sphericalangle BCK$ és a $\\sphericalangle AKC$ szög?`,
    figure: (
      <RightTriangleSpecialLinesFigure
        mode="circumcenter"
        angleAtA="34°"
        askedAngle="?"
        askedAngleAt="BCK"
        hypLabel="c = 16 cm"
        medianLabel="sc = ?"
        title="Derékszögű háromszög: K az átfogó felezőpontja"
        footer="Használd fel, hogy KA = KB = KC = c/2!"
      />
    ),
    steps: [
      {
        text: `**a) A súlyvonal hossza:** Derékszögű háromszögben az átfogó $K$ felezőpontja egyben a **köré írt kör középpontja**, így $KA = KB = KC = R = \\frac{c}{2}$:
$$CK = \\frac{16}{2} = \\mathbf{8\\text{ cm}}.$$`,
      },
      {
        text: `**b) Szögszámítás:** Mivel $KA = KC$, az $ACK$ háromszög **egyenlő szárú**, ezért alapon fekvő szögei egyenlők:
$$\\sphericalangle ACK = \\sphericalangle CAB = 34^\\circ.$$
Ebből a $C$-nél lévő derékszögből azonnal megvan $\\sphericalangle BCK$:
$$\\sphericalangle BCK = 90^\\circ - 34^\\circ = \\mathbf{56^\\circ}.$$
Az $ACK$ háromszög szárszöge ($K$-nál):
$$\\sphericalangle AKC = 180^\\circ - (34^\\circ + 34^\\circ) = \\mathbf{112^\\circ}.$$`,
      },
    ],
    answer: `a) $CK = \\mathbf{8\\text{ cm}}$; b) $\\sphericalangle BCK = \\mathbf{56^\\circ}$ és $\\sphericalangle AKC = \\mathbf{112^\\circ}$.`,
  },
  {
    type: 'example',
    title: 'Derékszögű háromszög beírt körének sugara és magasságpontja',
    difficulty: 2,
    basedOn: 'Derékszögű háromszög nevezetes pontjai és az átfogóhoz tartozó súlyvonal',
    problem: `Egy derékszögű háromszög oldalai $a = 5\\text{ cm}$, $b = 12\\text{ cm}$ és $c = 13\\text{ cm}$ ($\\sphericalangle C = 90^\\circ$).
a) Mekkora a háromszög **beírt** és **köré írt** körének sugara ($r$ és $R$)?
b) Mekkora távolságra van egymástól a háromszög **magasságpontja ($M$)** és a **köré írt kör középpontja ($K$)**?`,
    figure: (
      <RightTriangleSpecialLinesFigure
        mode="incircle"
        legALabel="a = 5 cm"
        legBLabel="b = 12 cm"
        title="Derékszögű háromszög: a = 5 cm, b = 12 cm, c = 13 cm"
        footer="M = C (derékszögű csúcs), K pedig az átfogó felezőpontja!"
      />
    ),
    steps: [
      {
        text: `**a) A két sugár:**
- A **köré írt kör** sugara az átfogó fele:
$$R = \\frac{c}{2} = \\frac{13}{2} = \\mathbf{6{,}5\\text{ cm}}.$$
- A **beírt kör** sugara a derékszögű háromszög képletével:
$$r = \\frac{a + b - c}{2} = \\frac{5 + 12 - 13}{2} = \\frac{4}{2} = \\mathbf{2\\text{ cm}}.$$`,
      },
      {
        text: `**b) Az $M$ és $K$ pontok távolsága:** Derékszögű háromszögben a magasságpont éppen a derékszögű csúcs ($M = C$), a köré írt kör középpontja pedig az átfogó felezőpontja ($K = F_c$). Így a kért $MK$ távolság pontosan megegyezik a $CK = R$ köré írt sugárral:
$$MK = CK = R = \\mathbf{6{,}5\\text{ cm}}.$$`,
      },
    ],
    answer: `a) $r = \\mathbf{2\\text{ cm}}$, $R = \\mathbf{6{,}5\\text{ cm}}$; b) $MK = \\mathbf{6{,}5\\text{ cm}}$.`,
  },
  {
    type: 'example',
    title: 'Derékszögű háromszög súlypontjának távolsága C-től és K-tól',
    difficulty: 2,
    basedOn: 'Derékszögű háromszög nevezetes pontjai és az átfogóhoz tartozó súlyvonal',
    problem: `Egy $ABC$ derékszögű háromszög ($\\sphericalangle C = 90^\\circ$) átfogója $AB = 21\\text{ cm}$. Jelölje $K$ a köré írt kör középpontját, $S$ a súlypontot és $M$ a magasságpontot!
a) Mekkora a $CS$ ($= MS$) szakasz hossza?
b) Mekkora a súlypont ($S$) és a köré írt kör középpontja ($K$) közötti $SK$ távolság?`,
    figure: (
      <RightTriangleCentroidAndCircumcenterFigure
        hypLabel="c = 21 cm"
        title="Derékszögű háromszög: c = 21 cm"
        footer="CS = c/3 és SK = c/6 a 2 : 1 súlypont-osztás miatt!"
      />
    ),
    steps: [
      {
        text: `**1. Az átfogóhoz tartozó súlyvonal:** Mivel $K = F_c$ az átfogó felezőpontja, $CK = s_c = \\frac{21}{2} = 10{,}5\\text{ cm}$.`,
      },
      {
        text: `**2. A súlypont $2 : 1$ arányú osztása:**
- **a)** $CS = \\frac{2}{3} CK = \\frac{2}{3} \\cdot 10{,}5 = \\frac{21}{3} = \\mathbf{7\\text{ cm}}$ (és mivel $M = C$, ez egyben az $MS$ távolság is).
- **b)** $SK = \\frac{1}{3} CK = \\frac{1}{3} \\cdot 10{,}5 = \\frac{21}{6} = \\mathbf{3{,}5\\text{ cm}}$.`,
      },
    ],
    answer: `a) $CS = MS = \\mathbf{7\\text{ cm}}$; b) $SK = \\mathbf{3{,}5\\text{ cm}}$.`,
  },
  {
    type: 'example',
    title: 'Szabályos háromszög kerülete a köré írt és beírt sugár különbségéből',
    difficulty: 2,
    basedOn: 'Szabályos háromszög: minden nevezetes vonal és pont egybeesik',
    problem: `Egy szabályos háromszögben a köré írt kör sugarának és a beírt kör sugarának különbsége $R - r = 4{,}5\\text{ cm}$.
a) Mekkorák az $r$, $R$ sugarak és az $m$ magasság?
b) Hány fokos szöget zár be a közös középpontból két különböző csúcsba húzott két $R$ sugár?`,
    steps: [
      {
        text: `**a)** Szabályos háromszögben $R = 2r$, így a különbségük éppen $r$:
$$R - r = 2r - r = r \\implies r = \\mathbf{4{,}5\\text{ cm}}.$$
Ebből $R = 2 \\cdot 4{,}5 = \\mathbf{9\\text{ cm}}$, és $m = R + r = 9 + 4{,}5 = \\mathbf{13{,}5\\text{ cm}}$.`,
      },
      {
        text: `**b)** A közös középpontból a három csúcsba húzott három egyenlő $R$ sugár szimmetrikusan három egybevágó részre osztja a $360^\\circ$-os teljesszöget:
$$\\frac{360^\\circ}{3} = \\mathbf{120^\\circ}.$$`,
      },
    ],
    answer: `a) $r = \\mathbf{4{,}5\\text{ cm}}$, $R = \\mathbf{9\\text{ cm}}$, $m = \\mathbf{13{,}5\\text{ cm}}$; b) $\\mathbf{120^\\circ}$.`,
  },
  {
    type: 'example',
    title: 'Egyenlő szárú derékszögű háromszög átfogóhoz tartozó magassága',
    difficulty: 2,
    basedOn: 'Szög- és szakaszszámítás különleges háromszögek nevezetes vonalaival',
    problem: `Egy $ABC$ egyenlő szárú derékszögű háromszögben ($AC = BC$ és $\\sphericalangle C = 90^\\circ$) az $AB$ átfogó hossza $18\\text{ cm}$.
a) Mekkora a $C$ csúcsból az $AB$ átfogóra húzott $m_c$ magasság hossza?
b) Hány fokosak az $m_c$ magasság által létrehozott $\\triangle ACT$ rész-háromszög belső szögei?`,
    steps: [
      {
        text: `**a)** Mivel a háromszög **egyenlő szárú** ($AC = BC$), a $C$-ből az $AB$ alapra húzott $m_c$ magasság **egybeesik** az $s_c$ súlyvonallal! Mivel a háromszög egyben **derékszögű** is ($\\sphericalangle C = 90^\\circ$), az átfogóhoz tartozó súlyvonal az átfogó fele:
$$m_c = s_c = \\frac{AB}{2} = \\frac{18}{2} = \\mathbf{9\\text{ cm}}.$$`,
      },
      {
        text: `**b)** Az $ABC$ háromszögben $\\alpha = \\beta = 45^\\circ$. Az $m_c$ magasság merőleges $AB$-re ($\\sphericalangle ATC = 90^\\circ$) és felezi a $90^\\circ$-os csúcsszöget ($\\sphericalangle ACT = 45^\\circ$), így a $\\triangle ACT$ szögei **$45^\\circ, 45^\\circ, 90^\\circ$** (maga is egyenlő szárú derékszögű háromszög!).`,
      },
    ],
    answer: `a) $m_c = \\mathbf{9\\text{ cm}}$; b) **$45^\\circ, 45^\\circ, 90^\\circ$**.`,
  },

  // ── Összetettebb feladatok (difficulty: 3) ─────────────────
  { type: 'section', title: 'Összetettebb feladatok' },
  {
    type: 'example',
    title: 'Egyenlő szárú háromszög nevezetes pontjai és belső szögei',
    difficulty: 3,
    basedOn: 'Egyenlő szárú háromszög: a négy nevezetes pont a szimmetriatengelyen',
    problem: `Az $ABC$ egyenlő szárú háromszögben ($AC = BC$) az $A$ és $B$ csúcsokból induló belső szögfelezők az $O$ pontban (a beírt kör középpontjában) metszik egymást, és tudjuk, hogy $\\sphericalangle AOB = 118^\\circ$.
a) Hány fokos a háromszög $\\gamma$ szárszöge ($\\sphericalangle ACB$)?
b) Mekkora szöget zár be a $C$ csúcsból induló $m_c$ magasságvonal az $AC$ szárral?`,
    steps: [
      {
        text: `**a)** Az $AOB$ háromszög maga is egyenlő szárú ($\\sphericalangle OAB = \\sphericalangle OBA = \\frac{\\alpha}{2}$). Mivel $\\sphericalangle AOB = 118^\\circ$:
$$\\frac{\\alpha}{2} = \\frac{180^\\circ - 118^\\circ}{2} = \\frac{62^\\circ}{2} = 31^\\circ \\implies \\alpha = 2 \\cdot 31^\\circ = 62^\\circ.$$
Mivel az $ABC$ egyenlő szárú ($\\alpha = \\beta = 62^\\circ$), a szárszög:
$$\\gamma = 180^\\circ - (62^\\circ + 62^\\circ) = \\mathbf{56^\\circ}.$$`,
      },
      {
        text: `**b)** Egyenlő szárú háromszögben az $m_c$ magasság egybeesik a $\\gamma$ szárszög szögfelezőjével, így a keresett szög a $\\gamma$ fele:
$$\\sphericalangle ACM = \\frac{\\gamma}{2} = \\frac{56^\\circ}{2} = \\mathbf{28^\\circ}.$$`,
      },
    ],
    answer: `a) $\\gamma = \\mathbf{56^\\circ}$; b) $\\mathbf{28^\\circ}$.`,
  },
  {
    type: 'example',
    title: 'Különleges háromszögek azonosítása nevezetes pontok alapján',
    difficulty: 3,
    basedOn: 'Hegyesszögű, derékszögű és tompaszögű háromszög összehasonlítása',
    problem: `Három különböző háromszögről ($H_1$, $H_2$, $H_3$) az alábbiakat tudjuk:
- A $H_1$ háromszög egyik oldalának felezőpontja egybeesik a köré írt kör középpontjával ($K$), és a másik két oldala egyenlő hosszú.
- A $H_2$ háromszögben a beírt kör sugara $4\\text{ cm}$, a köré írt kör sugara pedig $8\\text{ cm}$, és a magasságpont egybeesik a súlyponttal.
- A $H_3$ háromszög egyik magassága egybeesik az ugyanonnan induló szögfelezővel, de a másik két csúcsból induló magasság és szögfelező nem esik egybe.
Nevezd meg pontosan mindhárom háromszög típusát, és $H_1$-nél add meg a belső szögeit is!`,
    steps: [
      {
        text: `**$H_1$ elemzése:** Ha a köré írt kör középpontja ($K$) az egyik oldal felezőpontja, akkor az a háromszög **derékszögű** (Thalész-tétel megfordítása). Mivel a másik két oldala (a két befogó) egyenlő, $H_1$ egy **egyenlő szárú derékszögű háromszög**, amelynek belső szögei **$90^\\circ, 45^\\circ, 45^\\circ$**.`,
      },
      {
        text: `**$H_2$ elemzése:** Ha a magasságpont ($M$) és a súlypont ($S$) egybeesik (ráadásul $R = 2r$), akkor a háromszög **szabályos (egyenlő oldalú)** háromszög.`,
      },
      {
        text: `**$H_3$ elemzése:** Ha pontosan egy csúcsból esik egybe a magasság és a szögfelező, akkor az a vonal szimmetriatengelye a háromszögnek, de a másik kettő nem — vagyis $H_3$ **nem szabályos, egyenlő szárú háromszög**.`,
      },
    ],
    answer: `$H_1$: **egyenlő szárú derékszögű háromszög** ($90^\\circ, 45^\\circ, 45^\\circ$); $H_2$: **szabályos háromszög**; $H_3$: **egyenlő szárú (de nem szabályos) háromszög**.`,
  },
  {
    type: 'example',
    title: 'Derékszögű háromszög: az átfogóhoz tartozó magasság és súlyvonal szöge',
    difficulty: 3,
    basedOn: 'Szög- és szakaszszámítás különleges háromszögek nevezetes vonalaival',
    problem: `Az $ABC$ derékszögű háromszögben ($\\sphericalangle C = 90^\\circ$) az egyik hegyesszög $\\sphericalangle CAB = 27^\\circ$. A $C$ csúcsból meghúzzuk az $AB$ átfogóra a $CT$ ($m_c$) magasságot és a $CK$ ($s_c$) súlyvonalat. Hány fokos szöget zár be egymással a magasságvonal és a súlyvonal ($\\sphericalangle TCK$)?`,
    steps: [
      {
        text: `**1. A magasságvonal szöge az $AC$ befogóval:** A $\\triangle ATC$ derékszögű háromszögben ($\\sphericalangle ATC = 90^\\circ$):
$$\\sphericalangle ACT = 90^\\circ - 27^\\circ = 63^\\circ.$$
Így a $\\triangle BTC$ részben $\\sphericalangle BCT = 90^\\circ - 63^\\circ = 27^\\circ$.`,
      },
      {
        text: `**2. A súlyvonal szöge az $AC$ befogóval:** Mivel $K$ az átfogó felezőpontja (és köré írt kör kp.), $KA = KC$, tehát $\\triangle ACK$ egyenlő szárú:
$$\\sphericalangle ACK = \\sphericalangle CAB = 27^\\circ.$$`,
      },
      {
        text: `**3. A két nevezetes vonal közötti szög:** Mivel $\\sphericalangle ACK = 27^\\circ < 63^\\circ = \\sphericalangle ACT$, a $CK$ súlyvonal közelebb van az $AC$ befogóhoz, mint a $CT$ magasság, így a kettőjük közötti szög:
$$\\sphericalangle TCK = \\sphericalangle ACT - \\sphericalangle ACK = 63^\\circ - 27^\\circ = \\mathbf{36^\\circ}.$$
*(Ellenőrzés: a három rész-szög $C$-nél: $27^\\circ + 36^\\circ + 27^\\circ = 90^\\circ$!)*`,
      },
    ],
    answer: `A magasságvonal és a súlyvonal közötti szög $\\sphericalangle TCK = \\mathbf{36^\\circ}$.`,
  },
  {
    type: 'example',
    title: 'Felvételi igaz-hamis állítások elemzése nevezetes vonalakból',
    difficulty: 3,
    basedOn: 'Felvételi igaz-hamis állítások és tipikus csapdák',
    problem: `Döntsd el az alábbi négy állításról, hogy **igaz** vagy **hamis**, és röviden indokold!
a) Egy egyenlő szárú (de nem szabályos) háromszögben a két szárhoz tartozó magasságvonal egyenlő hosszú.
b) Egy egyenlő szárú (de nem szabályos) háromszögben a két szárhoz tartozó magasságvonal egybeesik a két szárhoz tartozó súlyvonallal.
c) Ha egy háromszögben a köré írt kör középpontja ($K$) és a magasságpont ($M$) egybeesik, akkor a háromszög biztosan szabályos.
d) Derékszögű háromszögben a két befogó hossza egyben a háromszög két magasságának hossza is.`,
    steps: [
      {
        text: `**a) IGAZ!** A tengelyes szimmetria miatt a két szár tükörképe egymásnak, ezért a hozzájuk tartozó magasságok egyenlő hosszúak ($m_a = m_b$).`,
      },
      {
        text: `**b) HAMIS!** Egyenlő szárú (nem szabályos) háromszögben **csak az alaphoz tartozó** magasság és súlyvonal esik egybe ($m_c = s_c$), a szárakhoz tartozók külön szakaszok!`,
      },
      {
        text: `**c) IGAZ!** Az általános háromszögben $K$ és $M$ akkor és csak akkor esik egybe, ha mindhárom oldalfelező merőleges átmegy a szemközti csúcson — azaz a háromszög **szabályos**.`,
      },
      {
        text: `**d) IGAZ!** Mivel a két befogó merőleges egymásra ($a \\perp b$), az $a$ befogóhoz tartozó magasság éppen $b$, a $b$ befogóhoz tartozó magasság pedig éppen $a$.`,
      },
    ],
    answer: `a) **Igaz**; b) **Hamis**; c) **Igaz**; d) **Igaz**.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'A derékszögű háromszög köré írt és beírt körének összekeverése',
    wrong: `„Derékszögű háromszögben a beírt kör középpontja van az átfogó felezőpontjában.”`,
    why: `Az átfogó felezőpontja mindhárom csúcstól $\\frac{c}{2}$ távolságra van — tehát a **köré írt kör** középpontja ($K$)! A beírt kör középpontja ($O$) mindig a háromszög **belsejében** van.`,
    right: `Derékszögű háromszögben: **$K = F_c$** (átfogó felezőpontja), **$M = C$** (derékszögű csúcs), és **$O$** belül van ($r = \\frac{a + b - c}{2}$).`,
  },
  {
    type: 'mistake',
    title: 'Egyenlő szárú háromszögben a szárakhoz tartozó vonalakat is egybeesőnek hiszi',
    wrong: `„Az egyenlő szárú háromszögben az $A$ alapcsúcsból induló magasság felezi az $\\alpha$ szöget és a $BC$ szárat is.”`,
    why: `Csak a szimmetriatengely (a $C$ csúcsból az $AB$ alapra húzott vonal) bír egyszerre mind a négy szereppel! Az $A$ csúcsból induló $m_a$, $f_\\alpha$ és $s_a$ három külön szakasz.`,
    right: `Mindig ellenőrizd, melyik az **alap** és melyik két oldal a **szár**: egybeesés **csak az alaphoz** (szárszögből) van!`,
  },
  {
    type: 'mistake',
    title: 'Szabályos háromszögben a magasság felének veszi a köré írt sugarat',
    wrong: `„Ha a szabályos háromszög magassága $m = 12\\text{ cm}$, akkor $R = \\frac{12}{2} = 6\\text{ cm}$.”`,
    why: `A közös középpont egyben **súlypont**, amely nem felezi, hanem **$2 : 1$ arányban harmadolja** a magasságot!`,
    right: `Oszd $3$-mal a magasságot: $r = \\frac{12}{3} = 4\\text{ cm}$ és $R = 2r = \\frac{2}{3} \\cdot 12 = 8\\text{ cm}$!`,
  },
  {
    type: 'mistake',
    title: 'Összekeveri az egy egyenesen levést az egybeeséssel',
    wrong: `„Egyenlő szárú háromszögben $K = O = M = S$.”`,
    why: `Egyenlő szárú háromszögben mind a négy pont a szimmetriatengelyen van (tehát egy egyenesen sorakoznak), de általában négy **különböző** pont.`,
    right: `Egyenlő szárú: $K, O, M, S$ **egy egyenesen**; szabályos: $K = O = M = S$ **egyetlen pontban**.`,
  },
  {
    type: 'tip',
    title: 'Szabályos háromszögben elég egyetlen szám!',
    body: `Ha szabályos háromszögről kapsz egy adatot $m$, $R$, $r$, vagy $S$ távolságok közül, a $2 : 1$ arány miatt fejben azonnal megvan mind a három: ha $r$ az $1$ egység, akkor $R = 2$ egység és $m = 3$ egység!`,
  },

  // ── Így jöhet a felvételin (exam-task) ─────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Felvételi minta — Különleges háromszögek nevezetes vonalai és pontjai',
    points: 6,
    problem: `a) Egy $ABC$ derékszögű háromszögben ($\\sphericalangle C = 90^\\circ$) az átfogó hossza $AB = 20\\text{ cm}$, az egyik befogóhoz tartozó szög pedig $\\sphericalangle CAB = 28^\\circ$. Az átfogó felezőpontja $K$. Mekkora a $CK$ szakasz hossza, és hány fokos a $\\sphericalangle BCK$ szög?
b) Egy szabályos háromszög köré írt körének sugara $R = 8\\text{ cm}$. Mekkora a háromszög magassága ($m$) és a beírt körének sugara ($r$)?
c) Egy egyenlő szárú háromszög szárszöge $76^\\circ$. Mekkora szöget zár be az alaphoz tartozó magasság az egyik szárral?`,
    figure: (
      <RightTriangleSpecialLinesFigure
        mode="circumcenter"
        angleAtA="28°"
        askedAngle="?"
        askedAngleAt="BCK"
        hypLabel="20 cm"
        medianLabel="?"
        title="Az a) feladatrész vázlata: K az átfogó felezőpontja"
        footer="Használd a derékszögű háromszög köré írt körének tulajdonságát!"
      />
    ),
    steps: [
      {
        text: `**a)** Derékszögű háromszögben $K$ a köré írt kör középpontja, így $CK = KA = KB = \\frac{20}{2} = \\mathbf{10\\text{ cm}}$.
Mivel az $ACK$ háromszög egyenlő szárú ($KA = KC$), $\\sphericalangle ACK = \\sphericalangle CAB = 28^\\circ$, amiből:
$$\\sphericalangle BCK = 90^\\circ - 28^\\circ = \\mathbf{62^\\circ}.$$`,
      },
      {
        text: `**b)** Szabályos háromszögben $R = 2r$ és $m = 3r$ (vagyis $R = \\frac{2}{3}m$):
$$r = \\frac{R}{2} = \\frac{8}{2} = \\mathbf{4\\text{ cm}}, \\qquad m = R + r = 8 + 4 = \\mathbf{12\\text{ cm}}.$$`,
      },
      {
        text: `**c)** Egyenlő szárú háromszögben az alaphoz tartozó magasság egyben a szárszög szögfelezője is, tehát a keresett szög a szárszög fele:
$$\\frac{76^\\circ}{2} = \\mathbf{38^\\circ}.$$`,
      },
    ],
    answer: `a) $CK = \\mathbf{10\\text{ cm}}$, $\\sphericalangle BCK = \\mathbf{62^\\circ}$; b) $r = \\mathbf{4\\text{ cm}}$, $m = \\mathbf{12\\text{ cm}}$; c) $\\mathbf{38^\\circ}$.`,
    scoring: [
      `a) 2 pont: 1 pont a $CK = 10\\text{ cm}$ súlyvonalért, 1 pont a $\\sphericalangle BCK = 62^\\circ$ szögért.`,
      `b) 2 pont: 1 pont az $r = 4\\text{ cm}$ beírt sugárért, 1 pont az $m = 12\\text{ cm}$ magasságért.`,
      `c) 2 pont: 1 pont az egybeeső szögfelező tulajdonság alkalmazásáért, 1 pont a $38^\\circ$-os eredményért.`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: `Szeretnéd átismételni az egyenlő szárú, szabályos és derékszögű háromszögek összehasonlító táblázatait és a csapdatáblázatot? Kattints vissza a Tananyag fülre!`,
  },
];
