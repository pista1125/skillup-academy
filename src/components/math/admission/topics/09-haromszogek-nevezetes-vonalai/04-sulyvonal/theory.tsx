import type { ExamType, LessonBlock } from '../../../types';
import {
  CentroidAlwaysInsideFigure,
  CentroidTrisectionFigure,
  IsoscelesMediansFigure,
  MedianAreaHalvingFigure,
  MedianDefinitionFigure,
  MedianPerimeterDiffFigure,
  MedianVsAltitudeFigure,
  RightTriangleMedianAnglesFigure,
  RightTriangleMedianFigure,
} from './figures';

const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_NYOLCADIK = [
  `**Súlyvonal ($s_a, s_b, s_c$):** a háromszög egyik csúcsát a szemközti oldal **felezőpontjával** összekötő szakasz ($AF_c = F_cB = \\frac{c}{2}$). Általános háromszögben nem merőleges az oldalra és nem felezi a szöget.`,
  `**Súlypont ($S$):** a három súlyvonal közös metszéspontja (fizikai értelemben a tömegközéppont), amely **minden háromszögben** a háromszög **belsejében** helyezkedik el.`,
  `**$2 : 1$ harmadolási arány:** a súlypont minden súlyvonalat a csúcstól számítva **$2 : 1$** arányban oszt fel ($CS = \\frac{2}{3} s_c$, $SF_c = \\frac{1}{3} s_c$, $CS = 2 \\cdot SF_c$).`,
  `**Területarányok:** egy súlyvonal **két egyenlő területű** ($\\frac{1}{2}T$) részre, a három súlyvonal együtt **hat egyenlő területű** ($\\frac{1}{6}T$) kis háromszögre osztja a háromszöget.`,
  `**Derékszögű háromszög és kerületkülönbség:** derékszögű háromszögben az átfogóhoz tartozó súlyvonal az átfogó fele ($s_c = \\frac{c}{2}$, két egyenlő szárú háromszögre bont); általános háromszögben $K_{ACF_c} - K_{BCF_c} = \\lvert b - a \\rvert$.`,
];

/**
 * 9.4 Súlyvonal, súlypont – ELMÉLET (Tananyag fül, 8. osztály).
 */
export const sulyvonalTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `Ha egy egyenletes vastagságú, háromszög alakú kartonlapot szeretnél egyetlen ceruzahegyen egyensúlyban tartani, pontosan a háromszög **súlypontjában** kell alátámasztanod! A 8. osztályos felvételin a **súlyvonal** definíciója mellett a súlypont híres **$2 : 1$-es harmadolási szabályát**, a súlyvonalak **területfelező–hatodoló** tulajdonságát, a **derékszögű háromszög átfogóhoz tartozó súlyvonalát** és a **kerületkülönbség-feladatokat** kérdezik leggyakrabban.`,
  },

  // ── 1. A háromszög súlyvonala ────────────────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'A háromszög súlyvonala',
  },
  {
    type: 'definition',
    levels: NYOLCADIK,
    term: 'Súlyvonal',
    body: `A háromszög **súlyvonala** az a szakasz, amely a háromszög egyik csúcsát összeköti a szemközti oldal **felezőpontjával**.
- Minden háromszögnek **$3$** súlyvonala van, és mindhárom teljes egészében a háromszög belsejében halad.
- Jelölés: az $a, b, c$ oldalak felezőpontjai $F_a, F_b, F_c$, a hozzájuk tartozó súlyvonalak pedig $s_a = AF_a$, $s_b = BF_b$, $s_c = CF_c$.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <MedianDefinitionFigure />,
    caption: 'A CFc súlyvonal a C csúcsot köti össze az AB oldal Fc felezőpontjával, így AFc = FcB.',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Súlyvonal, magasságvonal vagy szögfelező? Így különböztesd meg őket!',
    body: `| Nevezetes vonal | Honnan indul? | Mit tesz? | Mindig belül halad? |
|---|---|---|---|
| **Súlyvonal** ($s_c$) | A $C$ csúcsból | **Felezi** a szemközti $AB$ oldalt ($AF_c = F_cB$) | **Igen**, mindig! |
| **Magasságvonal** ($m_c$) | A $C$ csúcsból | **Merőleges** ($90^\\circ$) az $AB$ oldal egyenesére | Nem (tompaszögnél kívül is lehet) |
| **Belső szögfelező** ($f_\\gamma$) | A $C$ csúcsból | **Felezi** a $C$ csúcsnál lévő belső $\\gamma$ szöget | **Igen**, mindig! |`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <MedianVsAltitudeFigure />,
    caption: 'Általános háromszögben a súlyvonal (CFc) felezi az oldalt, a magasságvonal (CTc) viszont merőleges rá — a két szakasz különböző!',
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Összekeveri a súlyvonalat a magasságvonallal vagy a szögfelezővel',
    wrong: `„A súlyvonal mindig merőleges a szemközti oldalra, és felezi a csúcsnál lévő szöget.”`,
    why: `Általános háromszögben a csúcsot a szemközti oldal felezőpontjával összekötő szakasz **nem merőleges** az oldalra, és **nem felezi** a belső szöget!`,
    right: `A súlyvonal definíciója kizárólag a szemközti **oldal felezése** ($AF_c = F_cB$). Csak egyenlő szárú (alaphoz tartozó) vagy szabályos háromszögben esik egybe a magassággal és a szögfelezővel.`,
  },

  // ── 2. A súlypont fogalma és helyzete ────────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'A súlypont fogalma és helyzete',
  },
  {
    type: 'definition',
    levels: NYOLCADIK,
    term: 'Súlypont (S)',
    body: `Bármely háromszög három súlyvonala **egyetlen közös pontban** metszi egymást: ezt a pontot a háromszög **súlypontjának** nevezzük (jele általában **$S$**).
- **Fizikai jelentés:** egy egyenletes vastagságú és anyageloszlású háromszög alakú lemez **tömegközéppontja** pontosan a súlypont — ha itt támasztjuk alá, a lemez vízszintesen egyensúlyban marad!
- **Miért van mindig belül?** Mindegyik súlyvonal egy csúcsot a szemközti oldal belső pontjával (felezőpontjával) köt össze, ezért mindhárom szakasz a háromszög belsejében fut. Következésképp a közös metszéspontjuk, az $S$ súlypont **hegyes-, derék- és tompaszögű háromszögben is mindig a háromszög belsejében** van!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <CentroidAlwaysInsideFigure />,
    caption: 'A súlypont (S) a háromszög alakjától függetlenül mindig a háromszög belsejében helyezkedik el.',
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Nevezetes pontok összehasonlítása — melyik lehet kívül?',
    body: `- **Mindig a háromszög belsejében van:** a **súlypont** ($S$) és a **beírt kör középpontja** ($O_b$).
- **Kerülhet a határra vagy kívülre is:** a **köré írt kör középpontja** ($O$) és a **magasságpont** ($M$) — derékszögű háromszögben a határon, tompaszögűben kívül találhatók.`,
  },

  // ── 3. A súlypont és a 2 : 1 harmadolási arány ───────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'A súlypont és a 2 : 1 harmadolási arány',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'A harmadolási tulajdonság (CS : SFc = 2 : 1)',
    body: `A súlypont minden súlyvonalat a **csúcstól számítva $2 : 1$ arányban** oszt két részre — vagyis a csúcshoz közelebbi rész mindig **kétszerese** az oldalfelezőhöz közelebbi résznek:
$$CS : SF_c = 2 : 1 \\qquad \\Longleftrightarrow \\qquad CS = 2 \\cdot SF_c.$$
Mivel a teljes súlyvonal $2 + 1 = \\mathbf{3}$ egyenlő egységből áll:
$$SF_c = \\frac{1}{3} s_c \\qquad \\text{és} \\qquad CS = \\frac{2}{3} s_c.$$
Ugyanez igaz a másik két súlyvonalra is: $AS : SF_a = BS : SF_b = 2 : 1$.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <CentroidTrisectionFigure />,
    caption: 'A súlyponttól a csúcsig kétszer akkora a szakasz (2 egység), mint a súlyponttól az oldalfelezőig (1 egység).',
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Négy gyors kérdéstípus a 2 : 1 arányhoz',
    body: `| Mit adnak meg? | Hogyan számolsz? | Példa ($s_c = 12\\text{ cm}$) |
|---|---|---|
| A teljes $s_c$ súlyvonalat | Oszd el $3$-mal ($SF_c$), majd szorozd $2$-vel ($CS$) | $SF_c = 4\\text{ cm}$, $CS = 8\\text{ cm}$ |
| A rövidebb $SF_c$ részt | Szorozd meg $2$-vel ($CS$), vagy $3$-mal ($s_c$) | $SF_c = 4\\text{ cm} \\Rightarrow CS = 8\\text{ cm}, s_c = 12\\text{ cm}$ |
| A hosszabb $CS$ részt | Felezd meg ($SF_c$), és add össze ($s_c = 1{,}5 \\cdot CS$) | $CS = 8\\text{ cm} \\Rightarrow SF_c = 4\\text{ cm}, s_c = 12\\text{ cm}$ |
| A két rész különbségét ($CS - SF_c$) | Mivel $2x - x = x$, ez **pontosan $SF_c$**! | $CS - SF_c = 4\\text{ cm} \\Rightarrow SF_c = 4\\text{ cm}, s_c = 12\\text{ cm}$ |`,
  },

  // ── 4. Területfelezés és területarányok ───────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Területfelezés és területarányok',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Egy súlyvonal felezi, a három súlyvonal hatodolja a területet',
    body: `- **Egy súlyvonal ($2$ egyenlő rész):** a $CF_c$ súlyvonal két olyan részháromszögre ($\\triangle AF_cC$ és $\\triangle F_cBC$) osztja az $ABC$ háromszöget, amelyeknek **alapja egyenlő** ($AF_c = F_cB$) és a $C$ csúcsból húzott $m_c$ **magasságuk közös**. Ezért területük egyenlő: mindkettő az eredeti terület **$\\frac{1}{2}$ része** ($\\frac{1}{2}T$)!
- **Mindhárom súlyvonal ($6$ egyenlő rész):** a három súlyvonal együtt **hat darab egyenlő területű** kis háromszögre bontja az $ABC$ háromszöget. Mindegyik kis háromszög területe az eredeti terület **$\\frac{1}{6}$ része** ($\\frac{1}{6}T$).
- **Súlyponttal alkotott három nagy rész:** két-két szomszédos hatodrész együtt ($\\triangle ABS$, $\\triangle BCS$, $\\triangle CAS$) az eredeti háromszög területének **$\\frac{1}{3}$ része** ($\\frac{2}{6}T = \\frac{1}{3}T$).`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <MedianAreaHalvingFigure mode="half" />,
    caption: 'Az AFcC és FcBC háromszögek alapja egyenlő és magasságuk (mc) közös, ezért területük pontosan T/2 – T/2.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <MedianAreaHalvingFigure mode="sixths" />,
    caption: 'Mindhárom súlyvonallal behúzva 6 egyenlő területű (T/6) kis háromszög keletkezik az S súlypont körül.',
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Összetett részek területaránya pillanatok alatt',
    body: `Ha egy feladatban nem egyetlen hatodrészt, hanem összetett alakzatot kérdeznek, csak **számold meg, hány kis $T/6$-os háromszögből áll**:
- $\\triangle ASF_c$ = $1$ darab $\\Rightarrow \\frac{1}{6}T$,
- $\\triangle ABS$ vagy az $AF_cSF_b$ négyszög = $2$ darab $\\Rightarrow \\frac{2}{6}T = \\frac{1}{3}T$,
- $\\triangle AF_cC$ = $3$ darab $\\Rightarrow \\frac{3}{6}T = \\frac{1}{2}T$.`,
  },

  // ── 5. Derékszögű háromszög átfogóhoz tartozó súlyvonala ─────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Derékszögű háromszög átfogóhoz tartozó súlyvonala',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Az átfogóhoz tartozó súlyvonal az átfogó fele (Thalész-tétel kapcsolata)',
    body: `Derékszögű háromszögben a derékszögű csúcsból az $AB$ átfogó $F_c$ felezőpontjába húzott súlyvonal hossza **pontosan az átfogó fele**:
$$s_c = CF_c = AF_c = F_cB = \\frac{c}{2}.$$
**Miért igaz ez?** A **Thalész-tétel** szerint a derékszögű háromszög köré írt körének középpontja éppen az $AB$ átfogó $F_c$ felezőpontja! Ezért az $F_cA$, $F_cB$ és $F_cC$ szakaszok mind ugyanannak a körnek a sugarai ($R = \\frac{c}{2}$), így egyenlők.
- Emiatt a $CF_c$ súlyvonal **két egyenlő szárú háromszögre** ($\\triangle AF_cC$ és $\\triangle BF_cC$) bontja a derékszögű háromszöget!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <RightTriangleMedianFigure
        hypotenuseLabel="c"
        medianLabel="sc = c/2"
        showMedianTicks
      />
    ),
    caption: 'Derékszögű háromszögben CFc = AFc = FcB = c/2, így két egyenlő szárú háromszög keletkezik.',
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'A tétel megfordítása is igaz!',
    body: `Ha egy háromszögben valamelyik oldalhoz tartozó súlyvonal hossza **pontosan az oldal fele** ($s_c = \\frac{c}{2}$), akkor az a háromszög biztosan **derékszögű**, és a derékszög a $C$ csúcsnál van! (Mert a $C$ pont rajta fekszik az $AB$ átmérőjű Thalész-körön.)`,
  },

  // ── 6. Szögszámítás derékszögű háromszög átfogóhoz tartozó súlyvonalával ─
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Szögszámítás derékszögű háromszög átfogóhoz tartozó súlyvonalával',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Egyenlő szárú szögek és a 2α külsőszög-szabály',
    body: `Mivel derékszögű háromszögben $AF_c = F_cB = CF_c$, a $CF_c$ súlyvonal azonnal megadja az összes keletkező szöget:
1. Az $AF_cC$ egyenlő szárú háromszögben ($AF_c = CF_c$):
$$\\sphericalangle ACF_c = \\alpha \\qquad \\text{és} \\qquad \\sphericalangle AF_cC = 180^\\circ - 2\\alpha.$$
2. A $BF_cC$ egyenlő szárú háromszögben ($BF_c = CF_c$):
$$\\sphericalangle BCF_c = \\beta = 90^\\circ - \\alpha \\qquad \\text{és} \\qquad \\sphericalangle BF_cC = 180^\\circ - 2\\beta = \\mathbf{2\\alpha}.$$
A súlyvonal és az átfogó bezárta két szög tehát pontosan **$2\\alpha$** és **$2\\beta$**!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <RightTriangleMedianAnglesFigure />,
    caption: 'Mivel ∡CFcB az AFcC háromszög külső szöge, értéke a két nem mellette fekvő belső szög összege: α + α = 2α.',
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Gyors felvételi trükk a súlyvonal és az átfogó szögére',
    body: `Ha derékszögű háromszögben megadják az egyik hegyesszöget (pl. $\\alpha = 28^\\circ$), a súlyvonal és az átfogó által bezárt hegyesszög azonnal **$2 \\cdot 28^\\circ = 56^\\circ$** (a másik, tompa mellékszög pedig $180^\\circ - 56^\\circ = 124^\\circ$).`,
  },

  // ── 7. Súlyvonalak egyenlő szárú és szabályos háromszögben ───────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Súlyvonalak egyenlő szárú és szabályos háromszögben',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Egybeeső nevezetes vonalak és egyenlő súlyvonalak',
    body: `- **Egyenlő szárú háromszögben ($AC = BC$):**
  1. Az $AB$ alaphoz tartozó $CF_c$ súlyvonal **egybeesik** a magasságvonallal, a csúcsszög szögfelezőjével és a szimmetriatengellyel ($s_c = m_c$).
  2. A két egyenlő szárhoz tartozó súlyvonal **egyenlő hosszúságú**: $s_a = s_b$ (és így $AS = BS$, valamint $SF_a = SF_b$).
- **Szabályos háromszögben ($a = b = c$):**
  - Mindhárom súlyvonal **egyenlő hosszúságú** ($s_a = s_b = s_c$), mindegyik egyben magasságvonal és szögfelező is, az $S$ súlypont pedig egybeesik a többi nevezetes ponttal.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <IsoscelesMediansFigure />,
    caption: 'Egyenlő szárú háromszögben az alaphoz tartozó súlyvonal merőleges az alapra (sc = mc), a két szár súlyvonala pedig egyenlő (sa = sb).',
  },

  // ── 8. Kerületkülönbség-feladatok súlyvonallal ───────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Kerületkülönbség-feladatok súlyvonallal',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'A két részháromszög kerületének különbsége: |b − a|',
    body: `A $CF_c$ súlyvonal két részháromszögre ($\\triangle ACF_c$ és $\\triangle BCF_c$) bontja az $ABC$ háromszöget. Írjuk fel mindkettő kerületét:
$$K_{ACF_c} = AC + CF_c + AF_c, \\qquad K_{BCF_c} = BC + CF_c + F_cB.$$
Mivel a **$CF_c$ súlyvonal közös oldal**, és a felezés miatt **$AF_c = F_cB$**, a különbségképzésnél mindkettő **kiesik**! Így:
$$K_{ACF_c} - K_{BCF_c} = AC - BC = b - a \\qquad \\text{(általánosan: } \\lvert b - a \\rvert\\text{)}.$$`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <MedianPerimeterDiffFigure />,
    caption: 'A CFc súlyvonal és az egyenlő AFc = FcB féloldalak kiesnek a különbségből, így a két kerület különbsége 11 − 7 = 4 cm.',
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Nem is kell ismerned a súlyvonal hosszát!',
    body: `Ne ijedj meg, ha egy felvételi feladatban a két részháromszög kerületének különbségét kérdezik, de sem a súlyvonal, sem az $AB$ alap hosszát nem adják meg! Mivel a képletben csak $\\lvert b - a \\rvert$ marad, a másik két oldal különbsége önmagában elég a válaszhoz.`,
  },

  // ── 9. Tipikus csapdák és gyors ellenőrzés ───────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Tipikus súlyvonal- és súlypont-csapdák és gyors ellenőrzés',
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Felcseréli a 2 : 1 arányt (1 : 2-nek számolja)',
    wrong: `„A $15\\text{ cm}$-es $CF_c$ súlyvonalon a csúcstól mért $CS$ szakasz $5\\text{ cm}$, az $SF_c$ pedig $10\\text{ cm}$.”`,
    why: `A súlypont mindig az **oldalfelezőhöz van közelebb** és a **csúcstól távolabb**! A hosszabbik ($2$ egységnyi) rész mindig a csúcsnál van.`,
    right: `Mindig a csúcstól indulj: **csúcs $\\leftrightarrow S$ = $2$ rész** ($10\\text{ cm}$), **$S \\leftrightarrow$ oldalfelező = $1$ rész** ($5\\text{ cm}$).`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Az átfogóhoz tartozó súlyvonal szabályát bármelyik oldalra alkalmazza',
    wrong: `„Egy derékszögű háromszög $6\\text{ cm}$-es befogójához tartozó súlyvonala $3\\text{ cm}$.”`,
    why: `Az $s_c = \\frac{c}{2}$ tulajdonság **kizárólag a derékszögű csúcsból az átfogóra** húzott súlyvonalra igaz — a befogókhoz tartozó súlyvonalak hosszabbak a befogó felénél!`,
    right: `Csak a **$90^\\circ$-os csúcsból az átfogó felezőpontjába** húzott súlyvonal egyenlő az átfogó felével!`,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Gyors ellenőrzőlista a 8. osztályos felvételihez',
    body: `| Kulcsfogalom | Mit jegyezz meg biztosan? |
|---|---|
| Súlyvonal ($CF_c$) | Csúcs $\\leftrightarrow$ szemközti oldal felezőpontja ($AF_c = F_cB$) |
| Súlypont ($S$) helye | **Minden** háromszögben a háromszög **belsejében** van |
| Harmadolási arány | $CS : SF_c = \\mathbf{2 : 1}$ ($CS = \\frac{2}{3}s_c$, $SF_c = \\frac{1}{3}s_c$) |
| Területfelosztás | $1$ súlyvonal $\\rightarrow \\mathbf{2}$ egyenlő rész ($\\frac{1}{2}T$); $3$ súlyvonal $\\rightarrow \\mathbf{6}$ egyenlő rész ($\\frac{1}{6}T$) |
| Derékszögű háromszög | Átfogóhoz tartozó súlyvonal $s_c = \\mathbf{\\frac{c}{2}}$, két egyenlő szárú háromszögre bont |
| Kerületkülönbség | $K_{ACF_c} - K_{BCF_c} = \\lvert b - a \\rvert$ (a súlyvonal kiesik!) |`,
  },

  // ── Összefoglaló kártya ───────────────────────────────────────────────────
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés ──────────────────────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Melyik állítás igaz **minden** háromszög súlyvonalára?`,
        levels: NYOLCADIK,
        options: [
          'Merőleges a szemközti oldalra',
          'Felezi a szemközti oldalt',
          'Felezi a csúcsnál lévő belső szöget',
        ],
        correct: 1,
        feedback: `A súlyvonal definíció szerint a csúcsot a szemközti oldal felezőpontjával köti össze, tehát mindig **felezi a szemközti oldalt**.`,
      },
      {
        question: `Hol helyezkedik el egy tompaszögű háromszög **súlypontja** ($S$)?`,
        levels: NYOLCADIK,
        options: [
          'A háromszög belsejében',
          'A leghosszabb oldal felezőpontjában',
          'A háromszögön kívül',
        ],
        correct: 0,
        feedback: `A súlypont **minden** háromszögben (tompaszögűben is!) a háromszög **belsejében** helyezkedik el.`,
      },
      {
        question: `Egy háromszög $s_c$ súlyvonala $18\\text{ cm}$ hosszú, súlypontja $S$. Milyen hosszú a $CS$ (csúcstól a súlypontig tartó) szakasz?`,
        levels: NYOLCADIK,
        options: ['$6\\text{ cm}$', '$9\\text{ cm}$', '$12\\text{ cm}$'],
        correct: 2,
        feedback: `A súlypont $2 : 1$ arányban oszt a csúcstól, így $CS = \\frac{2}{3} \\cdot 18 = \\mathbf{12\\text{ cm}}$ (a másik rész pedig $6\\text{ cm}$).`,
      },
      {
        question: `Egy $ABC$ háromszögben $S$ a súlypont, és $SF_c = 4{,}5\\text{ cm}$. Mekkora a teljes $CF_c$ súlyvonal hossza?`,
        levels: NYOLCADIK,
        options: ['$9\\text{ cm}$', '$13{,}5\\text{ cm}$', '$18\\text{ cm}$'],
        correct: 1,
        feedback: `Mivel $SF_c = \\frac{1}{3} s_c$, a teljes súlyvonal ennek háromszorosa: $CF_c = 3 \\cdot 4{,}5 = \\mathbf{13{,}5\\text{ cm}}$.`,
      },
      {
        question: `Egy $ABC$ háromszögben mindhárom súlyvonalat behúzzuk, metszéspontjuk az $S$ súlypont. Az $ABC$ háromszög területének **hányadrésze** egyetlen kis hatod-háromszög (pl. $\\triangle ASF_c$) területe?`,
        levels: NYOLCADIK,
        options: ['$\\frac{1}{6}$ része', '$\\frac{1}{3}$ része', '$\\frac{1}{2}$ része'],
        correct: 0,
        feedback: `A három súlyvonal $6$ egyenlő területű kis háromszögre bontja az eredeti háromszöget, ezért egy rész területe az eredeti terület **$\\frac{1}{6}$ része**.`,
      },
      {
        question: `Egy derékszögű háromszög átfogója $14\\text{ cm}$. Mekkora az átfogóhoz tartozó súlyvonala?`,
        levels: NYOLCADIK,
        options: ['$3{,}5\\text{ cm}$', '$7\\text{ cm}$', '$14\\text{ cm}$'],
        correct: 1,
        feedback: `Derékszögű háromszögben az átfogóhoz tartozó súlyvonal az átfogó fele: $\\frac{14}{2} = \\mathbf{7\\text{ cm}}$.`,
      },
      {
        question: `Egy $ABC$ derékszögű háromszögben $\\sphericalangle C = 90^\\circ$ és $\\alpha = 32^\\circ$. Mekkora szöget zár be az $AB$ átfogóhoz tartozó $CF_c$ súlyvonal az $F_cB$ félátfogóval ($\\sphericalangle CF_cB$)?`,
        levels: NYOLCADIK,
        options: ['$32^\\circ$', '$58^\\circ$', '$64^\\circ$'],
        correct: 2,
        feedback: `Mivel $\\triangle AF_cC$ egyenlő szárú ($AF_c = CF_c$), $\\sphericalangle ACF_c = 32^\\circ$, a külső szög pedig $\\sphericalangle CF_cB = 2\\alpha = \\mathbf{64^\\circ}$.`,
      },
      {
        question: `Egy $ABC$ háromszögben $AC = 13\\text{ cm}$ és $BC = 9\\text{ cm}$. Mennyivel nagyobb az $ACF_c$ háromszög kerülete a $BCF_c$ háromszög kerületénél?`,
        levels: NYOLCADIK,
        options: ['$2\\text{ cm}$-rel', '$4\\text{ cm}$-rel', 'Nem dönthető el a súlyvonal hossza nélkül'],
        correct: 1,
        feedback: `A közös $CF_c$ súlyvonal és az egyenlő $AF_c = F_cB$ szakaszok kiesnek a különbségből, így $K_{ACF_c} - K_{BCF_c} = 13 - 9 = \\mathbf{4\\text{ cm}}$.`,
      },
    ],
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a 2 : 1 harmadolással, területarányokkal, derékszögű háromszög súlyvonalával és kerületkülönbséggel kapcsolatos mintapéldákat!`,
  },
];
