import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  CuboidDiagonalsFigure,
  DihedralAngleFigure,
  LinePerpPlaneFigure,
  LinePlaneAngleFigure,
  LinesInCubeFigure,
  PyramidEdgeAngleFigure,
  SkewLinesDistanceFigure,
  ThreePerpendicularsFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 14.1 Térelemek, szögek és távolságok a térben – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const terelemekTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `A **térgeometria alapfogalmai** (egyenesek és síkok kölcsönös helyzete, hajlásszögek, test- és lapátlók) a középszintű matematika érettségi I. és II. részében is biztosan előkerülnek. Az I. részben gyakori a **kocka vagy téglatest éleinek, átlóinak kölcsönös helyzete** (metsző, párhuzamos, kitérő), illetve a **testátló** kiszámítása ($d = \\sqrt{a^2 + b^2 + c^2}$). A II. részben szinte minden térgeometriai számítás (hasáb, gúla, kúp) azzal indul, hogy **megkeressük a megfelelő derékszögű háromszöget** a test belsejében: egyenes és sík hajlásszögét (testátló vagy gúla oldalélének hajlásszöge az alaplappal), majd szögfüggvényekkel és Pitagorasz-tétellel kiszámoljuk a hiányzó éleket, magasságokat.`,
    typicalTasks: [
      'Egy $ABCDEFGH$ kockában sorold fel azokat az éleket, amelyek az $AB$ egyenessel kitérőek!',
      'Egy téglatest élei $a = 6\\text{ cm}$, $b = 8\\text{ cm}$ és $c = 24\\text{ cm}$. Számítsd ki az alaplap átlóját, a testátlót és a testátló alaplappal bezárt hajlásszögét!',
      'Egy kocka testátlója $10\\sqrt{3}\\text{ cm}$. Mekkora a kocka éle, lapátlója és a testátló hajlásszöge az alaplappal?',
      'Egy szabályos négyoldalú gúla alapéle $12\\text{ cm}$, oldaléle $10\\text{ cm}$. Számítsd ki a gúla magasságát és az oldalél alaplappal bezárt szögét!',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a középszintű alapokra épül két kiemelt nehézségű témakör: **két sík hajlásszöge (lapszög)** és a **kitérő egyenesek hajlásszöge és távolsága**. A lapszög kiszámításához kulcsfontosságú a **három merőleges tétele**, amely segít pontosan azonosítani a metszésvonalra merőleges egyeneseket — különösen **szabályos gúla oldallapjának alaplappal bezárt szögénél** és **két szomszédos oldallap hajlásszögénél**. Kitérő egyenesek távolságánál a közös merőleges (**normáltranszverzális**) megtalálása vagy a **párhuzamos síkok távolságára** való visszavezetés ad gyors, elegáns megoldást kockában, téglatestben és szabályos tetraéderben.`,
    typicalTasks: [
      'Egy szabályos négyoldalú gúla alapéle $a = 8\\text{ cm}$, magassága $m = 6\\text{ cm}$. Számítsd ki az oldallap alaplappal bezárt hajlásszögét és két szomszédos oldallap hajlásszögét!',
      'Egy $a = 6\\text{ cm}$ élű kockában határozd meg az $AB$ és $CG$, valamint az $AB$ és $EG$ kitérő egyenesek távolságát és hajlásszögét!',
      'Igazold a három merőleges tételével, hogy egy téglatestben egy csúcsból induló testátló és a nem hozzá illeszkedő alaplap-oldal hogyan helyezkedik el, és számítsd ki egy csúcs távolságát egy lapátlótól!',
      'Egy $a$ élű szabályos tetraéder két szemközti (kitérő) élének távolságát és hajlásszögét határozd meg!',
    ],
  },
  {
    type: 'text',
    body: `A síkgeometriában minden alakzat egyetlen síkban fekszik, ezért két egyenes csak metsző vagy párhuzamos lehet. A **háromdimenziós térben** megjelenik egy új alapfogalom, a **sík**, valamint egy új kölcsönös helyzet, a **kitérő egyenesek** fogalma. A térbeli feladatok megoldásának kulcsa mégis egyszerű: minden térbeli szöget és távolságot **síkbeli derékszögű háromszögekre** vezetünk vissza!`,
  },

  // ── 1. A sík meghatározása a térben ──────────────────────────
  { type: 'section', title: 'A sík meghatározása a térben' },
  {
    type: 'definition',
    term: 'A tér alapfogalmai és illeszkedési alaptulajdonságok',
    body: `A térgeometria alapfogalmai a **pont**, az **egyenes** és a **sík** (ezeket nem definiáljuk, hanem alaptulajdonságaikkal — axiómáikkal — írjuk le).
- Két különböző pont egyértelműen meghatároz egy egyenest.
- Ha egy egyenesnek két különböző pontja egy síkban van, akkor a **teljes egyenes** benne fekszik a síkban.
- Ha két különböző síknak van közös pontja, akkor metszetük egy **teljes egyenes** (a két sík metszésvonala).`,
  },
  {
    type: 'rule',
    title: 'A sík egyértelmű meghatározásának négy módja',
    body: `Egy síkot a térben az alábbi négy eset bármelyike **egyértelműen** meghatároz:
1. **Három nem egy egyenesre illeszkedő pont** (ezért stabil a háromlábú állvány, míg a négylábú billeghet!).
2. **Egy egyenes és egy rajta kívül fekvő pont.**
3. **Két egymást metsző egyenes.**
4. **Két különböző párhuzamos egyenes.**`,
  },
  {
    type: 'tip',
    title: 'Mikor fekszik négy pont egy síkban?',
    body: `Három pont mindig egy síkban van, de négy pont általában már nem! Ha egy feladatban két egyenesről el kell dönteni, hogy **egy síkban vannak-e** (komplanárisak-e), ellenőrizd, hogy **metszik-e egymást** vagy **párhuzamosak-e**: ha egyik sem teljesül, akkor nem létezik olyan sík, amely mindkettőt tartalmazná.`,
  },

  // ── 2. Két egyenes kölcsönös helyzete a térben ───────────────
  { type: 'section', title: 'Két egyenes kölcsönös helyzete a térben' },
  {
    type: 'rule',
    title: 'Két különböző egyenes három lehetséges helyzete',
    body: `A térben két különböző egyenes ($e$ és $f$) kölcsönös helyzete háromféle lehet:

| Kölcsönös helyzet | Közös pontok száma | Létezik-e közös síkjuk? | Példa az $ABCDEFGH$ kockában ($AB$-hez képest) |
| :--- | :---: | :---: | :--- |
| **Metsző** | $1$ | Igen (egyértelmű) | $BC, AD, AE, BF$ |
| **Párhuzamos** ($e \\parallel f$) | $0$ | Igen (egyértelmű) | $CD, EF, HG$ |
| **Kitérő** | $0$ | **Nem** | $CG, DH, EH, FG$ |

*(Ha $e$ és $f$ egybeesik, minden pontjuk közös, és végtelen sok sík illeszkedik rájuk.)*`,
  },
  {
    type: 'figure',
    figure: <LinesInCubeFigure />,
    caption: 'Az ABCDEFGH kockában az AB egyeneshez képest BF metsző, EF párhuzamos, míg CG kitérő egyenes (nincs közös pontjuk, és nincs közös síkjuk sem).',
  },
  {
    type: 'tip',
    title: 'Gyors teszt kockában a kitérő élek megszámolására',
    body: `Egy kockának $12$ éle van. Egy kiválasztott élhez (pl. $AB$) képest:
- **$1$** maga az $AB$ él,
- **$3$** vele párhuzamos él ($CD, EF, HG$),
- **$4$** őt metsző él (a két végpontjából induló többi él: $AD, AE, BC, BF$),
- a maradék $12 - 1 - 3 - 4 =$ **$4$ él pedig kitérő** vele ($CG, DH, EH, FG$)!`,
  },

  // ── 3. Egyenes és sík kölcsönös helyzete, merőlegesség síkra ─
  { type: 'section', title: 'Egyenes és sík kölcsönös helyzete, merőlegesség síkra' },
  {
    type: 'rule',
    title: 'Egyenes és sík kölcsönös helyzete',
    body: `Egy $e$ egyenes és egy $S$ sík kölcsönös helyzete háromféle lehet:
1. **Az egyenes a síkban fekszik** ($e \\subset S$): végtelen sok közös pontjuk van (az $e$ minden pontja eleme $S$-nek).
2. **Az egyenes párhuzamos a síkkal** ($e \\parallel S$, $e \\not\\subset S$): nincs közös pontjuk ($0$ közös pont). Ez pontosan akkor teljesül, ha az $S$ síkban létezik $e$-vel párhuzamos egyenes.
3. **Az egyenes döfi (metszi) a síkot**: pontosan **egy** közös pontjuk van, ezt **döféspontnak** (metszéspontnak) nevezzük.`,
  },
  {
    type: 'definition',
    term: 'Egyenes merőlegessége síkra',
    body: `Egy $e$ egyenes akkor **merőleges** egy $S$ síkra ($e \\perp S$), ha az $S$ sík **minden** egyenesére merőleges (pontosabban a $T$ döfésponton átmenő minden síkbeli egyenessel derékszöget zár be). A $T$ döféspontot a merőleges **talppontjának** nevezzük.`,
  },
  {
    type: 'rule',
    title: 'A síkra való merőlegesség kritériuma',
    body: `A gyakorlatban nem kell végtelen sok egyenessel ellenőrizni a merőlegességet! Egy $e$ egyenes pontosan akkor merőleges az $S$ síkra, ha merőleges az $S$ sík **két egymást metsző** egyenesére ($a, b \\subset S$):
$$
(e \\perp a \\;\\text{ és }\\; e \\perp b, \\;\\text{ ahol } a, b \\subset S \\text{ metszők}) \\quad \\Longleftrightarrow \\quad e \\perp S.
$$
**Fontos következmény:** Ha $e \\perp S$, akkor $e$ az $S$ sík **bármely** (akár a talpponton át nem menő, kitérő) egyenesére is merőleges! Például egy téglatestben $AE \\perp AB$ és $AE \\perp AD$, ezért $AE \\perp (ABCD)$, és így $AE$ merőleges az $AC$ és $BD$ lapátlókra is.`,
  },
  {
    type: 'figure',
    figure: <LinePerpPlaneFigure />,
    caption: 'Az e egyenes pontosan akkor merőleges az S síkra, ha a sík két egymást metsző egyenesére (a és b) merőleges.',
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy $ABCDEFGH$ kockában hány olyan él van, amely kitérő az $AB$ éllel?`,
        options: ['$2$', '$3$', '$4$', '$6$'],
        correct: 2,
        feedback: `A $12$ élből $1$ maga az $AB$, $3$ vele párhuzamos ($CD, EF, HG$), $4$ metszi ($AD, AE, BC, BF$), így $12 - 1 - 3 - 4 = 4$ él kitérő vele ($CG, DH, EH, FG$).`,
      },
      {
        question: `Mikor biztosan merőleges egy $e$ egyenes az $S$ síkra?`,
        options: [
          'Ha $e$ merőleges az $S$ sík egyetlen egyenesére.',
          'Ha $e$ merőleges az $S$ sík két párhuzamos egyenesére.',
          'Ha $e$ merőleges az $S$ sík két egymást metsző egyenesére.',
          'Ha $e$ döfi az $S$ síkot.',
        ],
        correct: 2,
        feedback: `Két párhuzamos egyenesre merőleges lehet egy olyan ferde egyenes is, amely nem merőleges a síkra. A merőlegességhez **két metsző** síkbeli egyenesre való merőlegesség szükséges és elégséges!`,
      },
      {
        question: `Az $ABCDEFGH$ téglatestben melyik állítás **hamis**?`,
        options: [
          '$AE \\perp AC$',
          '$BF \\parallel DH$',
          '$AB$ és $GH$ kitérő egyenesek',
          '$CG \\perp (ABCD)$',
        ],
        correct: 2,
        feedback: `Az $AB$ és $GH$ élek **párhuzamosak** (mindkettő benne van az $ABGH$ átlós síkban), tehát nem kitérőek!`,
      },
    ],
  },

  // ── 4. Két sík kölcsönös helyzete a térben ───────────────────
  { type: 'section', title: 'Két sík kölcsönös helyzete a térben' },
  {
    type: 'rule',
    title: 'Két különböző sík helyzete és párhuzamossági kritériuma',
    body: `Két különböző sík ($S_1$ és $S_2$) kölcsönös helyzete a térben kétféle lehet:
1. **Párhuzamos síkok** ($S_1 \\parallel S_2$): nincs közös pontjuk. Két sík pontosan akkor párhuzamos, ha az egyik sík **két egymást metsző** egyenese párhuzamos a másik síkkal.
2. **Metsző síkok**: közös pontjaik egyetlen egyenest, a **metszésvonalat** alkotják.

**Párhuzamos síkok metszete egy harmadik síkkal:** Ha két párhuzamos síkot ($S_1 \\parallel S_2$) egy harmadik $S_3$ síkkal metszünk el, akkor a két metszésvonal **párhuzamos** egymással ($m_1 \\parallel m_2$). Ezt használjuk például hasábok és kockák síkmetszeteinek szerkesztésekor!`,
  },
  {
    type: 'tip',
    title: 'Pont és párhuzamos síkok távolsága',
    body: `Egy $P$ pont és egy $S$ sík **távolsága** a $P$-ből $S$-re bocsátott merőleges szakasz ($PT$) hossza — ez a legrövidebb távolság $P$ és az $S$ sík pontjai között. Két párhuzamos sík távolsága az egyik sík bármely pontjának a másik síktól mért távolsága (pl. egy téglatest szemközti lapjainak távolsága a hozzájuk merőleges él hossza).`,
  },

  // ── 5. Merőleges vetület, egyenes és sík hajlásszöge ─────────
  { type: 'section', title: 'Merőleges vetület, egyenes és sík hajlásszöge' },
  {
    type: 'definition',
    term: 'Merőleges vetület és hajlásszög',
    body: `- Egy $P$ pont **merőleges vetülete** az $S$ síkra a $P$-ből $S$-re bocsátott merőleges egyenes $T$ talppontja.
- Egy $e$ egyenes **merőleges vetülete** az $S$ síkra az $e$ pontjai merőleges vetületeinek halmaza (ha $e \\not\\perp S$, ez egy $e'$ egyenes az $S$ síkban).
- Egy $e$ egyenes és egy $S$ sík **hajlásszöge** ($\\varphi$) az $e$ egyenesnek és az $S$ síkra vett $e'$ **merőleges vetületének** a hajlásszöge:
$$
0^\\circ \\le \\varphi \\le 90^\\circ.
$$`,
  },
  {
    type: 'rule',
    title: 'Hogyan számoljuk ki egy egyenes és egy sík hajlásszögét?',
    body: `1. Keresd meg az $e$ egyenes és az $S$ sík $M$ **döféspontját**.
2. Válassz az $e$ egyenesen egy alkalmas $P$ pontot (általában a test egy csúcsát), és bocsáss belőle **merőlegest** az $S$ síkra: a talppont legyen $T$!
3. Kösd össze $M$-et és $T$-t: az $MT$ egyenes lesz az $e$ **merőleges vetülete** ($e'$) az $S$ síkra!
4. A keletkező **$PMT$ derékszögű háromszögben** ($PTM\\sphericalangle = 90^\\circ$) a keresett hajlásszög $\\varphi = PMT\\sphericalangle$:
$$
\\sin\\varphi = \\frac{PT}{PM}, \\qquad \\cos\\varphi = \\frac{MT}{PM}, \\qquad \\operatorname{tg}\\varphi = \\frac{PT}{MT}.
$$
**Speciális esetek:** Ha $e \\parallel S$ (vagy $e \\subset S$), akkor $\\varphi = 0^\\circ$; ha $e \\perp S$, akkor $\\varphi = 90^\\circ$.`,
  },
  {
    type: 'figure',
    figure: <LinePlaneAngleFigure />,
    caption: 'Az e egyenes és az S sík φ hajlásszöge az M döféspontnál, az e és az e′ merőleges vetület között alakul ki (△PMT derékszögű).',
  },
  {
    type: 'tip',
    title: 'A leggyakoribb érettségi hiba elkerülése',
    body: `Az egyenes és sík hajlásszöge **nem** az egyenes és a sík *bármelyik* egyenese közötti szög, hanem a legkisebb ilyen szög: mindig a **merőleges vetülettel** bezárt szöget kell venni! Ellenőrizd mindig, hogy a $PT$ szakasz tényleg **merőleges-e a teljes $S$ síkra**!`,
  },

  // ── 6. Kocka és téglatest lapátlója, testátlója és hajlásszögei
  { type: 'section', title: 'Kocka és téglatest lapátlója, testátlója és hajlásszögei' },
  {
    type: 'rule',
    title: 'Téglatest és kocka lapátlói, testátlója (térbeli Pitagorasz-tétel)',
    body: `Egy $a, b, c$ élű **téglatestben**:
- A háromféle **lapátló**:
$$
d_1 = \\sqrt{a^2 + b^2}, \\qquad d_2 = \\sqrt{a^2 + c^2}, \\qquad d_3 = \\sqrt{b^2 + c^2}.
$$
- A **testátló** (az $ACG$ derékszögű háromszögből, ahol $AC = d_1$ és $CG = c$):
$$
d = \\sqrt{d_1^2 + c^2} = \\sqrt{a^2 + b^2 + c^2}.
$$
- **Kocka** ($a = b = c$) esetén különösen szép képleteket kapunk:
$$
d_{\\text{lap}} = a\\sqrt{2}, \\qquad d_{\\text{test}} = a\\sqrt{3}.
$$`,
  },
  {
    type: 'rule',
    title: 'A testátló hajlásszöge az alaplappal és az oldallapokkal',
    body: `Az $ABCDEFGH$ téglatestben tekintsük az $AG$ testátlót!
1. **Hajlásszög az $ABCD$ alaplappal ($\\alpha$):** A $G$ csúcs merőleges vetülete az alaplapra $C$ (mert $CG \\perp (ABCD)$), így az $AG$ vetülete az $AC = d_1$ lapátló. Az $ACG$ derékszögű háromszögben:
$$
\\sin\\alpha = \\frac{c}{d}, \\qquad \\operatorname{tg}\\alpha = \\frac{c}{\\sqrt{a^2 + b^2}}.
$$
2. **Hajlásszög az $ABFE$ elülső oldallappal ($\\beta$):** A $G$ csúcs vetülete az $ABFE$ síkra $F$ (mert $GF \\perp (ABFE)$), a vetület $AF = \\sqrt{a^2 + c^2}$, így $\\sin\\beta = \\dfrac{b}{d}$.
3. **Kockában** minden lappal ugyanakkora szöget zár be a testátló:
$$
\\sin\\alpha = \\frac{a}{a\\sqrt{3}} = \\frac{1}{\\sqrt{3}} \\quad \\left(\\operatorname{tg}\\alpha = \\frac{1}{\\sqrt{2}}\\right) \\implies \\alpha \\approx 35{,}26^\\circ.
$$`,
  },
  {
    type: 'figure',
    figure: <CuboidDiagonalsFigure />,
    caption: 'A téglatest ACG derékszögű háromszöge: a két befogó az AC = d₁ lapátló és a CG = c magasság, az átfogó az AG = d testátló.',
  },
  {
    type: 'tip',
    title: 'Hasznos azonosság a három lappal bezárt szögekre',
    body: `Ha egy téglatest testátlója a három különböző lappal $\\alpha, \\beta, \\gamma$ szöget zár be, akkor:
$$
\\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = \\frac{c^2}{d^2} + \\frac{b^2}{d^2} + \\frac{a^2}{d^2} = \\frac{a^2 + b^2 + c^2}{d^2} = 1.
$$
Ezt használhatod gyors ellenőrzésre, ha több hajlásszöget is ki kell számolnod ugyanabban a téglatestben!`,
  },

  // ── 7. Gúla oldalélének hajlásszöge az alaplappal ───────────
  { type: 'section', title: 'Gúla oldalélének hajlásszöge az alaplappal' },
  {
    type: 'rule',
    title: 'Az oldalél hajlásszöge szabályos gúlában',
    body: `Egy **szabályos $n$-oldalú gúla** csúcsa legyen $M$, az alaplap középpontja (a magasság talppontja) $T$. Mivel $MT \\perp (\\text{alaplap})$, az $MA$ oldalél merőleges vetülete az alaplapra az $AT = R$ szakasz (az alaplap köré írt kör sugara). Az **$ATM$ derékszögű háromszögben** az oldalél alaplappal bezárt $\\alpha = MAT\\sphericalangle$ szögére:
$$
\\operatorname{tg}\\alpha = \\frac{m}{R}, \\qquad \\sin\\alpha = \\frac{m}{b}, \\qquad \\cos\\alpha = \\frac{R}{b},
$$
ahol $m = MT$ a gúla magassága, $b = MA$ az oldalél hossza.
- **Szabályos négyoldalú (négyzet alapú) gúlában:** az alaplap négyzet, így $R = \\dfrac{d}{2} = \\dfrac{a\\sqrt{2}}{2}$.
- **Szabályos háromoldalú gúlában (pl. tetraéder):** az alaplap szabályos háromszög, így $R = \\dfrac{2}{3}m_a = \\dfrac{a\\sqrt{3}}{3}$.
- **Szabályos hatoldalú gúlában:** az alaplap szabályos hatszög, így $R = a$.`,
  },
  {
    type: 'figure',
    figure: <PyramidEdgeAngleFigure />,
    caption: 'Szabályos négyoldalú gúlában az oldalél (b) alaplappal bezárt α hajlásszögét az △ATM derékszögű háromszögben számoljuk ki, ahol AT = d/2 = a√2/2.',
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy téglatest élei $a = 3\\text{ cm}$, $b = 4\\text{ cm}$ és $c = 12\\text{ cm}$. Mekkora a testátlója?`,
        options: ['$13\\text{ cm}$', '$19\\text{ cm}$', '$15\\text{ cm}$', '$12\\sqrt{2}\\text{ cm}$'],
        correct: 0,
        feedback: `$d = \\sqrt{3^2 + 4^2 + 12^2} = \\sqrt{9 + 16 + 144} = \\sqrt{169} = 13\\text{ cm}$.`,
      },
      {
        question: `Mekkora egy kocka testátlójának és alaplapjának hajlásszöge (közelítőleg)?`,
        options: ['$30^\\circ$', '$35{,}3^\\circ$', '$45^\\circ$', '$60^\\circ$'],
        correct: 1,
        feedback: `$\\sin\\alpha = \\frac{a}{a\\sqrt{3}} = \\frac{1}{\\sqrt{3}} \\approx 0{,}5774 \\implies \\alpha \\approx 35{,}26^\\circ \\approx 35{,}3^\\circ$. Vigyázat: nem $45^\\circ$!`,
      },
      {
        question: `Egy szabályos négyoldalú gúla alapéle $a = 6\\sqrt{2}\\text{ cm}$, magassága $m = 6\\text{ cm}$. Mekkora az oldalél alaplappal bezárt szöge?`,
        options: ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$54{,}7^\\circ$'],
        correct: 1,
        feedback: `Az alaplap félátlója $R = \\frac{a\\sqrt{2}}{2} = \\frac{6\\sqrt{2}\\cdot\\sqrt{2}}{2} = 6\\text{ cm}$. Mivel $m = 6\\text{ cm}$, $\\operatorname{tg}\\alpha = \\frac{6}{6} = 1 \\implies \\alpha = 45^\\circ$.`,
      },
    ],
  },

  // ── 8. (EMELT) Két sík hajlásszöge (lapszög) ─────────────────
  { type: 'section', levels: EMELT, title: 'Két sík hajlásszöge (lapszög)' },
  {
    type: 'definition',
    levels: EMELT,
    term: 'Két sík hajlásszöge (lapszög)',
    body: `Két egymást metsző sík ($S_1$ és $S_2$) metszésvonala legyen $m$. A két sík **hajlásszögét** úgy kapjuk meg, hogy az $m$ metszésvonal egy tetszőleges $P$ pontjában **mindkét síkban merőlegest** állítunk $m$-re ($a \\subset S_1, a \\perp m$ és $b \\subset S_2, b \\perp m$). A két sík hajlásszöge az $a$ és $b$ egyenesek hajlásszöge (két sík hajlásszöge $0^\\circ \\le \\varphi \\le 90^\\circ$; ha két **félsík**, azaz egy test két lapjának lapszögéről beszélünk, az lehet tompaszög is: $0^\\circ < \\varphi < 180^\\circ$).`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A lapszög megkeresésének biztos receptje',
    body: `1. **Azonosítsd az $m$ metszésvonalat** (pl. gúla alapéle vagy közös oldaléle, téglatest egyik éle).
2. Keress egy olyan $S_{\\perp}$ **metszősíkot, amely merőleges $m$-re**!
3. Ez a sík az $S_1$ és $S_2$ síkokból két olyan $a$ és $b$ egyenest metsz ki, amelyek biztosan merőlegesek $m$-re ($a \\perp m$ és $b \\perp m$).
4. A keresett lapszög az $a$ és $b$ közötti $\\varphi$ szög.

**Merőleges síkok:** Két sík merőleges ($S_1 \\perp S_2$), ha hajlásszögük $90^\\circ$. Ez pontosan akkor teljesül, ha az egyik sík tartalmaz egy, a másik síkra merőleges egyenest.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <DihedralAngleFigure />,
    caption: 'Két sík hajlásszöge: az m metszésvonal P pontjában mindkét síkban merőlegest állítunk m-re (a ⊥ m, b ⊥ m), és az így kapott a, b egyenesek φ szögét mérjük.',
  },

  // ── 9. (EMELT) A három merőleges tétele ──────────────────────
  { type: 'section', levels: EMELT, title: 'A három merőleges tétele' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A három merőleges tétele és megfordítása',
    body: `Legyen $P$ az $S$ síkon kívüli pont, $T$ a $P$ pont merőleges vetülete az $S$ síkra (vagyis $PT \\perp S$), és legyen $e \\subset S$ egy tetszőleges egyenes a síkban, $Q \\in e$ pedig egy pont rajta. Ekkor:
$$
TQ \\perp e \\quad \\Longleftrightarrow \\quad PQ \\perp e.
$$
Szavakkal: egy síkra bocsátott ferde szakasz ($PQ$) pontosan akkor merőleges egy síkbeli egyenesre ($e$), ha a ferde szakasz síkra vett merőleges vetülete ($TQ$) is merőleges az $e$ egyenesre!

**Miért óriási segítség ez?** Mert ha $PT \\perp S$ és $TQ \\perp e$, akkor $PQ$ is merőleges $e$-re, tehát a $PTQ$ háromszög $Q$ csúcsánál lévő $PQT\\sphericalangle$ szög **azonnal megadja** a $(P, e)$ sík és az $S$ sík hajlásszögét, a $PQ$ szakasz hossza pedig a $P$ pont és az $e$ egyenes távolsága:
$$
PQ = \\sqrt{PT^2 + TQ^2}.
$$`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <ThreePerpendicularsFigure />,
    caption: 'A három merőleges tétele: adott PT ⊥ S esetén TQ ⊥ e pontosan akkor teljesül, ha PQ ⊥ e.',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Így alkalmazd a három merőleges tételét 3 másodperc alatt',
    body: `Ha egy $P$ térbeli pont távolságát keresed egy alaplapban fekvő $e$ egyenestől (pl. téglatest felső csúcsának távolsága az alaplap átlójától):
1. Ejtsd le $P$-t merőlegesen az alaplapra ($T$ talppont).
2. A síkban keress merőlegest $T$-ből az $e$ egyenesre ($Q$ talppont — ez már sima síkgeometria!).
3. A $PQ$ szakasz a három merőleges tétele miatt merőleges $e$-re, hossza pedig Pitagorasz-tétellel $PQ = \\sqrt{PT^2 + TQ^2}$.`,
  },

  // ── 10. (EMELT) Szabályos gúla oldallapjainak hajlásszögei ───
  { type: 'section', levels: EMELT, title: 'Szabályos gúla oldallapjainak hajlásszögei' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Oldallap és alaplap hajlásszöge, valamint szomszédos oldallapok hajlásszöge',
    body: `Tekintsünk egy szabályos $n$-oldalú gúlát ($M$ csúcs, $T$ alaplap-középpont, $m = MT$ magasság, $a$ alapél, $b$ oldalél, $m_o$ az oldallap alapélhez tartozó magassága).
1. **Oldallap hajlásszöge az alaplappal ($\\beta$):** Legyen $F$ az $AB$ alapél felezőpontja. Mivel $MT \\perp (\\text{alaplap})$ és $TF \\perp AB$ ($TF = r$, az alaplapba írt kör sugara), a három merőleges tétele miatt $MF \\perp AB$ is igaz! Így az **$MTF$ derékszögű háromszögben**:
$$
\\operatorname{tg}\\beta = \\frac{m}{r}, \\qquad \\sin\\beta = \\frac{m}{m_o}, \\qquad \\cos\\beta = \\frac{r}{m_o}.
$$
   - Szabályos négyoldalú gúlában: $r = \\dfrac{a}{2}$.
   - Szabályos háromoldalú gúlában: $r = \\dfrac{1}{3}m_a = \\dfrac{a\\sqrt{3}}{6}$.
   - Szabályos hatoldalú gúlában: $r = \\dfrac{a\\sqrt{3}}{2}$.

2. **Két szomszédos oldallap hajlásszöge ($\\delta$):** A két szomszédos oldallap (pl. $ABM$ és $BCM$) közös metszésvonala a $BM$ oldalél. Bocsássunk merőlegest az $A$ csúcsból a $BM$ oldalélre; a talppont legyen $K$! A szimmetria miatt a $CK$ szakasz is ugyanabba a $K$ pontba érkezik és $CK \\perp BM$. Ezért a keresett lapszög $\\delta = AKC\\sphericalangle$, amelyet az **$AKC$ egyenlő szárú háromszögből** számolunk ki:
   - $AK = CK = m_b$ (az oldallap $BM$ oldalélhez tartozó magassága, amelyet területből számolunk: $a \\cdot m_o = b \\cdot m_b \\implies m_b = \\dfrac{a \\cdot m_o}{b}$),
   - az alap az $AC$ alapátló (négyzet alapnál $AC = a\\sqrt{2}$),
   - koszinusztétellel vagy felező derékszögű háromszögből:
$$
\\sin\\frac{\\delta}{2} = \\frac{AC / 2}{m_b} \\qquad \\text{vagy} \\qquad \\cos\\delta = \\frac{2m_b^2 - AC^2}{2m_b^2}.
$$`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Ne keverd össze az oldallap két különböző magasságát!',
    body: `Egy szabályos gúla egyenlő szárú háromszög oldallapjának **kétféle magassága** van:
- $m_o$ az **alapélhez ($a$)** tartozó magasság — ez kell az **oldallap–alaplap hajlásszöghöz** ($\\beta$) és a palást területéhez!
- $m_b$ az **oldalélhez ($b$)** tartozó magasság — ez kell a **szomszédos oldallapok hajlásszögéhez** ($\\delta$)!
A kettőt a háromszög területének kétféle felírása köti össze: $a \\cdot m_o = b \\cdot m_b$.`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Egy szabályos négyoldalú gúla alapéle $a = 10\\text{ cm}$, magassága $m = 5\\sqrt{3}\\text{ cm}$. Mekkora az oldallap és az alaplap hajlásszöge?`,
        options: ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$75^\\circ$'],
        correct: 2,
        feedback: `Az alaplapba írt kör sugara $r = \\frac{a}{2} = 5\\text{ cm}$, így $\\operatorname{tg}\\beta = \\frac{m}{r} = \\frac{5\\sqrt{3}}{5} = \\sqrt{3} \\implies \\beta = 60^\\circ$.`,
      },
      {
        question: `Egy szabályos négyoldalú gúla két szomszédos oldallapjának hajlásszöge ($\\delta$) mindig:`,
        options: [
          'hegyesszög ($\\delta < 90^\\circ$)',
          'derékszög ($\\delta = 90^\\circ$)',
          'tompaszög ($90^\\circ < \\delta < 180^\\circ$)',
          'egyenlő az oldallap alaplappal bezárt szögével',
        ],
        correct: 2,
        feedback: `Ha a gúla magassága a végtelenbe tart, az oldallapok függőlegesek lesznek ($\\delta \\to 90^\\circ$); ha a magasság $0$-hoz tart, $\\delta \\to 180^\\circ$. Ezért négyzet alapú szabályos gúlában mindig $90^\\circ < \\delta < 180^\\circ$ (tompaszög)!`,
      },
      {
        question: `Az $ABCD$ négyzet $A$ csúcsából a négyzet síkjára merőlegesen felmérjük az $AP = 3$ szakaszt. A négyzet oldala $4$. Mekkora a $P$ pont távolsága a $BC$ egyenestől?`,
        options: ['$4$', '$5$', '$7$', '$\\sqrt{41}$'],
        correct: 1,
        feedback: `Mivel $PA \\perp (ABCD)$ és $AB \\perp BC$, a három merőleges tétele miatt $PB \\perp BC$. Tehát a távolság $PB = \\sqrt{PA^2 + AB^2} = \\sqrt{3^2 + 4^2} = 5$.`,
      },
    ],
  },

  // ── 11. (EMELT) Kitérő egyenesek hajlásszöge és távolsága ────
  { type: 'section', levels: EMELT, title: 'Kitérő egyenesek hajlásszöge és távolsága' },
  {
    type: 'definition',
    levels: EMELT,
    term: 'Kitérő egyenesek hajlásszöge és normáltranszverzálisa',
    body: `- **Kitérő egyenesek hajlásszöge:** Ha az egyik kitérő egyenest (vagy mindkettőt) párhuzamosan eltoljuk úgy, hogy egy közös pontban metsszék egymást, a kapott két metsző egyenes hajlásszögét ($0^\\circ < \\varphi \\le 90^\\circ$) nevezzük a két kitérő egyenes hajlásszögének. (Ha $\\varphi = 90^\\circ$, a kitérő egyeneseket **merőlegesnek** nevezzük.)
- **Normáltranszverzális (közös merőleges):** Bármely két kitérő egyeneshez ($e, f$) létezik pontosan **egy** olyan egyenes, amely mindkettőt metszi és mindkettőre merőleges. Az $e$-n és $f$-en lévő két metszéspont ($P \\in e, Q \\in f$) által meghatározott $PQ$ szakasz hossza a két kitérő egyenes **távolsága** (a legrövidebb távolság egy $e$-beli és egy $f$-beli pont között).`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Két bevált módszer kitérő egyenesek távolságának kiszámítására',
    body: `1. **Közvetlen normáltranszverzális keresése:** Keress olyan $PQ$ szakaszt ($P \\in e, Q \\in f$), amelyről látszik, hogy $PQ \\perp e$ és $PQ \\perp f$.
   - *Példa ($a$ élű kockában):* $AB$ és $CG$ kitérő élek közös merőlegese a $BC$ él ($BC \\perp AB$ és $BC \\perp CG$), tehát $d(AB; CG) = a$.
   - *Példa ($a$ élű szabályos tetraéderben):* két szemközti él (pl. $AB$ és $CD$) felezőpontjait összekötő $F_1 F_2$ szakasz merőleges mindkét élre (szimmetria miatt), hossza:
$$
d(AB; CD) = \\frac{a\\sqrt{2}}{2}.
$$
2. **Párhuzamos síkok módszere:** Fektess az egyik egyenesen ($e$) át a másikkal ($f$) párhuzamos $S$ síkot (vagy két párhuzamos síkot $S_1 \\supset e$ és $S_2 \\supset f$). Ekkor a két kitérő egyenes távolsága megegyezik az $f$ egyenes és az $S$ sík (illetve az $S_1$ és $S_2$ párhuzamos síkok) távolságával!
   - *Példa ($a$ élű kockában):* $AB \\subset (ABCD)$ és $EG \\subset (EFGH)$, ahol $(ABCD) \\parallel (EFGH)$, ezért $d(AB; EG) = d((ABCD); (EFGH)) = a$!
   - *További nevezetes eset ($a$ élű kockában):* az $AB$ él és a $DG$ lapátló kitérő; a $BCGF$ lap és az $ADHE$ lap párhuzamos ugyan, de $AB$ nem fekszik ezekben — viszont az $AB$-vel párhuzamos $EF$ miatt az $AB$ és $DG$ távolsága a $D$-n és $G$-n átmenő, $AB$-vel párhuzamos $(CDHG)$ sík? Nem, a $DG$ benne van a $(CDHG)$ síkban, és $AB \\parallel (CDHG)$! Ezért $d(AB; DG) = d(AB; (CDHG)) = BC = a$!`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <SkewLinesDistanceFigure />,
    caption: 'Az ABCDEFGH kockában az AB és CG kitérő élek normáltranszverzálisa a BC él (BC ⊥ AB és BC ⊥ CG), így távolságuk d(AB; CG) = a.',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Merőleges vetítés módszere (harmadik trükk emelt szintre)',
    body: `Ha az $e$ egyenes merőleges egy $S$ síkra, akkor $e$ vetülete az $S$ síkon egyetlen $T$ pont, az $f$ kitérő egyenes vetülete pedig egy $f'$ egyenes az $S$ síkban. Ekkor a két kitérő egyenes távolsága egyszerűen a **$T$ pont és az $f'$ egyenes síkbeli távolsága**! Például egy $a$ élű kockában a $CG$ él merőleges az $ABCD$ alaplapra (vetülete $C$), a $BD$ átló benne fekszik az alaplapban, így $d(CG; BD) = d(C; BD) = \\dfrac{a\\sqrt{2}}{2}$.`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Egy $a = 6\\text{ cm}$ élű $ABCDEFGH$ kockában mekkora az $AB$ és az $EG$ kitérő egyenesek hajlásszöge?`,
        options: ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'],
        correct: 1,
        feedback: `Toljuk el $AB$-t párhuzamosan az $EF$ élbe! Az $EF$ és az $EG$ (lapátló) egy négyzet oldala és átlója, hajlásszögük $45^\\circ$.`,
      },
      {
        question: `Egy $a = 6\\text{ cm}$ élű $ABCDEFGH$ kockában mekkora az $AC$ és a $BF$ kitérő egyenesek távolsága?`,
        options: ['$6\\text{ cm}$', '$3\\sqrt{2}\\text{ cm}$', '$6\\sqrt{2}\\text{ cm}$', '$3\\text{ cm}$'],
        correct: 1,
        feedback: `A $BF$ él merőleges az $ABCD$ síkra (vetülete $B$), az $AC$ átló benne van az alaplapban. A távolság $B$ távolsága $AC$-től, azaz a félátló: $\\frac{6\\sqrt{2}}{2} = 3\\sqrt{2}\\text{ cm}$.`,
      },
      {
        question: `Egy $a$ élű szabályos tetraéder két szemközti (kitérő) élének hajlásszöge:`,
        options: ['$45^\\circ$', '$60^\\circ$', '$70{,}5^\\circ$', '$90^\\circ$'],
        correct: 3,
        feedback: `Ha $F$ az $AB$ él felezőpontja, akkor a $CDF$ síkra $AB$ merőleges ($AB \\perp CF$ és $AB \\perp DF$), így $AB \\perp CD$, vagyis a szemközti élek hajlásszöge $90^\\circ$!`,
      },
      {
        question: `Egy $a = 4\\text{ cm}$ élű kockában mekkora a $BD$ és az $AF$ kitérő lapátlók hajlásszöge?`,
        options: ['$45^\\circ$', '$60^\\circ$', '$90^\\circ$', '$30^\\circ$'],
        correct: 1,
        feedback: `Toljuk el $AF$-et a vele párhuzamos $DG$ lapátlóba! A $BD$, $DG$ és $BG$ lapátlók egyenlő oldalú háromszöget alkotnak (mindegyik $a\\sqrt{2}$), így $BDG\\sphericalangle = 60^\\circ$.`,
      },
    ],
  },

  // ── Összefoglalás ────────────────────────────────────────────
  {
    type: 'summary',
    levels: KOZEP,
    items: [
      '**Sík meghatározása és kölcsönös helyzetek:** egy síkot 3 nem kollineáris pont, 1 egyenes + 1 külső pont, 2 metsző vagy 2 párhuzamos egyenes határoz meg. Két egyenes lehet **metsző**, **párhuzamos** vagy **kitérő** (utóbbinak nincs közös pontja és nincs közös síkja).',
      '**Merőlegesség síkra:** $e \\perp S \\iff e$ merőleges az $S$ sík két egymást metsző egyenesére; ekkor $e$ a sík minden egyenesére merőleges.',
      '**Egyenes és sík hajlásszöge:** az egyenes és a síkra vett **merőleges vetülete** közötti $\\varphi \\in [0^\\circ; 90^\\circ]$ szög ($\\sin\\varphi = \\frac{PT}{PM}$, $\\operatorname{tg}\\varphi = \\frac{PT}{MT}$).',
      '**Téglatest, kocka és gúla:** téglatestben $d_1 = \\sqrt{a^2+b^2}$, $d = \\sqrt{a^2+b^2+c^2}$; kockában $d_{\\text{lap}} = a\\sqrt{2}$, $d_{\\text{test}} = a\\sqrt{3}$ és a testátló hajlásszöge a lapokkal $\\approx 35{,}3^\\circ$; szabályos gúla oldalélének hajlásszögéhez az $ATM$ háromszögben $AT = R$ (négyzet alapnál $R = \\frac{a\\sqrt{2}}{2}$).',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Középszint alapjai:** egyenesek és síkok kölcsönös helyzete, merőlegesség síkra, egyenes és sík hajlásszöge, téglatest/kocka lap- és testátlója, gúla oldalélének hajlásszöge.',
      '**Két sík hajlásszöge és három merőleges tétele:** a lapszöget a metszésvonalra mindkét síkban állított merőlegesek zárják be; $PT \\perp S$ esetén $TQ \\perp e \\iff PQ \\perp e$.',
      '**Szabályos gúla lapszögei:** oldallap–alaplap szögéhez $\\operatorname{tg}\\beta = \\frac{m}{r}$ (négyzet alapnál $r = \\frac{a}{2}$); két szomszédos oldallap $\\delta$ szögéhez $m_b = \\frac{a\\cdot m_o}{b}$ és $\\sin\\frac{\\delta}{2} = \\frac{AC/2}{m_b}$.',
      '**Kitérő egyenesek:** hajlásszögük párhuzamos eltolással metszővé tett egyenesek szöge; távolságuk a **normáltranszverzális** hossza, amely párhuzamos síkok távolságával vagy merőleges vetítéssel is kiszámítható (szabályos tetraéder szemközti élei: $90^\\circ$ és $\\frac{a\\sqrt{2}}{2}$).',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Most nézd meg a **Kidolgozott feladatok** fülön a 11 lépésről lépésre megoldott példát, az 5 tipikus érettségi hibát és a 4 pontozott érettségi mintafeladatot!',
  },
];
