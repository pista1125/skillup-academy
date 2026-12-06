import type { LessonBlock } from '../../../types';
import {
  EquilateralCentersFigure,
  IsoscelesCoincidentLineFigure,
  RightTriangleSpecialLinesFigure,
  SpecialTrianglesOverviewFigure,
} from './figures';

/**
 * 9.6 Nevezetes vonalak különleges háromszögekben – ELMÉLET (Tananyag fül, csak 8. osztályosoknak: '9-osztaly').
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői karakterre pontosan hivatkozzák!
 */
export const kulonlegesTheory: LessonBlock[] = [
  {
    type: 'text',
    body: `Az általános háromszögben a négy nevezetes vonal (oldalfelező merőleges, szögfelező, magasságvonal, súlyvonal) és a négy nevezetes pont ($K, O, M, S$) általában különböző helyen van. A **különleges háromszögekben** — az **egyenlő szárú**, a **szabályos** és a **derékszögű** háromszögben — azonban több nevezetes vonal **egybeesik**, ami rengeteg extra egyenlőséget és villámgyors szögszámítási lehetőséget ad a felvételin!`,
  },

  // ── 1. Egyenlő szárú háromszög: az egybeeső szimmetriatengely ──
  { type: 'section', title: 'Egyenlő szárú háromszög: az egybeeső szimmetriatengely' },
  {
    type: 'definition',
    term: 'Az egyenlő szárú háromszög szimmetriatengelye',
    body: `Egy egyenlő szárú $ABC$ háromszögben ($AC = BC$) az $AB$ alap $t$ felezőmerőlegese a háromszög **szimmetriatengelye**. Mivel a szimmetriatengely áthalad a $C$ csúcson és merőlegesen felezi az $AB$ alapot, ez az egyetlen egyenes **négy nevezetes vonal szerepét egyszerre tölti be**.`,
  },
  {
    type: 'figure',
    figure: <IsoscelesCoincidentLineFigure showCenters showRightAngle />,
    caption: 'A C-ből az AB alapra húzott szimmetriatengely egyben magasság, súlyvonal, szögfelező és oldalfelező merőleges — ezért K, S, O és M mind ezen az egyenesen sorakozik.',
  },
  {
    type: 'rule',
    title: 'Mit jelent az egybeesés az egyenlő szárú háromszögben?',
    body: `Az $AB$ alaphoz tartozó (a $C$ csúcsból induló) szimmetriatengely **egybeesik** az alábbi négy vonallal:
1. a $C$-ből induló **magasságvonallal** ($m_c \\perp AB$);
2. a $C$-ből induló **súlyvonallal** ($T$ felezi az $AB$ alapot: $AT = TB = \\frac{c}{2}$);
3. a $\\gamma$ szárszög **belső szögfelezőjével** ($\\sphericalangle ACT = \\sphericalangle BCT = \\frac{\\gamma}{2}$);
4. az $AB$ alap **szakaszfelező merőlegesével** ($f_c$).

**Fontos következmények:**
- A négy nevezetes pont ($K, O, M, S$) **mindegyike rajta fekszik** ezen a szimmetriatengelyen (de általános egyenlő szárú háromszögben *nem* esnek egybe, csak egy egyenesen vannak!).
- A tengely két oldalán két **egybevágó derékszögű háromszög** ($\\triangle ATC \\cong \\triangle BTC$) keletkezik, ezért az alapon fekvő szögek egyenlők ($\\alpha = \\beta = 90^\\circ - \\frac{\\gamma}{2}$).
- *Vigyázat:* a két szimmetrikus **szárhoz** tartozó nevezetes vonalak általában **nem** esnek egybe egymással (csak ugyanaz a hosszúságuk párban: $m_a = m_b$, $s_a = s_b$, $f_\\alpha = f_\\beta$).`,
  },
  {
    type: 'mistake',
    title: 'A szárakhoz tartozó nevezetes vonalakat is egybeesőnek hiszi',
    wrong: `„Egy egyenlő szárú háromszögben minden csúcsból egybeesik a magasság, a súlyvonal és a szögfelező.”`,
    why: `Az egyenlő szárú háromszögnek általában csak **1** szimmetriatengelye van (az alap felezőmerőlegese). Az $A$ és $B$ alapcsúcsokból induló magasság, súlyvonal és szögfelező külön vonalak!`,
    right: `Egyenlő szárú háromszögben **csak az alaphoz tartozó** (szárszögből induló) nevezetes vonal egybeeső; mindhárom csúcsból csak a **szabályos** háromszögben esnek egybe.`,
  },

  // ── 2. Szabályos háromszög: közös középpont és a 2 : 1 arány ──
  { type: 'section', title: 'Szabályos háromszög: közös középpont és a 2 : 1 arány' },
  {
    type: 'text',
    body: `A **szabályos (egyenlő oldalú) háromszög** mindhárom oldala egyenlő, tehát bármely két oldalát tekintheted „szárnak”. Emiatt mindhárom csúcsból ugyanaz a csoda történik!`,
  },
  {
    type: 'figure',
    figure: <EquilateralCentersFigure />,
    caption: 'Szabályos háromszögben mind a 4 nevezetes pont egyetlen közös középpontban egyesül (K = O = M = S), és a súlypont-szabály miatt R = 2r.',
  },
  {
    type: 'rule',
    title: 'A szabályos háromszög nevezetes pontjai és a 2 : 1 arány',
    body: `- **Minden vonal egybeesik:** Mindhárom csúcsból a szimmetriatengely egyszerre **magasságvonal, súlyvonal, szögfelező és oldalfelező merőleges** ($m = s = f$).
- **Közös középpont:** Mind a négy nevezetes pont **egyetlen pontban esik egybe**:
$$K = O = M = S.$$
- **A köré írt ($R$) és a beírt ($r$) kör sugara:** Mivel ez a közös pont egyben a **súlypont ($S$)** is, a $2 : 1$ arányú súlypont-harmadolás miatt a magasságot (súlyvonalat) pontosan $2 : 1$ arányban osztja:
$$R = \\frac{2}{3}m, \\qquad r = \\frac{1}{3}m, \\qquad \\text{vagyis} \\qquad R = 2r \\quad \\text{és} \\quad m = 3r = R + r.$$`,
  },
  {
    type: 'tip',
    title: 'Villámszabály szabályos háromszög magasságához',
    body: `Ha a szabályos háromszög magassága adott (pl. $m = 12\\text{ cm}$), **Pitagorasz-tétel nélkül** azonnal tudod a két sugarat: oszd el $3$-mal! A kisebbik rész a beírt kör sugara ($r = 4\\text{ cm}$), a kétszerese a köré írt kör sugara ($R = 8\\text{ cm}$). Fordítva is: ha $r$ adott, akkor $R = 2r$ és $m = 3r$!`,
  },

  // ── 3. Derékszögű háromszög: K az átfogó felezőpontja, M a derékszögű csúcs ──
  { type: 'section', title: 'Derékszögű háromszög: K az átfogó felezőpontja, M a derékszögű csúcs' },
  {
    type: 'text',
    body: `A **derékszögű háromszögben** ($\\sphericalangle C = 90^\\circ$) a nevezetes pontok elhelyezkedése és az átfogóhoz húzott súlyvonal a 8. osztályos felvételik egyik legkedveltebb témaköre.`,
  },
  {
    type: 'figure',
    figure: <RightTriangleSpecialLinesFigure mode="circumcenter" medianLabel="sc = c/2" hypLabel="c" />,
    caption: 'A derékszögű háromszög köré írt körének középpontja az átfogó Fc felezőpontja (Thalész-tétel), így az átfogóhoz tartozó sc súlyvonal maga is sugár: sc = R = c/2.',
  },
  {
    type: 'rule',
    title: 'A derékszögű háromszög három kulcsszabálya',
    body: `Legyen az $ABC$ háromszögben $\\sphericalangle C = 90^\\circ$, a befogók $a = BC$, $b = AC$, az átfogó $c = AB$, az átfogó felezőpontja pedig $F_c$.

1. **Köré írt kör középpontja ($K$) és az átfogóhoz tartozó súlyvonal ($s_c$):**
   A Thalész-tétel megfordítása szerint a köré írt kör középpontja pontosan **az átfogó felezőpontja** ($K = F_c$). Emiatt:
   $$KA = KB = KC = R = \\frac{c}{2}, \\qquad \\text{tehát} \\qquad s_c = \\frac{c}{2}.$$
   *Szögszámítási következmény:* a $CK = s_c$ súlyvonal két **egyenlő szárú háromszögre** ($\triangle ACK$ és $\triangle BCK$) bontja a derékszögű háromszöget! Így $\\sphericalangle ACK = \\alpha$ és $\\sphericalangle BCK = \\beta$.

2. **Magasságpont ($M$):**
   Mivel $AC \\perp BC$, a két befogó maga is **magasságvonal** ($m_a = b$ és $m_b = a$). Ezek a $C$ csúcsban metszik egymást, tehát a magasságpont pontosan **a derékszögű csúcs**:
   $$M = C.$$

3. **Beírt kör sugara ($r$):**
   A beírt kör $O$ középpontja mindig a háromszög belsejében van. A $C$ csúcsnál a körhöz húzott két merőleges sugár egy $r$ oldalú négyzetet vág le a két befogóból, a maradék érintőszakaszok pedig $(a - r)$ és $(b - r)$ hosszúak. Mivel egy külső pontból húzott két érintőszakasz egyenlő, az átfogó hossza $(a - r) + (b - r) = c$, amiből:
   $$r = \\frac{a + b - c}{2}.$$`,
  },
  {
    type: 'figure',
    figure: <RightTriangleSpecialLinesFigure mode="orthocenter" />,
    caption: 'A derékszögű háromszög két befogója merőleges egymásra, így a két befogó egyben magasságvonal is — mindhárom magasság a C csúcsban találkozik (M = C).',
  },
  {
    type: 'figure',
    figure: <RightTriangleSpecialLinesFigure mode="incircle" legALabel="a" legBLabel="b" />,
    caption: 'A derékszögű háromszög beírt körének r sugarát az r = (a + b − c) / 2 képlettel kapjuk meg az egyenlő érintőszakaszokból.',
  },

  // ── 4. Összefoglaló összehasonlító táblázat ────────────────
  { type: 'section', title: 'Összefoglaló összehasonlító táblázat' },
  {
    type: 'figure',
    figure: <SpecialTrianglesOverviewFigure />,
    caption: 'Egyetlen pillantásra: hol vannak a nevezetes pontok egyenlő szárú, szabályos és derékszögű háromszögben.',
  },
  {
    type: 'text',
    body: `Az alábbi táblázat egy helyen foglalja össze az összes vizsgált háromszög nevezetes vonalait és nevezetes pontjait:

| Jellemző | Általános háromszög | Egyenlő szárú ($a = b$) | Szabályos ($a = b = c$) | Derékszögű ($\\gamma = 90^\\circ$) |
|---|---|---|---|---|
| **Szimmetriatengelyek száma** | $0$ | $1$ (az alaphoz) | $3$ (mindhárom oldalhoz) | $0$ (kivéve ha egyenlő szárú: $1$) |
| **Egybeeső nevezetes vonalak** | Nincsenek | $m_c = s_c = f_\\gamma = f_c$ | Mindhárom csúcsból $m = s = f$ | Befogók = magasságok ($m_a = b$, $m_b = a$) |
| **Köré írt kör kp. ($K$)** | Oldalfelező merőlegesek metszésp. | A szimmetriatengelyen | A közös középpont ($R = \\frac{2}{3}m$) | **Az átfogó felezőpontja** ($R = \\frac{c}{2}$) |
| **Beírt kör kp. ($O$)** | Szögfelezők metszéspontja | A szimmetriatengelyen | A közös középpont ($r = \\frac{1}{3}m$) | Belül ($r = \\frac{a + b - c}{2}$) |
| **Magasságpont ($M$)** | Hegyes: belül; Tompa: kívül | A szimmetriatengelyen | A közös középpont ($M = K = O = S$) | **A derékszögű csúcs ($M = C$)** |
| **Súlypont ($S$)** | Belül ($2 : 1$ arányban oszt) | A szimmetriatengelyen | A közös középpont ($R = 2r$) | Belül; az átfogóra $s_c = \\frac{c}{2}$ |`,
  },

  // ── Összefoglalás ──────────────────────────────────────────
  {
    type: 'summary',
    items: [
      `**Egyenlő szárú háromszög:** az alaphoz tartozó szimmetriatengely egyszerre magasság, súlyvonal, szögfelező és alapfelező merőleges; mind a 4 nevezetes pont ($K, O, M, S$) ezen a tengelyen van.`,
      `**Szabályos háromszög:** mindhárom csúcsból minden nevezetes vonal egybeesik, $K = O = M = S$, és a magasság $2 : 1$ arányú osztása miatt $R = \\frac{2}{3}m$, $r = \\frac{1}{3}m$, azaz **$R = 2r$** és **$m = 3r$**.`,
      `**Derékszögű háromszög:** $K$ az **átfogó felezőpontja** ($s_c = R = \\frac{c}{2}$, két egyenlő szárú rész-háromszöggel), $M$ a **derékszögű csúcs**, és $r = \\frac{a + b - c}{2}$.`,
    ],
  },

  // ── Villámellenőrzés ───────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Melyik háromszögben esik egybe **mind a négy** nevezetes pont ($K = O = M = S$)?`,
        options: ['Egyenlő szárú háromszögben', 'Szabályos háromszögben', 'Derékszögű háromszögben'],
        correct: 1,
        feedback: `Egyenlő szárú háromszögben $K, O, M, S$ egy egyenesen vannak, de csak a **szabályos** (egyenlő oldalú) háromszögben esnek egybe egyetlen pontban.`,
      },
      {
        question: `Egy szabályos háromszög beírt körének sugara $r = 3{,}5\\text{ cm}$. Mekkora a magassága ($m$)?`,
        options: ['$7\\text{ cm}$', '$10{,}5\\text{ cm}$', '$14\\text{ cm}$'],
        correct: 1,
        feedback: `Szabályos háromszögben $r = \\frac{1}{3}m$, ezért a magasság a beírt kör sugarának háromszorosa: $m = 3 \\cdot 3{,}5 = \\mathbf{10{,}5\\text{ cm}}$.`,
      },
      {
        question: `Egy derékszögű háromszög átfogója $18\\text{ cm}$. Mekkora az átfogóhoz tartozó $s_c$ súlyvonal hossza?`,
        options: ['$6\\text{ cm}$', '$9\\text{ cm}$', '$12\\text{ cm}$'],
        correct: 1,
        feedback: `Derékszögű háromszögben az átfogóhoz tartozó súlyvonal megegyezik a köré írt kör sugarával, vagyis az átfogó felével: $s_c = R = \\frac{18}{2} = \\mathbf{9\\text{ cm}}$.`,
      },
      {
        question: `Hol található a derékszögű háromszög **magasságpontja** ($M$)?`,
        options: ['Az átfogó felezőpontjában', 'A derékszögű csúcsban', 'A háromszög belsejében'],
        correct: 1,
        feedback: `A derékszögű háromszög két befogója merőleges egymásra, így maguk is magasságvonalak; metszéspontjuk a **derékszögű csúcs** ($M = C$).`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön az egyenlő szárú, szabályos és derékszögű háromszögekre épülő felvételi mintapéldákat!`,
  },
];
