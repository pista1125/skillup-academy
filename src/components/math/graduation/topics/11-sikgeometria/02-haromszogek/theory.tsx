import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  AltitudesOrthocenterFigure,
  AngleBisectorPythagorasProofFigure,
  AngleSumFigure,
  CircumcircleFigure,
  IncircleFigure,
  MediansCentroidFigure,
  PythagorasSpecialTrianglesFigure,
  TriangleInequalityFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 11.2 Háromszögek, Pitagorasz-tétel – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const haromszogekTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `A háromszögek tulajdonságai és a **Pitagorasz-tétel** a középszintű érettségi geometriai feladatainak leggyakoribb építőkövei. Az I. részben rendszeresen kérdeznek **szögszámítást** (belső és külső szögek, egyenlő szárú háromszög), **háromszög-egyenlőtlenséget**, a **súlypont $2:1$ arányát**, illetve **Pitagorasz-tételre** épülő távolság- és magasságszámítást. A II. részben szinte minden sík- és térgeometriai feladatban felbukkan egy derékszögű háromszög, a köré írt vagy beírt kör sugara, vagy a nevezetes ($30^\\circ - 60^\\circ - 90^\\circ$, $45^\\circ - 45^\\circ - 90^\\circ$) háromszögek aránya.`,
    typicalTasks: [
      'Egy egyenlő szárú háromszög egyik szöge $40^\\circ$. Mekkorák lehetnek a többi szögei? (Figyelj a két esetre!)',
      'Eldönthető-e, hogy $5\\text{ cm}$, $8\\text{ cm}$ és $13\\text{ cm}$ hosszúságú szakaszokból szerkeszthető-e háromszög?',
      'Egy derékszögű háromszög befogói $6\\text{ cm}$ és $8\\text{ cm}$. Számítsd ki az átfogót, az átfogóhoz tartozó magasságot, valamint a köré írt és beírt kör sugarát!',
      'Egy egyenlő oldalú háromszög oldala $12\\text{ cm}$. Határozd meg a magasságát, a területét és a súlypont csúcsoktól mért távolságát!',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a középszintű számítási rutin mellett elvárás a **nevezetes pontok létezésére vonatkozó tételek bizonyítása** (oldalfelező merőlegesek, belső szögfelezők, súlyvonalak $2:1$ aránya, magasságvonalak egy pontban való metszése), a **Pitagorasz-tétel bizonyítása** (szóbeli érettségin is kiemelt tétel!), valamint a **szögfelezőtétel** bizonyítása és alkalmazása oldal- vagy szakaszhossz-számítási és bizonyítási feladatokban.`,
    typicalTasks: [
      'Bizonyítsd be, hogy egy háromszög három oldalfelező merőlegese egy pontban metszi egymást, és ez a pont a köré írt kör középpontja!',
      'Bizonyítsd be a Pitagorasz-tételt területek egyenlőségével (átdarabolással) vagy hasonló háromszögek segítségével!',
      'Az $ABC$ háromszög oldalai $a = 10\\text{ cm}$, $b = 14\\text{ cm}$, $c = 12\\text{ cm}$. A $C$ csúcsból húzott belső szögfelező milyen hosszúságú részekre osztja az $AB$ oldalt?',
      'Bizonyítsd be, hogy a háromszög súlyvonalai egy pontban metszik egymást, és a súlypont minden súlyvonalat a csúcstól kezdve $2:1$ arányban oszt!',
    ],
  },
  {
    type: 'text',
    body: `A **háromszög** a legegyszerűbb sokszög, mégis a teljes sík- és térgeometria alapja: minden sokszög felbontható háromszögekre, és a legtöbb távolság- vagy szögszámítás végül egy ügyesen kiválasztott (gyakran derékszögű) háromszögre vezet vissza. Ebben a leckében rendszerezzük a háromszögek szögeit, oldalegyenlőtlenségeit, négy nevezetes vonalcsoportját és pontját, a beírt és köré írt kört, a Pitagorasz-tételt és megfordítását, emelt szinten pedig a szögfelezőtételt és a kulcstételek bizonyításait.`,
  },

  // ── 1. Háromszögek osztályozása ──────────────────────────────
  { type: 'section', title: 'Háromszögek osztályozása' },
  {
    type: 'definition',
    term: 'Háromszög és jelölései',
    body: `Három, nem egy egyenesre eső $A$, $B$, $C$ pont (a **csúcsok**) és az őket összekötő $AB$, $BC$, $CA$ szakaszok (az **oldalak**) által határolt síkidomot **háromszögnek** nevezzük. A szokásos jelölés szerint az $A$, $B$, $C$ csúcsokkal **szemközti** oldalak hossza rendre $a$, $b$, $c$, a csúcsoknál lévő belső szögek pedig $\\alpha$, $\\beta$, $\\gamma$.`,
  },
  {
    type: 'rule',
    title: 'Osztályozás oldalak és szögek szerint',
    body: `A háromszögeket két egymástól független szempont szerint szoktuk csoportosítani:

| Szempont | Típus | Jellemző tulajdonság |
| --- | --- | --- |
| **Oldalak szerint** | Általános | Mindhárom oldala különböző ($a \\neq b \\neq c \\neq a$) |
| | Egyenlő szárú | Van két egyenlő hosszú oldala (szárak); az alapon fekvő két szög egyenlő |
| | Szabályos (egyenlő oldalú) | Mindhárom oldala egyenlő ($a = b = c$), minden szöge $60^\\circ$ |
| **Szögek szerint** | Hegyesszögű | Mindhárom belső szöge hegyesszög ($< 90^\\circ$) |
| | Derékszögű | Egy belső szöge $90^\\circ$ (a két másik hegyesszög összege $90^\\circ$) |
| | Tompaszögű | Egy belső szöge tompaszög ($> 90^\\circ$), a másik kettő hegyesszög |`,
  },
  {
    type: 'tip',
    title: 'Az egyenlő szárú háromszög szimmetriatengelye',
    body: `Egyenlő szárú háromszögben az alap felezőpontját a csúcsszöggel összekötő szakasz **egyszerre** magasság, súlyvonal, szögfelező és az alap oldalfelező merőlegese. Ez két egybevágó derékszögű háromszögre vágja a háromszöget — szinte minden egyenlő szárú feladathoz ezt a magasságot érdemes elsőként behúzni!`,
  },

  // ── 2. Belső és külső szögek ─────────────────────────────────
  { type: 'section', title: 'Belső és külső szögek' },
  {
    type: 'rule',
    title: 'A belső szögek összege',
    body: `Minden háromszög belső szögeinek összege $180^\\circ$:

$$
\\alpha + \\beta + \\gamma = 180^\\circ.
$$

**Bizonyítás ötlete:** Húzzunk a $C$ csúcson át az $AB$ oldallal párhuzamos $e$ egyenest! A párhuzamos szelők váltószögei miatt a $C$ csúcsnál keletkező három egymás melletti szög éppen $\\alpha$, $\\gamma$ és $\\beta$, amelyek együtt egyenesszöget alkotnak, így összegük $180^\\circ$.`,
  },
  {
    type: 'definition',
    term: 'Külső szög',
    body: `A háromszög egy csúcsánál lévő **külső szög** az adott belső szög **mellékszöge**: az egyik oldal és a másik oldal meghosszabbítása által bezárt szög. Ha a belső szögek $\\alpha, \\beta, \\gamma$, akkor a hozzájuk tartozó külső szögek $\\alpha' = 180^\\circ - \\alpha$, $\\beta' = 180^\\circ - \\beta$, $\\gamma' = 180^\\circ - \\gamma$.`,
  },
  {
    type: 'rule',
    title: 'Külső szög tétele és a külső szögek összege',
    body: `1. **Külső szög tétele:** A háromszög bármely külső szöge egyenlő a nem mellette fekvő két belső szög összegével:
$$
\\alpha' = \\beta + \\gamma, \\qquad \\beta' = \\alpha + \\gamma, \\qquad \\gamma' = \\alpha + \\beta.
$$
2. **Külső szögek összege:** A háromszög három (minden csúcsból egy-egy) külső szögének összege mindig $360^\\circ$:
$$
\\alpha' + \\beta' + \\gamma' = 3 \\cdot 180^\\circ - (\\alpha + \\beta + \\gamma) = 540^\\circ - 180^\\circ = 360^\\circ.
$$`,
  },
  {
    type: 'figure',
    figure: <AngleSumFigure />,
    caption: 'Balra: a C csúcson át húzott párhuzamos azonnal láthatóvá teszi, hogy α + β + γ = 180°. Jobbra: a külső szög a nem mellette fekvő két belső szög összege.',
  },
  {
    type: 'tip',
    title: 'Kettős megoldás egyenlő szárú háromszögnél',
    body: `Ha egy egyenlő szárú háromszög egyik szöge hegyesszög (pl. $50^\\circ$), és a feladat **nem** mondja meg, hogy ez szárszög vagy alapon fekvő szög-e, akkor **két különböző háromszög** is létezik: $(50^\\circ, 50^\\circ, 80^\\circ)$ és $(50^\\circ, 65^\\circ, 65^\\circ)$. Ha viszont a megadott szög $\\ge 90^\\circ$ (pl. $100^\\circ$), akkor az **csak** a szárak közötti szög lehet, mert két tompaszög összege már meghaladná a $180^\\circ$-ot.`,
  },

  // ── 3. Háromszög-egyenlőtlenség és oldal–szög viszonyok ──────
  { type: 'section', title: 'Háromszög-egyenlőtlenség és oldal–szög viszonyok' },
  {
    type: 'rule',
    title: 'Háromszög-egyenlőtlenség',
    body: `Három pozitív $a, b, c$ hosszúságú szakaszból pontosan akkor szerkeszthető háromszög, ha bármely két oldal összege **szigorúan nagyobb** a harmadik oldalnál:

$$
a + b > c, \\qquad a + c > b, \\qquad b + c > a.
$$

Ezzel egyenértékű, hogy ha $a$ és $b$ adott, a harmadik $c$ oldalra fennáll:

$$
|a - b| < c < a + b.
$$`,
  },
  {
    type: 'tip',
    title: 'Gyors ellenőrzés: elég a két rövidebbet összeadni!',
    body: `Ha a három oldalhosszt nagyságrendbe rendezed ($a \\le b \\le c$), akkor a másik két egyenlőtlenség automatikusan teljesül. **Elég egyetlen feltételt ellenőrizni:** a két rövidebb oldal összege szigorúan nagyobb-e a leghosszabbnál ($a + b > c$)! Ha $a + b = c$, a három pont egy egyenesre esik (nem háromszög).`,
  },
  {
    type: 'rule',
    title: 'Oldalak és szemközti szögek kapcsolata',
    body: `Minden háromszögben **nagyobb oldallal szemben nagyobb szög** fekszik, és megfordítva, **nagyobb szöggel szemben nagyobb oldal** van; egyenlő oldalakkal szemben egyenlő szögek állnak:

$$
a > b \\iff \\alpha > \\beta, \\qquad a = b \\iff \\alpha = \\beta.
$$

Következmény: derékszögű háromszögben az átfogó mindig a leghosszabb oldal (mert a $90^\\circ$ a legnagyobb szög), tompaszögű háromszögben pedig a tompaszöggel szemközti oldal a leghosszabb.`,
  },
  {
    type: 'figure',
    figure: <TriangleInequalityFigure />,
    caption: 'Balra: a 4, 5, 7 oldalakból záródik a háromszög, míg a 3, 4, 7 szakaszok egyenesbe simulnak. Jobbra: a legnagyobb oldal (c) mindig a legnagyobb szöggel (γ) szemben áll.',
  },
  {
    type: 'check',
    questions: [
      {
        question: `Melyik számhármas **NEM** lehet egy háromszög három oldalának hossza?`,
        options: ['$5, 6, 10$', '$4, 7, 11$', '$8, 8, 15$', '$6, 8, 10$'],
        correct: 1,
        feedback: `A $4, 7, 11$ esetben $4 + 7 = 11$, ami nem szigorúan nagyobb a leghosszabb oldalnál, így nem alkotnak háromszöget.`,
      },
      {
        question: `Egy háromszög két belső szöge $48^\\circ$ és $75^\\circ$. Mekkora a harmadik csúcsnál lévő **külső szög**?`,
        options: ['$57^\\circ$', '$123^\\circ$', '$132^\\circ$', '$105^\\circ$'],
        correct: 1,
        feedback: `A külső szög tétele szerint a harmadik csúcsnál lévő külső szög közvetlenül a másik két belső szög összege: $48^\\circ + 75^\\circ = 123^\\circ$.`,
      },
      {
        question: `Az $ABC$ háromszögben $a = 9\\text{ cm}$, $b = 12\\text{ cm}$, $c = 7\\text{ cm}$. Melyik szög a legkisebb?`,
        options: ['$\\alpha$', '$\\beta$', '$\\gamma$', 'Nem dönthető el'],
        correct: 2,
        feedback: `A legkisebb oldal a $c = 7\\text{ cm}$, így a vele szemközti $\\gamma$ szög a legkisebb.`,
      },
    ],
  },

  // ── 4. Magasságok és a magasságpont ──────────────────────────
  { type: 'section', title: 'Magasságok és a magasságpont' },
  {
    type: 'definition',
    term: 'Magasság és magasságpont',
    body: `A háromszög egy csúcsából a szemközti oldal egyenesére bocsátott merőleges szakaszt **magasságnak** (jelölése $m_a, m_b, m_c$), egyenesét pedig **magasságvonalnak** nevezzük. A három magasságvonal egy közös pontban, a **magasságpontban** ($M$) metszi egymást.`,
  },
  {
    type: 'rule',
    title: 'A magasságpont helyzete és a területkapcsolat',
    body: `A magasságpont helyzete a háromszög szögfajtájától függ:
- **Hegyesszögű** háromszögben $M$ a háromszög **belsejében** van.
- **Derékszögű** háromszögben $M$ a **derékszögű csúcs** (mert a két befogó egymás magassága!).
- **Tompaszögű** háromszögben $M$ a háromszögön **kívül** van (a két hegyesszögű csúcsból húzott magasság a szemközti oldal meghosszabbítását metszi).

Mivel a háromszög területe bármelyik oldal és a hozzá tartozó magasság szorzatának fele:
$$
T = \\frac{a \\cdot m_a}{2} = \\frac{b \\cdot m_b}{2} = \\frac{c \\cdot m_c}{2} \\quad \\Longrightarrow \\quad a \\cdot m_a = b \\cdot m_b = c \\cdot m_c.
$$
Tehát a **hosszabb oldalhoz rövidebb magasság** tartozik (fordított arányosság)!`,
  },
  {
    type: 'figure',
    figure: <AltitudesOrthocenterFigure />,
    caption: 'Balra: hegyesszögű háromszögben a három magasság a háromszögön belül, M-ben metszi egymást. Jobbra: tompaszögű háromszögben a magasságvonalak meghosszabbításai a háromszögön kívül metszik egymást.',
  },
  {
    type: 'tip',
    title: 'Derékszögű háromszög átfogóhoz tartozó magassága',
    body: `Derékszögű háromszögben a terület kétféle felírása aranyat ér:
$$
T = \\frac{a \\cdot b}{2} = \\frac{c \\cdot m_c}{2} \\quad \\Longrightarrow \\quad m_c = \\frac{a \\cdot b}{c}.
$$
Ezzel a képlettel egyetlen osztással megkapod az átfogóhoz tartozó magasságot (pl. $6, 8, 10$ esetén $m_c = \\frac{6 \\cdot 8}{10} = 4{,}8$).`,
  },

  // ── 5. Súlyvonalak, súlypont és a középvonal tétele ──────────
  { type: 'section', title: 'Súlyvonalak, súlypont és a középvonal tétele' },
  {
    type: 'definition',
    term: 'Súlyvonal, súlypont és középvonal',
    body: `- A háromszög egy csúcsát a szemközti oldal felezőpontjával összekötő szakasz a **súlyvonal** ($s_a, s_b, s_c$).
- A három súlyvonal közös metszéspontja a **súlypont** ($S$), amely **minden** háromszögben (tompaszögűben is!) a háromszög **belsejében** helyezkedik el.
- A háromszög két oldalfelező pontját összekötő szakasz a **középvonal**.`,
  },
  {
    type: 'rule',
    title: 'A súlypont osztási aránya és a középvonal tétele',
    body: `1. **Súlypont tétele:** A súlypont minden súlyvonalat a **csúcstól kezdve $2:1$ arányban** oszt:
$$
AS : SF_a = BS : SF_b = CS : SF_c = 2 : 1.
$$
Vagyis a csúcstól a súlypontig a teljes súlyvonal $\\frac{2}{3}$-a, a súlyponttól az oldalfelező pontig pedig az $\\frac{1}{3}$-a van.

2. **Területfelezés:** Minden súlyvonal két **egyenlő területű** háromszögre osztja a háromszöget (mert az alapjuk és a magasságuk is megegyezik), a három súlyvonal együtt pedig **6 egyenlő területű** kis háromszögre darabolja fel a nagy háromszöget.

3. **Középvonal tétele:** A háromszög bármely középvonala **párhuzamos** a harmadik oldallal, és hossza annak **fele**:
$$
F_a F_b \\parallel AB \\qquad \\text{és} \\qquad F_a F_b = \\frac{AB}{2} = \\frac{c}{2}.
$$`,
  },
  {
    type: 'figure',
    figure: <MediansCentroidFigure />,
    caption: 'Balra: a súlypont minden súlyvonalat 2 : 1 arányban oszt (a hosszabb darab a csúcs felől van). Jobbra: a középvonal párhuzamos a harmadik oldallal és feleakkora.',
  },
  {
    type: 'tip',
    title: 'Derékszögű háromszög átfogóhoz tartozó súlyvonala',
    body: `Derékszögű háromszögben az átfogó felezőpontja egyben a köré írt kör középpontja ($O$), ezért az átfogóhoz tartozó súlyvonal hossza **pontosan az átfogó fele**:
$$
s_c = \\frac{c}{2} = R.
$$
Ez a gyors összefüggés nagyon sok érettségi feladatban spórol meg hosszú számolást!`,
  },

  // ── 6. Oldalfelező merőlegesek és a köré írt kör ─────────────
  { type: 'section', title: 'Oldalfelező merőlegesek és a köré írt kör' },
  {
    type: 'definition',
    term: 'Köré írt kör',
    body: `A háromszög három csúcsán áthaladó kört a háromszög **köré írt körének** nevezzük. Középpontja ($O$) a három **oldalfelező merőleges** közös metszéspontja, sugara $R = OA = OB = OC$.`,
  },
  {
    type: 'rule',
    title: 'A köré írt kör középpontjának helyzete',
    body: `Mivel az oldalfelező merőleges minden pontja egyenlő távolságra van az oldal két végpontjától, két oldalfelező merőleges metszéspontja mindhárom csúcstól egyenlő ($R$) távolságra van, tehát rajta fekszik a harmadik oldalfelező merőlegesen is.

Az $O$ középpont helyzete a háromszög szögfajtájától függ:
- **Hegyesszögű** háromszögben $O$ a háromszögön **belül** van.
- **Derékszögű** háromszögben $O$ az **átfogó felezőpontja** (Thalész-tétel), így $R = \\frac{c}{2}$.
- **Tompaszögű** háromszögben $O$ a háromszögön **kívül** van.`,
  },
  {
    type: 'figure',
    figure: <CircumcircleFigure />,
    caption: 'Balra: az oldalfelező merőlegesek O-ban metszik egymást, amely mindhárom csúcstól R távolságra van. Jobbra: derékszögű háromszögben O az átfogó felezőpontja.',
  },

  // ── 7. Szögfelezők és a beírt kör ────────────────────────────
  { type: 'section', title: 'Szögfelezők és a beírt kör' },
  {
    type: 'definition',
    term: 'Beírt kör',
    body: `A háromszög mindhárom oldalát belülről érintő kört a háromszög **beírt körének** nevezzük. Középpontja ($I$) a három **belső szögfelező** közös metszéspontja, amely **minden** háromszögben a háromszög **belsejében** helyezkedik el. Sugarát $r$-rel jelöljük.`,
  },
  {
    type: 'rule',
    title: 'A beírt kör sugara és az érintőszakaszok',
    body: `1. **Terület és beírt kör sugara:** Ha a háromszöget az $I$ pontból a csúcsokba húzott szakaszokkal három kis háromszögre ($IAB$, $IBC$, $ICA$) bontjuk, mindegyiknek a magassága éppen $r$:
$$
T = \\frac{a \\cdot r}{2} + \\frac{b \\cdot r}{2} + \\frac{c \\cdot r}{2} = \\frac{a + b + c}{2} \\cdot r = s \\cdot r \\quad \\Longrightarrow \\quad r = \\frac{T}{s},
$$
ahol $s = \\frac{a + b + c}{2}$ a háromszög félkerülete.

2. **Derékszögű háromszög beírt körének sugara:** Ha $a, b$ a befogók és $c$ az átfogó, akkor a két befogó érintőszakaszaiból egy $r$ oldalú négyzet alakul ki a derékszögű csúcsnál, így:
$$
r = \\frac{a + b - c}{2}.
$$

3. **Érintőszakaszok egyenlősége:** Egy csúcsból a beírt körhöz húzott két érintőszakasz egyenlő hosszú: az $A$, $B$, $C$ csúcsokból induló érintőszakaszok rendre $s - a$, $s - b$ és $s - c$ hosszúságúak.`,
  },
  {
    type: 'figure',
    figure: <IncircleFigure />,
    caption: 'A belső szögfelezők I-ben metszik egymást; az érintési pontokba húzott sugarak merőlegesek az oldalakra, és minden csúcsból két-két egyenlő érintőszakasz indul.',
  },
  {
    type: 'tip',
    title: 'Szabályos háromszögben minden nevezetes pont egybeesik!',
    body: `Szabályos háromszögben az $M$, $S$, $O$ és $I$ pontok **ugyanaz a pont**! Mivel a magasság egyben súlyvonal is, a súlypont $2:1$ aránya miatt a köré írt és beírt kör sugara azonnal adódik a magasságból:
$$
m = \\frac{\\sqrt{3}}{2} a, \\qquad R = \\frac{2}{3} m = \\frac{\\sqrt{3}}{3} a, \\qquad r = \\frac{1}{3} m = \\frac{\\sqrt{3}}{6} a, \\qquad R = 2r.
$$`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy háromszög egyik súlyvonalának hossza $18\\text{ cm}$. Milyen messze van a súlypont a csúcstól?`,
        options: ['$6\\text{ cm}$', '$9\\text{ cm}$', '$12\\text{ cm}$', '$15\\text{ cm}$'],
        correct: 2,
        feedback: `A súlypont $2:1$ arányban oszt a csúcstól kezdve, tehát a csúcstól való távolság $\\frac{2}{3} \\cdot 18 = 12\\text{ cm}$.`,
      },
      {
        question: `Mely két nevezetes pont van **MINDIG** (tompaszögű háromszögben is) a háromszögön belül?`,
        options: [
          'A magasságpont ($M$) és a köré írt kör középpontja ($O$)',
          'A súlypont ($S$) és a beírt kör középpontja ($I$)',
          'A súlypont ($S$) és a magasságpont ($M$)',
          'A köré írt ($O$) és a beírt ($I$) kör középpontja',
        ],
        correct: 1,
        feedback: `A súlypont ($S$) és a beírt kör középpontja ($I$) minden háromszögben belül van; tompaszögű háromszögben $M$ és $O$ kívülre kerül.`,
      },
      {
        question: `Egy háromszög oldalai $6\\text{ cm}$, $8\\text{ cm}$ és $10\\text{ cm}$ (derékszögű, területe $24\\text{ cm}^2$). Mennyi a beírt körének sugara?`,
        options: ['$2\\text{ cm}$', '$2{,}5\\text{ cm}$', '$3\\text{ cm}$', '$5\\text{ cm}$'],
        correct: 0,
        feedback: `A félkerület $s = \\frac{6+8+10}{2} = 12\\text{ cm}$, így $r = \\frac{T}{s} = \\frac{24}{12} = 2\\text{ cm}$. (Ellenőrzés: $r = \\frac{6+8-10}{2} = 2\\text{ cm}$.)`,
      },
    ],
  },

  // ── 8. A Pitagorasz-tétel és megfordítása ────────────────────
  { type: 'section', title: 'A Pitagorasz-tétel és megfordítása' },
  {
    type: 'rule',
    title: 'Pitagorasz-tétel és megfordítása',
    body: `1. **Pitagorasz-tétel:** Minden derékszögű háromszögben a két befogó ($a, b$) négyzetének összege egyenlő az átfogó ($c$) négyzetével:
$$
a^2 + b^2 = c^2.
$$

2. **A Pitagorasz-tétel megfordítása:** Ha egy háromszög oldalaira teljesül, hogy $a^2 + b^2 = c^2$, akkor a háromszög **derékszögű**, és a derékszög a $c$ oldallal szemben fekszik.

3. **Általánosítás (szögfajta eldöntése oldalakból):** Ha $c$ a **leghosszabb** oldal ($a \\le b \\le c$), akkor:
- $a^2 + b^2 > c^2 \\iff$ **hegyesszögű** a háromszög,
- $a^2 + b^2 = c^2 \\iff$ **derékszögű** a háromszög,
- $a^2 + b^2 < c^2 \\iff$ **tompaszögű** a háromszög.`,
  },
  {
    type: 'tip',
    title: 'Pitagoraszi számhármasok fejből',
    body: `Az érettségi feladatok többsége „szép” egész oldalú derékszögű háromszögekre épül. Érdemes kívülről ismerni a négy leggyakoribb alaphármast (és azok többszöröseit):
- **$(3; 4; 5)$** — és pl. $(6; 8; 10)$, $(9; 12; 15)$, $(15; 20; 25)$
- **$(5; 12; 13)$** — és pl. $(10; 24; 26)$
- **$(8; 15; 17)$**
- **$(7; 24; 25)$**`,
  },

  // ── 9. Nevezetes derékszögű háromszögek ──────────────────────
  { type: 'section', title: 'Nevezetes derékszögű háromszögek' },
  {
    type: 'rule',
    title: 'A két nevezetes derékszögű háromszög oldalarányai',
    body: `1. **Egyenlő szárú derékszögű háromszög ($45^\\circ - 45^\\circ - 90^\\circ$, „félnégyzet”):**
Ha a befogók hossza $a$, akkor az átfogó (egy $a$ oldalú négyzet átlója):
$$
c = \\sqrt{a^2 + a^2} = a\\sqrt{2}.
$$
Oldalarány: $a : a : a\\sqrt{2} = 1 : 1 : \\sqrt{2}$.

2. **Félszabályos háromszög ($30^\\circ - 60^\\circ - 90^\\circ$):**
Egy $2a$ oldalú szabályos háromszög fele. A $30^\\circ$-os szöggel szemközti befogó az átfogó fele ($a$), a $60^\\circ$-os szöggel szemközti befogó pedig a szabályos háromszög magassága ($a\\sqrt{3}$):
$$
a^2 + (a\\sqrt{3})^2 = a^2 + 3a^2 = 4a^2 = (2a)^2.
$$
Oldalarány: $a : a\\sqrt{3} : 2a = 1 : \\sqrt{3} : 2$.`,
  },
  {
    type: 'figure',
    figure: <PythagorasSpecialTrianglesFigure />,
    caption: 'A Pitagorasz-tétel és a két leggyakoribb nevezetes derékszögű háromszög: a 45°–45°–90°-os félnégyzet és a 30°–60°–90°-os félszabályos háromszög.',
  },
  {
    type: 'tip',
    title: 'Gyors visszafejtés az átfogóból',
    body: `- Ha egy $45^\\circ - 45^\\circ - 90^\\circ$-os háromszögben az átfogó $c$ adott, a befogó $a = \\frac{c}{\\sqrt{2}} = \\frac{c\\sqrt{2}}{2}$.
- Ha egy $30^\\circ - 60^\\circ - 90^\\circ$-os háromszögben a $60^\\circ$-os szöggel szemközti oldal ($m$) adott, először oszd el $\\sqrt{3}$-mal a rövidebb befogóhoz ($a = \\frac{m}{\\sqrt{3}} = \\frac{m\\sqrt{3}}{3}$), majd szorozd $2$-vel az átfogóhoz!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Milyen szögfajtájú a $7\\text{ cm}$, $8\\text{ cm}$ és $11\\text{ cm}$ oldalú háromszög?`,
        options: ['Hegyesszögű', 'Derékszögű', 'Tompaszögű', 'Nem létezik ilyen háromszög'],
        correct: 2,
        feedback: `$7 + 8 > 11$, tehát létezik. Viszont $7^2 + 8^2 = 49 + 64 = 113 < 121 = 11^2$, ezért tompaszögű.`,
      },
      {
        question: `Egy $30^\\circ - 60^\\circ - 90^\\circ$-os derékszögű háromszög átfogója $14\\text{ cm}$. Mekkora a hosszabbik befogója?`,
        options: ['$7\\text{ cm}$', '$7\\sqrt{2}\\text{ cm}$', '$7\\sqrt{3}\\text{ cm}$', '$14\\sqrt{3}\\text{ cm}$'],
        correct: 2,
        feedback: `A $30^\\circ$-kal szemközti rövidebb befogó az átfogó fele ($7\\text{ cm}$), a $60^\\circ$-kal szemközti hosszabb befogó pedig ennek $\\sqrt{3}$-szorosa, azaz $7\\sqrt{3}\\text{ cm}$.`,
      },
      {
        question: `Egy derékszögű háromszög átfogója $13\\text{ cm}$, egyik befogója $5\\text{ cm}$. Mekkora a másik befogó?`,
        options: ['$8\\text{ cm}$', '$12\\text{ cm}$', '$\\sqrt{194}\\text{ cm}$', '$14\\text{ cm}$'],
        correct: 1,
        feedback: `A befogóhoz kivonunk: $b = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = \\sqrt{144} = 12\\text{ cm}$ (az $(5; 12; 13)$ pitagoraszi hármas).`,
      },
    ],
  },

  // ── 10. A szögfelezőtétel és alkalmazásai (EMELT) ────────────
  { type: 'section', levels: EMELT, title: 'A szögfelezőtétel és alkalmazásai' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Belső szögfelezőtétel',
    body: `Egy háromszög bármely belső szögfelezője a szemközti oldalt a **szomszédos oldalak arányában** osztja ketté. Ha a $C$ csúcsból húzott belső szögfelező a $D$ pontban metszi az $AB$ oldalt, és $BD = x$, $DA = y$, akkor:

$$
\\frac{BD}{DA} = \\frac{BC}{AC}, \\qquad \\text{azaz} \\qquad \\frac{x}{y} = \\frac{a}{b}.
$$

**Bizonyítás (párhuzamossal):** Húzzunk az $A$ csúcson át a $CD$ szögfelezővel párhuzamos egyenest, amely a $BC$ egyenes meghosszabbítását az $E$ pontban metszi!
1. Mivel $AE \\parallel CD$, egyállású szögek miatt $\\angle CEA = \\angle BCD = \\frac{\\gamma}{2}$, váltószögek miatt pedig $\\angle CAE = \\angle ACD = \\frac{\\gamma}{2}$.
2. Így az $ACE$ háromszög egyenlő szárú, vagyis $CE = CA = b$.
3. Az $ABE$ háromszögben a $CD \\parallel AE$ párhuzamos szelő miatt a párhuzamos szelők tétele szerint:
$$
\\frac{BD}{DA} = \\frac{BC}{CE} = \\frac{a}{b}.
$$`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Külső szögfelezőtétel (kiegészítés)',
    body: `Ha $a \\neq b$, akkor a $C$ csúcsnál lévő **külső szögfelező** az $AB$ oldal meghosszabbítását olyan $D'$ pontban metszi, amelyre szintén igaz:
$$
\\frac{BD'}{AD'} = \\frac{a}{b}.
$$
A belső ($CD$) és külső ($CD'$) szögfelező merőleges egymásra, mert két mellékszög felének összege $\\frac{\\gamma + (180^\\circ - \\gamma)}{2} = 90^\\circ$.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Melyik szelet melyik oldalhoz tartozik?',
    body: `A szögfelezőtételnél soha ne cseréld fel az arányt: a $D$ pont által levágott **szomszédos szelet** tartozik a **szomszédos oldalhoz** ($BD$ a $BC = a$-hoz, $DA$ pedig az $AC = b$-hez). Ha az $AB = c$ oldal ismert, akkor $x = c \\cdot \\frac{a}{a + b}$ és $y = c \\cdot \\frac{b}{a + b}$.`,
  },

  // ── 11. Nevezetes pontok és a Pitagorasz-tétel bizonyítása (EMELT) ──
  { type: 'section', levels: EMELT, title: 'Nevezetes pontok és a Pitagorasz-tétel bizonyítása' },
  {
    type: 'text',
    levels: EMELT,
    body: `Az emelt szintű írásbeli és szóbeli érettségin kiemelt követelmény, hogy ne csak használni tudd a háromszögek nevezetes pontjairól szóló tételeket és a Pitagorasz-tételt, hanem **precízen be is tudd bizonyítani** őket. Alább összefoglaljuk az öt legfontosabb emelt szintű bizonyítást.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: '1–2. Oldalfelező merőlegesek és belső szögfelezők tétele',
    body: `**Oldalfelező merőlegesek (köré írt kör):**
1. Az $a$ és $b$ oldalak felezőmerőlegesei ($f_a$ és $f_b$) nem párhuzamosak (mert $a$ és $b$ nem párhuzamosak), így van közös $O$ metszéspontjuk.
2. Mivel $O \\in f_a$, ezért $OB = OC$. Mivel $O \\in f_b$, ezért $OC = OA$.
3. Tranzitivitás miatt $OA = OB$, ami pontosan azt jelenti, hogy $O$ rajta fekszik a $c$ oldal $f_c$ felezőmerőlegesén is. Az $O$ középpontú, $R = OA = OB = OC$ sugarú kör átmegy mindhárom csúcson.

**Belső szögfelezők (beírt kör):**
1. Az $\\alpha$ és $\\beta$ belső szögfelezői a háromszög belsejében metszik egymást egy $I$ pontban.
2. A szögfelező mint mértani hely tulajdonsága miatt $I$ egyenlő távolságra van az $AB$ és $AC$ oldalegyenesektől ($d(I, AB) = d(I, AC)$), valamint az $AB$ és $BC$ oldalegyenesektől ($d(I, AB) = d(I, BC)$).
3. Tehát $d(I, AC) = d(I, BC)$, és mivel $I$ a $\\gamma$ szögtartomány belsejében van, rajta fekszik a $\\gamma$ belső szögfelezőjén is. A közös $r$ távolság a beírt kör sugara.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: '3–4. Súlyvonalak (2 : 1) és magasságvonalak tétele',
    body: `**Súlyvonalak és a $2:1$ arány bizonyítása:**
1. Legyen $F_a$ a $BC$, $F_b$ az $AC$ oldal felezőpontja, és $S$ az $AF_a$ és $BF_b$ súlyvonalak metszéspontja.
2. A középvonal tétele miatt $F_a F_b \\parallel AB$ és $F_a F_b = \\frac{1}{2} AB$.
3. Váltószögek és csúcsszögek miatt $ABS \\triangle \\sim F_a F_b S \\triangle$, a hasonlóság aránya $\\frac{AB}{F_a F_b} = 2$.
4. Ezért $\\frac{AS}{SF_a} = \\frac{BS}{SF_b} = 2$, azaz $S$ mindkét súlyvonalat $2:1$ arányban osztja. Ugyanígy a $CF_c$ súlyvonal is abban a pontban metszi $AF_a$-t, amely azt $2:1$ arányban osztja — tehát pontosan $S$-ben!

**Magasságvonalak egy pontban való metszése:**
Húzzunk az $ABC$ háromszög mindegyik csúcsán át a szemközti oldallal párhuzamos egyenest! Így egy nagyobb $A'B'C'$ háromszöget kapunk (ahol $A \\in B'C'$, $B \\in A'C'$, $C \\in A'B'$).
- A keletkező paralelogrammák ($ABCB'$, $ACBC'$, stb.) miatt $A$, $B$, $C$ pontosan a nagy $A'B'C'$ háromszög oldalainak **felezőpontjai**.
- Az $ABC$ háromszög magasságvonalai merőlegesek $ABC$ oldalaira, így a párhuzamosság miatt merőlegesek $A'B'C'$ oldalaira is — vagyis $ABC$ magasságvonalai pontosan a nagy $A'B'C'$ háromszög **oldalfelező merőlegesei**!
- Mivel már beláttuk, hogy egy háromszög oldalfelező merőlegesei egy pontban metszik egymást, az $ABC$ háromszög magasságvonalai is egy pontban ($M$) metszik egymást!`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: '5. A Pitagorasz-tétel bizonyítása (szóbeli érettségi tétel)',
    body: `**Átdarabolásos (területegyenlőségi) bizonyítás:**
Vegyünk egy $(a + b)$ oldalú négyzetet, és mindegyik oldalát osszuk fel $a$ és $b$ hosszúságú szakaszokra körbejárva! A négy osztópontot összekötve négy egybevágó, $a, b$ befogójú derékszögű háromszöget kapunk a sarkokban (átfogójuk $c$).
1. A középső négyszög mind a négy oldala $c$.
2. A két hegyesszög összege $\\alpha + \\beta = 90^\\circ$, ezért a nagy négyzet oldalánál a belső négyszög szöge $180^\\circ - (\\alpha + \\beta) = 90^\\circ$. Tehát a középső négyszög valóban **$c$ oldalú négyzet**!
3. A nagy négyzet területét kétféleképpen felírva:
$$
(a + b)^2 = c^2 + 4 \\cdot \\frac{ab}{2} \\quad \\Longrightarrow \\quad a^2 + 2ab + b^2 = c^2 + 2ab \\quad \\Longrightarrow \\quad a^2 + b^2 = c^2.
$$`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <AngleBisectorPythagorasProofFigure />,
    caption: 'Balra: a szögfelezőtétel (x : y = a : b). Jobbra: a Pitagorasz-tétel klasszikus átdarabolásos bizonyítása egy (a + b) oldalú négyzetben.',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Szóbeli érettségi tipp a Pitagorasz-bizonyításhoz',
    body: `Ne hagyd ki azt a 1 soros lépést, hogy **miért négyzet** a középső $c$ oldalú négyszög! Az oldalegyenlőség ($c = c = c = c$) önmagában csak **rombuszt** bizonyít; a derékszöget az $\\alpha + \\beta = 90^\\circ \\implies 180^\\circ - (\\alpha + \\beta) = 90^\\circ$ indoklás adja meg. A vizsgáztatók kifejezetten figyelnek erre!`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Az $ABC$ háromszögben $a = 6\\text{ cm}$, $b = 9\\text{ cm}$, $c = 10\\text{ cm}$. A $C$ csúcsból húzott belső szögfelező a $D$ pontban metszi az $AB$ oldalt. Mekkora $BD$?`,
        options: ['$4\\text{ cm}$', '$6\\text{ cm}$', '$5\\text{ cm}$', '$3{,}6\\text{ cm}$'],
        correct: 0,
        feedback: `A szögfelezőtétel szerint $BD : DA = a : b = 6 : 9 = 2 : 3$. Mivel $BD + DA = 10$, ezért $BD = \\frac{2}{5} \\cdot 10 = 4\\text{ cm}$.`,
      },
      {
        question: `A magasságvonalak egy pontban való metszésének bizonyításakor melyik korábbi tételre vezetjük vissza a feladatot?`,
        options: [
          'A belső szögfelezők tételére',
          'Az oldalfelező merőlegesek tételére (a csúcsokon át húzott párhuzamosokkal kapott nagy háromszögben)',
          'A súlyvonalak $2:1$ osztási arányára',
          'A szögfelezőtételre',
        ],
        correct: 1,
        feedback: `A csúcsokon át húzott párhuzamosokkal kapott nagy $A'B'C'$ háromszög oldalfelező merőlegesei pontosan az eredeti $ABC$ háromszög magasságvonalai.`,
      },
      {
        question: `A Pitagorasz-tétel átdarabolásos bizonyításában miért szükséges külön megindokolni, hogy a belső $c$ oldalú négyszög szögei $90^\\circ$-osak?`,
        options: [
          'Mert négy egyenlő oldal önmagában csak rombuszt garantál, nem négyzetet',
          'Mert egyébként nem lenne igaz, hogy a négy kis háromszög egybevágó',
          'Mert a külső négyzet területe csak így $(a + b)^2$',
          'Nem szükséges, a négy egyenlő oldalból következik',
        ],
        correct: 0,
        feedback: `Négy egyenlő oldal csak rombuszt jelent; a $90^\\circ$-os belső szöget az $\\alpha + \\beta = 90^\\circ$ összefüggés biztosítja, így valóban $c^2$ a belső négyzet területe.`,
      },
      {
        question: `A súlyvonalak $2:1$ osztási arányának bizonyításában miért hasonló az $ABS$ és az $F_a F_b S$ háromszög?`,
        options: [
          'Mert mindkettő derékszögű',
          'Mert $F_a F_b \\parallel AB$ (középvonal tétele), így a szögeik megegyeznek (váltó- és csúcsszögek)',
          'Mert mindkettő egyenlő szárú',
          'Mert az oldalaik összege egyenlő',
        ],
        correct: 1,
        feedback: `A középvonal tétele miatt $F_a F_b \\parallel AB$ és $F_a F_b = \\frac{1}{2} AB$, így a megfelelő szögek egyenlők, a hasonlóság aránya pedig $2:1$.`,
      },
    ],
  },

  // ── Összefoglalás ────────────────────────────────────────────
  {
    type: 'summary',
    levels: KOZEP,
    items: [
      '**Szögek:** $\\alpha + \\beta + \\gamma = 180^\\circ$, külső szögek összege $360^\\circ$, külső szög $= $ nem mellette fekvő két belső szög összege.',
      '**Oldalak:** háromszög-egyenlőtlenség ($a + b > c$, elég a két rövidebbet összeadni); nagyobb oldallal szemben nagyobb szög áll.',
      '**Nevezetes pontok:** $M$ (magasságok), $S$ (súlyvonalak, $2:1$ arány, mindig belül), $O$ (oldalfelező merőlegesek, köré írt kör, derékszögűnél $R = \\frac{c}{2}$), $I$ (szögfelezők, beírt kör, $r = \\frac{T}{s}$, mindig belül).',
      '**Pitagorasz-tétel:** derékszögű $\\iff a^2 + b^2 = c^2$; nevezetes arányok: $1 : 1 : \\sqrt{2}$ ($45^\\circ$) és $1 : \\sqrt{3} : 2$ ($30^\\circ - 60^\\circ$).',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Középszint alapjai:** szögek, háromszög-egyenlőtlenség, nevezetes vonalak és pontok ($M, S, O, I$), $r = \\frac{T}{s}$, Pitagorasz-tétel és megfordítása, nevezetes derékszögű háromszögek.',
      '**Szögfelezőtétel:** a belső (és külső) szögfelező a szemközti oldalt a szomszédos oldalak arányában osztja ($x : y = a : b$).',
      '**Nevezetes pontok bizonyítása:** $O$ és $I$ mértani helyekkel + tranzitivitással; $S$ ($2:1$) a középvonal tételével és hasonlósággal; $M$ a csúcsokon át húzott párhuzamosokkal kapott $A\'B\'C\'$ háromszög oldalfelező merőlegeseire visszavezetve.',
      '**Pitagorasz-tétel bizonyítása:** $(a+b)^2 = c^2 + 4 \\cdot \\frac{ab}{2} \\implies a^2 + b^2 = c^2$ (a belső négyszög derékszögeit is indokolva!).',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Most nézd meg a **Kidolgozott feladatok** fülön a 11 lépésről lépésre megoldott példát, az 5 leggyakoribb érettségi hibát és a 4 pontozott érettségi mintafeladatot!',
  },
];
