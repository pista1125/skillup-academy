import type { ExamType, LessonBlock } from '../../../types';
import {
  CompositePolygonAreaFigure,
  GridPolygonBoundingBoxFigure,
  KiteRhombusDiagonalsFigure,
  ParallelogramCutFigure,
  ParallelogramTwoHeightsFigure,
  PythagorasAreaFigure,
  RightTrapezoidFigure,
  TrapezoidAreaFigure,
  TriangleAreaFigure,
} from './figures';

const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_NYOLCADIK = [
  `**Háromszög:** $T = \\dfrac{a \\cdot m_a}{2} = \\dfrac{b \\cdot m_b}{2} = \\dfrac{c \\cdot m_c}{2}$; derékszögű háromszögben a két befogóval $T = \\dfrac{a \\cdot b}{2}$. Tompaszögűnél a külső magasságot is csak az eredeti alapszakasszal szorozzuk!`,
  `**Paralelogramma:** $T = a \\cdot m_a = b \\cdot m_b$. Mindig a választott oldalra **merőleges** magassággal számolj, ne a ferde oldallal!`,
  `**Rombusz és deltoid:** mivel átlóik merőlegesek ($e \\perp f$), területük $T = \\dfrac{e \\cdot f}{2}$. A rombusz egyben paralelogramma is, így $T = a \\cdot m_a$ is igaz — a két képlet összekapcsolása klasszikus felvételi feladat!`,
  `**Trapéz:** $T = \\dfrac{a + c}{2} \\cdot m = k \\cdot m$, ahol $a \\parallel c$ a két párhuzamos alap, $k = \\dfrac{a+c}{2}$ a középvonal. Derékszögű trapéznál a merőleges szár maga a magasság.`,
  `**Visszaszámítás, rács és Pitagorasz-tétel:** területből mindig egyenlettel (vagy középvonallal: $k = T : m$) számolj vissza; négyzetrácson lévő ferde sokszögnél vond ki a sarokháromszögeket a befoglaló téglalapból; hiányzó magassághoz (egyenlő szárú háromszög, húrtrapéz, rombusz) használd a Pitagorasz-tételt!`,
];

/**
 * 10.5 Háromszög, paralelogramma, trapéz, deltoid területe – ELMÉLET (csak 8. osztályosoknak: '9-osztaly').
 */
export const sikidomokTeruleteTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `Minden nevezetes sokszög területképlete visszavezethető a **téglalap területére** ($T = a \\cdot b$)! A 8. osztályos felvételin nemcsak a képletek pontos használatát, hanem azok **átdarabolással és kétszerezéssel történő levezetését**, a **hiányzó alap, magasság vagy átló visszaszámítását**, **összetett és rácsos sokszögek** területét, valamint a **Pitagorasz-tétellel összekapcsolt** területfeladatokat is kérhetik.`,
  },

  // ── 1. Háromszög ──────────────────────────────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'A háromszög területe és levezetése',
  },
  {
    type: 'definition',
    levels: NYOLCADIK,
    term: 'A háromszög magassága',
    body: `A háromszög egyik csúcsából a szemközti oldal egyenesére bocsátott merőleges szakaszt **magasságnak** ($m_a, m_b, m_c$) nevezzük. Minden háromszögnek három oldala és három hozzájuk tartozó magassága van.`,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Háromszög területe kétszerezéssel',
    body: `Ha egy háromszög mellé fordítva odaillesztünk egy vele **egybevágó** másolatot, egy paralelogrammát kapunk, amelynek az alapja $a$, a hozzá tartozó magassága $m_a$. Ennek területe $a \\cdot m_a$, így egyetlen háromszög területe pontosan a **fele**:
$$T = \\frac{a \\cdot m_a}{2} = \\frac{b \\cdot m_b}{2} = \\frac{c \\cdot m_c}{2}.$$
- **Derékszögű háromszögben** a két befogó ($a, b$) merőleges egymásra, így az egyik az alap, a másik a magasság: $T = \\dfrac{a \\cdot b}{2}$ (a két befogó által alkotott téglalap fele). Ugyanez az átfogóval és az átfogóhoz tartozó magassággal: $T = \\dfrac{c \\cdot m_c}{2}$, amiből $a \\cdot b = c \\cdot m_c$!
- **Tompaszögű háromszögben** két magasság a háromszögön **kívülre** (az oldal meghosszabbítására) esik, de a képletbe akkor is csak az **eredeti alapszakasz** hosszát írjuk be!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <TriangleAreaFigure variant="doubled" />,
    caption: 'Két egybevágó háromszög egy paralelogrammát ad, így egy háromszög területe T = (a · ma) / 2.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <TriangleAreaFigure variant="right" baseLabel="a" heightLabel="b" />,
    caption: 'Derékszögű háromszög területe a két befogó által alkotott téglalap területének fele.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <TriangleAreaFigure variant="obtuse" baseLabel="a" heightLabel="m" heightSub="a" />,
    caption: 'Külső magasságnál is csak a háromszög valódi a oldalát szorozzuk a rá merőleges ma-val.',
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Nem az összetartozó alapot és magasságot szorozza össze',
    wrong: `„Egy háromszög oldalai $10\\text{ cm}$ és $8\\text{ cm}$, a $10\\text{ cm}$-es oldalhoz tartozó magasság $6\\text{ cm}$, akkor a $8\\text{ cm}$-es oldalt szorzom $6$-tal!”`,
    why: `A képletben mindig **egymásra merőleges** oldal és magasság párnak kell szerepelnie!`,
    right: `Mindig ellenőrizd, melyik oldalra bocsátottuk a $90^\\circ$-os magasságot: az $a$ oldalhoz kizárólag az $m_a$ tartozik ($T = \\frac{10 \\cdot 6}{2} = 30\\text{ cm}^2$).`,
  },

  // ── 2. Paralelogramma ─────────────────────────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'A paralelogramma területe átdarabolással',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Paralelogramma átalakítása téglalappá és a kétféle magasság',
    body: `Ha a paralelogramma egyik sarkánál levágjuk a magasságvonal mentén keletkező derékszögű háromszöget, és áttoljuk a szemközti oldalhoz, egy pontosan ugyanakkora területű **téglalapot** kapunk, amelynek oldalai $a$ és $m_a$:
$$T = a \\cdot m_a = b \\cdot m_b.$$
Mivel a paralelogramma két különböző oldalhossza $a$ és $b$, mindkét oldalpárnak saját magassága van ($m_a \\perp a$ és $m_b \\perp b$). Mindig a **hosszabb oldalhoz** tartozik a **rövidebb magasság**, mert a szorzatuk egyenlő!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <ParallelogramCutFigure mode="derivation" />,
    caption: 'A bal oldalon levágott derékszögű háromszög pontosan beillik a jobb oldalra, így a terület T = a · ma.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <ParallelogramTwoHeightsFigure />,
    caption: 'A paralelogramma területe kétféleképpen is felírható: T = a · ma = b · mb.',
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Miért nem egyenlő a paralelogramma területe az a · b szorzattal?',
    body: `Ha „eldöntesz” egy téglalapot, az oldalhosszai ($a$ és $b$) megmaradnak, de a **magassága csökken** ($m_a < b$), ezért a területe is kisebb lesz! Csak téglalapnál (amikor $90^\\circ$-os a szög) egyezik meg a magasság a szomszédos oldallal.`,
  },

  // ── 3. Rombusz és deltoid ─────────────────────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'A rombusz, a deltoid és az összetett síkidomok területe',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Merőleges átlójú négyszögek területképlete',
    body: `A **deltoid** és a **rombusz** átlói **merőlegesek** egymásra ($e \\perp f$). Ha a csúcsokon át párhuzamosokat húzunk az átlókkal, egy $e \\times f$ oldalú befoglaló téglalapot kapunk, amelynek minden kis derékszögű háromszögéből pontosan kettő van — így a négyszög területe a téglalap fele:
$$T = \\frac{e \\cdot f}{2}.$$
- **Különleges bónusz rombusznál:** a rombusz egyben paralelogramma is (minden oldala $a$), ezért **két** területképlete van:
$$T = \\frac{e \\cdot f}{2} = a \\cdot m_a.$$
*(A $T = \\frac{e \\cdot f}{2}$ képlet a négyzetre is igaz! Ha egy négyzet átlója $d$, akkor a területe $T = \\frac{d^2}{2}$.)*`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <KiteRhombusDiagonalsFigure variant="kite-box" />,
    caption: 'A deltoid (és a rombusz) pontosan feleakkora területű, mint az átlói által meghatározott téglalap.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <KiteRhombusDiagonalsFigure variant="rhombus-quiz" eLabel="e" fLabel="f" />,
    caption: 'Rombusznál az átlók merőlegesen felezik egymást, és mind a négy oldal egyenlő hosszú.',
  },

  // ── 4. Trapéz ─────────────────────────────────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'A trapéz területe és a középvonal',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Trapéz területképlete kétféleképpen és a derékszögű trapéz',
    body: `Illesszünk egy $a$ és $c$ párhuzamos alapú, $m$ magasságú trapéz mellé fejjel lefelé egy vele egybevágó másolatot! Egy $(a + c)$ alapú és $m$ magasságú paralelogrammát kapunk, amelynek területe $(a + c) \\cdot m$. Így egyetlen trapéz területe:
$$T = \\frac{a + c}{2} \\cdot m.$$
A trapéz két szárának felezőpontját összekötő szakasz a **középvonal** ($k$), amely párhuzamos az alapokkal, és hossza pontosan a két alap számtani közepe ($k = \\frac{a+c}{2}$). Ezért a terület középvonallal:
$$T = k \\cdot m.$$
- **Derékszögű trapéznál** az egyik szár merőleges az alapokra, így ez a szár **maga a magasság** ($m$). A másik csúcsból bocsátott magasság egy téglalapra és egy $(a - c)$ befogójú derékszögű háromszögre bontja a trapézt.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <TrapezoidAreaFigure mode="doubled" />,
    caption: 'Két egybevágó trapéz egy (a + c) alapú paralelogrammát alkot.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <TrapezoidAreaFigure mode="midline" />,
    caption: 'A k középvonal hossza az a és c alapok átlaga, ezért T = k · m.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <RightTrapezoidFigure />,
    caption: 'Derékszögű trapézban a merőleges szár adja a magasságot, a szaggatott vonal pedig derékszögű háromszöget vág le.',
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'A két szár hosszát helyettesíti be az alapok helyére',
    wrong: `„Egy trapéz négy oldala $10\\text{ cm}$, $5\\text{ cm}$, $6\\text{ cm}$ és $5\\text{ cm}$, magassága $4\\text{ cm}$, akkor az alapok a két szomszédos oldal…”`,
    why: `A trapéz képletében ($\\frac{a+c}{2}\\cdot m$) az $a$ és $c$ kötelezően a **két párhuzamos oldal** (alap)!`,
    right: `Először mindig azonosítsd a **párhuzamos** alappárt ($a$ és $c$), és csak azokat átlagold!`,
  },

  // ── 5. Összefoglaló nagy táblázat ─────────────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Területképletek összefoglaló nagy táblázata',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Minden fontos síkidom egyetlen táblázatban',
    body: `| Síkidom | Területképlet ($T$) | Kell-e osztani $2$-vel? | Legfontosabb feltétel / megjegyzés |
|---|---|---|---|
| **Téglalap** | $T = a \\cdot b$ | Nem | $a \\perp b$ (szomszédos oldalak) |
| **Négyzet** | $T = a^2 = \\dfrac{d^2}{2}$ | Átlónál igen | $d$ a négyzet átlója |
| **Háromszög** | $T = \\dfrac{a \\cdot m_a}{2}$ | **Igen** | $m_a \\perp a$ (összetartozó pár!) |
| **Derékszögű háromszög** | $T = \\dfrac{a \\cdot b}{2} = \\dfrac{c \\cdot m_c}{2}$ | **Igen** | $a, b$ befogók, $c$ átfogó |
| **Paralelogramma** | $T = a \\cdot m_a = b \\cdot m_b$ | Nem | $m_a \\perp a$, nem a ferde oldal! |
| **Rombusz** | $T = \\dfrac{e \\cdot f}{2} = a \\cdot m_a$ | Átlónál **igen** | $e \\perp f$, mind a $4$ oldal $a$ |
| **Deltoid** | $T = \\dfrac{e \\cdot f}{2}$ | **Igen** | $e \\perp f$ (merőleges átlók) |
| **Trapéz** | $T = \\dfrac{a + c}{2} \\cdot m = k \\cdot m$ | Alapok átlagánál | $a \\parallel c$ és $m \\perp a$ |`,
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Hogyan jegyezd meg biztosan, mikor kell 2-vel osztani?',
    body: `Gondolj a levezetésre! A **téglalap** és a **paralelogramma** teljes négyzetrács-kitöltés, itt nincs osztás $2$-vel. A **háromszög** egy paralelogramma **fele**, a **deltoid/rombusz** az $e \\times f$ téglalap **fele**, a **trapéznál** pedig a két alap **átlagát** ($\\frac{a+c}{2}$) vesszük!`,
  },

  // ── 6. Fordított területfeladatok ─────────────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Fordított területfeladatok',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Visszaszámítás adott területből (magasság, alap, átló)',
    body: `Ha a feladat megadja a $T$ területet, és egy hiányzó szakaszt kérdez, írd fel az eredeti képletet, majd rendezd át egyenletként:
- **Háromszögből magasság vagy alap:** mivel $T = \\frac{a \\cdot m_a}{2}$, először **szorozz $2$-vel** ($2T = a \\cdot m_a$), majd ossz az ismert adattal:
$$m_a = \\frac{2T}{a}, \\qquad a = \\frac{2T}{m_a}.$$
- **Deltoid / rombusz hiányzó átlója:** ugyanúgy először szorozz $2$-vel ($2T = e \\cdot f$):
$$f = \\frac{2T}{e}.$$
- **Trapéz hiányzó alapja:** először oszd el a területet a magassággal — így megkapod a **középvonalat** ($k = \\frac{T}{m}$)! Ezután $a + c = 2k$, amiből $c = 2k - a$.
- **Kétféle magasság összekapcsolása:** paralelogrammában $a \\cdot m_a = b \\cdot m_b$, háromszögben $a \\cdot m_a = b \\cdot m_b = c \\cdot m_c$, rombuszban $a \\cdot m_a = \\frac{e \\cdot f}{2}$.`,
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'A „szorozz 2-vel először!” szabály',
    body: `Fordított háromszög-, deltoid- és trapézfeladatoknál a leggyakoribb hiba, hogy elfelejtik a nevezőben lévő $2$-essel megszorozni a területet. Ha látod a képletben a $/2$-t, az **első lépésed** mindig legyen: $2 \\cdot T = \\dots$!`,
  },

  // ── 7. Összetett sokszögek és négyzetrácson lévő alakzatok ────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Összetett sokszögek és négyzetrácson lévő alakzatok területe',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Két fő stratégia összetett és ferde sokszögeknél',
    body: `1. **Darabolás (felbontás ismert síkidomokra):** vágd szét az összetett sokszöget (pl. házikó, nyíl, hatszög) olyan részekre, amelyeknek az alapját és magasságát le tudod olvasni (téglalap + háromszög, téglalap + trapéz), majd add össze a területeket.
2. **Befoglaló téglalapból kivonás (rács-módszer):** ha egy háromszög vagy négyszög csúcsai négyzetrácson vannak, de az oldalai **ferdék** (nem illeszkednek a rácsvonalakra), rajzold köré a legkisebb **befoglaló téglalapot**, és vond ki belőle a sarkokban keletkező **derékszögű háromszögek** területét!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <CompositePolygonAreaFigure mode="house" wLabel="10 cm" hRectLabel="6 cm" hTriLabel="4 cm" />,
    caption: 'Összetett síkidomnál válaszd szét a már ismert alakzatokra (itt téglalap + háromszög).',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <GridPolygonBoundingBoxFigure />,
    caption: 'Ferde oldalú rácssokszög területe mindig pontosan kiszámítható a befoglaló téglalapból a sarokháromszögek kivonásával.',
  },

  // ── 8. Terület és Pitagorasz-tétel együtt ─────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Terület és Pitagorasz-tétel együtt',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Három klasszikus felvételi helyzet, ahol a magassághoz Pitagorasz-tétel kell',
    body: `A 8. osztályos felvételin gyakran csak az **oldalakat** adják meg, a magasságot vagy a második átlót neked kell kiszámolnod a **Pitagorasz-tétellel** ($a^2 + b^2 = c^2$):
1. **Egyenlő szárú háromszög** (alap $a$, szárak $b$): az alaphoz tartozó magasság **felezi** az alapot, így az egyik félben:
$$m_a^2 + \\left(\\frac{a}{2}\\right)^2 = b^2.$$
2. **Szimmetrikus trapéz (húrtrapéz)** (alapok $a, c$, szárak $b$): ha mindkét felső csúcsból magasságot húzunk az alsó alapra, középen egy $c$ hosszúságú szakasz, két oldalt pedig egy-egy $x = \\dfrac{a - c}{2}$ befogójú derékszögű háromszög keletkezik:
$$m^2 + \\left(\\frac{a - c}{2}\\right)^2 = b^2.$$
3. **Rombusz** (oldal $a$, egyik átló $e$): a merőlegesen felező átlók négy egybevágó derékszögű háromszögre bontják a rombuszt, befogóik $\\frac{e}{2}$ és $\\frac{f}{2}$, átfogójuk $a$:
$$\\left(\\frac{e}{2}\\right)^2 + \\left(\\frac{f}{2}\\right)^2 = a^2.$$`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <PythagorasAreaFigure mode="isosceles-triangle" />,
    caption: 'Egyenlő szárú háromszögben a magasság felezi az alapot: az 5–12–13-as Pitagorasz-hármasból m = 12 cm.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <PythagorasAreaFigure mode="isosceles-trapezoid" />,
    caption: 'Húrtrapézban a két oldalsó derékszögű háromszög alsó befogója (a − c) / 2 = 3 cm, innen a 3–4–5-ös hármasból m = 4 cm.',
  },

  // ── 9. Tipikus csapdák és gyors ellenőrzés ────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Tipikus csapdák és gyors ellenőrzés',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'A 4 leggyakoribb buktató és a gyors ellenőrzési lista',
    body: `| Csapda | Mit rontanak el? | Hogyan kerüld el? |
|---|---|---|
| **Elfelejtett $/2$** | $T = a \\cdot m_a$ háromszögnél vagy $T = e \\cdot f$ deltoidnál | Kérdezd meg: „befoglaló paralelogramma/téglalap **fele**?” |
| **Ferde oldal a magasság helyett** | Paralelogrammánál vagy trapéznál a ferde szárat szorozzák be | Keresd a **derékszög-jelet** ($90^\\circ$)! |
| **Nem párhuzamos oldal trapéznál** | A két szárat átlagolják az alapok helyett | Jelöld be nyíl nélkül, két rövid vonallal a **párhuzamos** oldalpárt! |
| **Félátló vs. teljes átló rombusznál** | Pitagorasz-tételből $\\frac{f}{2}$-t kapják, és elfelejtik $2$-vel szorozni | Mindig írd ki: $\\frac{f}{2} = \\dots \\implies f = 2 \\cdot (\\dots)$! |`,
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Gyors realitás-ellenőrzés a válasz beadása előtt',
    body: `- A háromszög területe mindig **kisebb vagy egyenlő**, mint $\\frac{a \\cdot b}{2}$ (két oldal szorzatának fele).
- A paralelogramma magassága mindig **kisebb vagy egyenlő**, mint a ferde oldal ($m_a \\le b$).
- A trapéz középvonala ($k$) mindig pontosan a két alap **között** van ($c < k < a$).`,
  },

  // ── Összefoglaló ──────────────────────────────────────────────────────────
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés (8 kérdés) ───────────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Egy háromszög alapja $14\\text{ cm}$, a hozzá tartozó magassága $6\\text{ cm}$. Mennyi a területe?`,
        levels: NYOLCADIK,
        options: ['$20\\text{ cm}^2$', '$42\\text{ cm}^2$', '$84\\text{ cm}^2$'],
        correct: 1,
        feedback: `$T = \\frac{14 \\cdot 6}{2} = \\mathbf{42\\text{ cm}^2}$.`,
      },
      {
        question: `Egy paralelogramma oldalai $12\\text{ cm}$ és $8\\text{ cm}$. A $12\\text{ cm}$-es oldalhoz tartozó magasság $5\\text{ cm}$. Mennyi a paralelogramma területe?`,
        levels: NYOLCADIK,
        options: ['$40\\text{ cm}^2$', '$60\\text{ cm}^2$', '$96\\text{ cm}^2$'],
        correct: 1,
        feedback: `A $12\\text{ cm}$-es oldalhoz tartozó magasság $5\\text{ cm}$, így $T = 12 \\cdot 5 = \\mathbf{60\\text{ cm}^2}$.`,
      },
      {
        question: `Egy trapéz párhuzamos alapjai $11\\text{ cm}$ és $7\\text{ cm}$, magassága $6\\text{ cm}$. Mennyi a trapéz középvonala és területe?`,
        levels: NYOLCADIK,
        options: [
          '$k = 9\\text{ cm}$, $T = 54\\text{ cm}^2$',
          '$k = 9\\text{ cm}$, $T = 108\\text{ cm}^2$',
          '$k = 18\\text{ cm}$, $T = 54\\text{ cm}^2$',
        ],
        correct: 0,
        feedback: `Középvonal: $k = \\frac{11 + 7}{2} = \\mathbf{9\\text{ cm}}$; terület: $T = k \\cdot m = 9 \\cdot 6 = \\mathbf{54\\text{ cm}^2}$.`,
      },
      {
        question: `Egy deltoid területe $48\\text{ cm}^2$, egyik átlója $12\\text{ cm}$. Mekkora a másik átlója?`,
        levels: NYOLCADIK,
        options: ['$4\\text{ cm}$', '$6\\text{ cm}$', '$8\\text{ cm}$'],
        correct: 2,
        feedback: `$\\frac{12 \\cdot f}{2} = 48 \\implies 6f = 48 \\implies f = \\mathbf{8\\text{ cm}}$.`,
      },
      {
        question: `Egy derékszögű háromszög két befogója $6\\text{ cm}$ és $8\\text{ cm}$, átfogója $10\\text{ cm}$. Mekkora az átfogóhoz tartozó $m_c$ magasság?`,
        levels: NYOLCADIK,
        options: ['$4{,}8\\text{ cm}$', '$5\\text{ cm}$', '$2{,}4\\text{ cm}$'],
        correct: 0,
        feedback: `A terület $T = \\frac{6 \\cdot 8}{2} = 24\\text{ cm}^2$. Mivel $T = \\frac{10 \\cdot m_c}{2} = 5 m_c$, ezért $m_c = \\frac{24}{5} = \\mathbf{4{,}8\\text{ cm}}$.`,
      },
      {
        question: `Egy egyenlő szárú háromszög alapja $12\\text{ cm}$, két szára egyenként $10\\text{ cm}$. Mennyi a területe?`,
        levels: NYOLCADIK,
        options: ['$60\\text{ cm}^2$', '$48\\text{ cm}^2$', '$96\\text{ cm}^2$'],
        correct: 1,
        feedback: `A fél alap $6\\text{ cm}$, így a magasság Pitagorasz-tétellel $m = \\sqrt{10^2 - 6^2} = \\sqrt{64} = 8\\text{ cm}$. A terület: $T = \\frac{12 \\cdot 8}{2} = \\mathbf{48\\text{ cm}^2}$.`,
      },
      {
        question: `Egy négyzet átlója $10\\text{ cm}$. Mennyi a négyzet területe?`,
        levels: NYOLCADIK,
        options: ['$25\\text{ cm}^2$', '$50\\text{ cm}^2$', '$100\\text{ cm}^2$'],
        correct: 1,
        feedback: `A négyzet átlói merőlegesek és egyenlők, így $T = \\frac{d^2}{2} = \\frac{10^2}{2} = \\mathbf{50\\text{ cm}^2}$.`,
      },
      {
        question: `Egy trapéz területe $70\\text{ cm}^2$, magassága $5\\text{ cm}$, egyik alapja $18\\text{ cm}$. Mekkora a másik alapja?`,
        levels: NYOLCADIK,
        options: ['$10\\text{ cm}$', '$14\\text{ cm}$', '$8\\text{ cm}$'],
        correct: 0,
        feedback: `A középvonal $k = 70 : 5 = 14\\text{ cm}$, így $18 + c = 2 \\cdot 14 = 28 \\implies c = \\mathbf{10\\text{ cm}}$.`,
      },
    ],
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a hiányzó magasság kiszámítására, a trapézra, a rombuszra, a rácsos alakzatokra és a Pitagorasz-tételre épülő felvételi mintapéldákat!`,
  },
];
