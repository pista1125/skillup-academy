import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  AngleBetweenLinesFigure,
  DirectionNormalVectorFigure,
  LineIntersectionFigure,
  LocusAngleBisectorFigure,
  ParallelPerpendicularFigure,
  PointReflectionLineFigure,
  SlopeAngleFigure,
  TriangleLinesFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 13.3 Az egyenes egyenlete – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const egyenesEgyenleteTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `**Az egyenes egyenlete** a koordinátageometria leggyakrabban vizsgált témája a középszintű érettségin. Az I. részben rendszeresen kérdeznek **normálvektor, irányvektor vagy meredekség leolvasását** egyenes egyenletéből, **adott ponton átmenő párhuzamos vagy merőleges egyenes** felírását, valamint **két egyenes metszéspontjának** kiszámítását. A II. részben a háromszög **oldalegyenesei, magasságvonala, oldalfelező merőlegese és súlyvonala** szinte évente visszatérő feladat.`,
    typicalTasks: [
      'Írd fel annak az egyenesnek az egyenletét, amely átmegy a $P(2; -3)$ ponton, és normálvektora $\\mathbf{n}(4; -1)$!',
      'Írd fel az $A(-1; 4)$ és $B(3; -2)$ pontokon átmenő egyenes egyenletét, majd add meg a meredekségét és a tengelymetszeteit!',
      'Add meg a $3x - 2y = 6$ egyenessel párhuzamos, illetve rá merőleges, a $P(4; 1)$ ponton átmenő egyenesek egyenletét!',
      'Határozd meg az $ABC$ háromszög $C$ csúcsához tartozó magasságvonalának és az $AB$ oldal oldalfelező merőlegesének egyenletét, valamint a metszéspontjukat!',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a középszintű egyenesegyenlet-rutinra épülnek a **két egyenes hajlásszögét** (normálvektorokkal vagy irányszögekkel), a **szögfelező egyeneseket és ponthalmazok egyenletét** (egyenlő távolságra lévő pontok), a **paraméteres egyenesegyenletet**, valamint a **pont egyenesre vonatkozó tükörképét** kérdező összetett feladatok. Gyakran kapcsolódik össze kör egyenletével, háromszög nevezetes pontjaival (magasságpont, körülírt kör középpontja) és paraméteres diszkusszióval.`,
    typicalTasks: [
      'Számítsd ki a $2x - y = 5$ és az $x + 3y = 4$ egyenesek hajlásszögét tizedfokra kerekítve!',
      'Írd fel annak a két egyenesnek az egyenletét, amely átmegy a $P(1; 2)$ ponton, és $45^\\circ$-os szöget zár be a $3x - y = 1$ egyenessel!',
      'Add meg az $A(-2; 1)$ és $B(4; 5)$ pontoktól egyenlő távolságra lévő pontok halmazának egyenletét!',
      'Határozd meg a $P(5; 1)$ pont tükörképét az $e: x + 2y = 2$ egyenesre!',
    ],
  },
  {
    type: 'text',
    body: `A koordináta-rendszerben minden egyenes egy **kétismeretlenes elsőfokú egyenlettel** írható le: egy $P(x; y)$ pont pontosan akkor illeszkedik az egyenesre, ha a koordinátái kielégítik az egyenes egyenletét. Attól függően, hogy milyen adatokat ismerünk (egy pont és normálvektor, egy pont és irányvektor, két pont, vagy meredekség és tengelymetszet), több egyenértékű alakot is használunk — ezek között érdemes gyorsan, rutinszerűen átváltani.`,
  },

  // ── 1. Irányvektor, normálvektor és meredekség ────────────────
  { type: 'section', title: 'Irányvektor, normálvektor és meredekség' },
  {
    type: 'definition',
    term: 'Irányvektor és normálvektor',
    body: `Egy síkbeli $e$ egyenes irányát két alapvető, nem nullvektorral szoktuk megadni:
- **Irányvektor ($\\mathbf{v}(v_1; v_2) \\neq \\mathbf{0}$):** bármely, az $e$ egyenessel **párhuzamos** (az egyenesen fekvő) vektor.
- **Normálvektor ($\\mathbf{n}(A; B) \\neq \\mathbf{0}$):** bármely, az $e$ egyenesre **merőleges** vektor.

Mivel $\\mathbf{v}$ párhuzamos $e$-vel, $\\mathbf{n}$ pedig merőleges $e$-re, a két vektor **merőleges egymásra**, tehát skaláris szorzatuk nulla:
$$
\\mathbf{n} \\cdot \\mathbf{v} = A v_1 + B v_2 = 0.
$$`,
  },
  {
    type: 'rule',
    title: 'Átváltás irányvektor és normálvektor között',
    body: `Egy egyenesnek **végtelen sok** irányvektora és normálvektora van (bármely nem nulla skalárszorosuk is jó). A legegyszerűbb merőleges pár megadása: **cseréld fel a két koordinátát, és az egyik előjelét változtasd meg!**

| Ha ismert | Akkor a másik vektor | Ellenőrzés ($\\mathbf{n} \\cdot \\mathbf{v}$) |
| --- | --- | --- |
| Irányvektor: $\\mathbf{v}(v_1; v_2)$ | Normálvektor: $\\mathbf{n}(-v_2; v_1)$ vagy $\\mathbf{n}(v_2; -v_1)$ | $(-v_2)v_1 + v_1 v_2 = 0$ |
| Normálvektor: $\\mathbf{n}(A; B)$ | Irányvektor: $\\mathbf{v}(-B; A)$ vagy $\\mathbf{v}(B; -A)$ | $A(-B) + B A = 0$ |

*Példa:* ha $\\mathbf{v}(3; -2)$, akkor egy normálvektor $\\mathbf{n}(2; 3)$, hiszen $3 \\cdot 2 + (-2) \\cdot 3 = 0$.`,
  },
  {
    type: 'definition',
    term: 'Meredekség (iránytényező) és irányszög',
    body: `Egy nem függőleges ($v_1 \\neq 0$) egyenes **irányszöge** ($\\alpha$) az a $0^\\circ \\le \\alpha < 180^\\circ$ szög, amelyet az egyenes az $x$-tengely **pozitív** irányával bezár (az $x$-tengelytől pozitív forgásirányban, az óramutató járásával ellentétesen mérve).

Az egyenes **meredeksége** (más néven **iránytényezője**, jele $m$) az irányszög tangense, amely az irányvektorból és két pont koordinátáiból is közvetlenül kiszámítható:
$$
m = \\operatorname{tg}\\alpha = \\frac{v_2}{v_1} = \\frac{y_2 - y_1}{x_2 - x_1} = -\\frac{A}{B} \\qquad (v_1 \\neq 0,\\ B \\neq 0).
$$`,
  },
  {
    type: 'figure',
    figure: <DirectionNormalVectorFigure />,
    caption: 'Az e egyenes irányvektora (v) párhuzamos az egyenessel, normálvektora (n) merőleges rá. Egy P(x; y) pont pontosan akkor van rajta e-n, ha a P₀P vektor merőleges n-re.',
  },
  {
    type: 'tip',
    title: 'Meredekség előjele egy pillantásra',
    body: `- Ha $m > 0$ ($0^\\circ < \\alpha < 90^\\circ$), az egyenes balról jobbra **emelkedik**.
- Ha $m < 0$ ($90^\\circ < \\alpha < 180^\\circ$), az egyenes balról jobbra **süllyed**.
- Ha $m = 0$ ($\\alpha = 0^\\circ$), az egyenes **vízszintes** (párhuzamos az $x$-tengellyel).
- Ha az egyenes **függőleges** ($\\alpha = 90^\\circ$, $v_1 = 0$), **nincs meredeksége** ($\\operatorname{tg} 90^\\circ$ nem értelmezett)!`,
  },

  // ── 2. Az egyenes normálvektoros egyenlete ────────────────────
  { type: 'section', title: 'Az egyenes normálvektoros egyenlete' },
  {
    type: 'rule',
    title: 'Normálvektoros (általános) egyenesegyenlet',
    body: `Ha az $e$ egyenes átmegy a $P_0(x_0; y_0)$ ponton, és normálvektora $\\mathbf{n}(A; B) \\neq \\mathbf{0}$, akkor a $P(x; y)$ pont pontosan akkor van rajta az egyenesen, ha $\\overrightarrow{P_0P} \\perp \\mathbf{n}$, vagyis $\\mathbf{n} \\cdot \\overrightarrow{P_0P} = 0$:
$$
A(x - x_0) + B(y - y_0) = 0 \\quad \\Longleftrightarrow \\quad Ax + By = Ax_0 + By_0.
$$
A jobb oldalt egyetlen $C = Ax_0 + By_0$ konstanssal jelölve kapjuk az **általános egyenletet**:
$$
Ax + By = C \\qquad (\\text{vagy } Ax + By + D = 0),
$$
ahol az $x$ és $y$ együtthatói közvetlenül a normálvektor koordinátái: $\\mathbf{n}(A; B)$!`,
  },
  {
    type: 'rule',
    title: 'Pont illeszkedésének ellenőrzése és tengelymetszetek általános alakból',
    body: `Az $Ax + By = C$ egyenletből sok hasznos információ közvetlenül, átszámítás nélkül kiolvasható:
- **Pont illeszkedése:** egy $Q(x_1; y_1)$ pont pontosan akkor van rajta az egyenesen, ha $A x_1 + B y_1 = C$.
- **$x$-tengelymetszet ($y = 0$):** ha $A \\neq 0$, akkor $x = \\frac{C}{A}$, vagyis a $\\left(\\frac{C}{A};\\ 0\\right)$ pont.
- **$y$-tengelymetszet ($x = 0$):** ha $B \\neq 0$, akkor $y = \\frac{C}{B}$, vagyis a $\\left(0;\\ \\frac{C}{B}\\right)$ pont.
- **Tengelymetszetes alak:** ha az egyenes az $x$-tengelyt $(a; 0)$-ban, az $y$-tengelyt $(0; b)$-ben metszi ($a, b \\neq 0$), akkor egyenlete:
$$
\\frac{x}{a} + \\frac{y}{b} = 1.
$$`,
  },
  {
    type: 'tip',
    title: 'Villámgyors egyenletírás normálvektorból',
    body: `Ne bajlódj a zárójelfelbontással: írd le azonnal, hogy $Ax + By = \\dots$, majd **helyettesítsd be** a $P_0(x_0; y_0)$ pont koordinátáit a bal oldalba!
*Példa:* $P_0(2; -3)$ és $\\mathbf{n}(4; -1)$ esetén azonnal $4x - y = 4 \\cdot 2 - (-3) = 11$, tehát $4x - y = 11$.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Mi a $5x - 3y = 12$ egyenes egyik normálvektora és egyik irányvektora?`,
        options: [
          '$\\mathbf{n}(5; -3)$ és $\\mathbf{v}(3; 5)$',
          '$\\mathbf{n}(3; 5)$ és $\\mathbf{v}(5; -3)$',
          '$\\mathbf{n}(5; 3)$ és $\\mathbf{v}(-3; 5)$',
          '$\\mathbf{n}(5; -3)$ és $\\mathbf{v}(-3; 5)$',
        ],
        correct: 0,
        feedback: `Az $Ax + By = C$ egyenletből $\\mathbf{n}(A; B) = (5; -3)$. Az irányvektor erre merőleges: $\\mathbf{v}(-B; A) = (3; 5)$, ellenőrzés: $5 \\cdot 3 + (-3) \\cdot 5 = 0$.`,
      },
      {
        question: `Melyik egyenes megy át a $P(-1; 4)$ ponton, és merőleges az $\\mathbf{n}(2; 3)$ vektorra?`,
        options: ['$2x + 3y = 14$', '$2x + 3y = 10$', '$3x - 2y = -11$', '$2x - 3y = -14$'],
        correct: 1,
        feedback: `$2x + 3y = 2 \\cdot (-1) + 3 \\cdot 4 = -2 + 12 = 10$.`,
      },
      {
        question: `Mekkora a $\\mathbf{v}(4; -6)$ irányvektorú egyenes meredeksége?`,
        options: ['$-\\frac{2}{3}$', '$\\frac{3}{2}$', '$-\\frac{3}{2}$', '$\\frac{2}{3}$'],
        correct: 2,
        feedback: `$m = \\frac{v_2}{v_1} = \\frac{-6}{4} = -\\frac{3}{2}$. Mindig a második koordinátát osztjuk az elsővel!`,
      },
    ],
  },

  // ── 3. Irányvektoros és két ponton átmenő egyenes egyenlete ───
  { type: 'section', title: 'Irányvektoros és két ponton átmenő egyenes egyenlete' },
  {
    type: 'rule',
    title: 'Egyenes egyenlete adott pontból és irányvektorból',
    body: `Ha az $e$ egyenes átmegy a $P_0(x_0; y_0)$ ponton, és irányvektora $\\mathbf{v}(v_1; v_2)$, két kényelmes út van:
1. **Áttérés normálvektorra (a legbiztonságosabb!):** az irányvektorból képezzük a $\\mathbf{n}(v_2; -v_1)$ normálvektort, és felírjuk a $v_2 x - v_1 y = v_2 x_0 - v_1 y_0$ egyenletet. *(Ez akkor is működik, ha $v_1 = 0$ vagy $v_2 = 0$!)*
2. **Aránypáros (kanonikus) alak** (ha $v_1 \\neq 0$ és $v_2 \\neq 0$):
$$
\\frac{x - x_0}{v_1} = \\frac{y - y_0}{v_2}.
$$`,
  },
  {
    type: 'rule',
    title: 'Két ponton átmenő egyenes egyenlete',
    body: `Ha az egyenes átmegy az $A(x_1; y_1)$ és $B(x_2; y_2)$ különböző pontokon, akkor az egyenes egyik **irányvektora** maga az $\\overrightarrow{AB}$ vektor:
$$
\\mathbf{v} = \\overrightarrow{AB} = (x_2 - x_1;\\ y_2 - y_1).
$$
Innen:
- Normálvektorral: $\\mathbf{n}(y_2 - y_1;\\ -(x_2 - x_1))$, majd $A$ (vagy $B$) behelyettesítése.
- Ha $x_1 \\neq x_2$, a meredekség $m = \\frac{y_2 - y_1}{x_2 - x_1}$, és az egyenlet:
$$
y - y_1 = \\frac{y_2 - y_1}{x_2 - x_1}(x - x_1).
$$
- Ha $x_1 = x_2$, az egyenes függőleges, egyenlete egyszerűen $x = x_1$.`,
  },
  {
    type: 'tip',
    title: 'Mindig ellenőrizd mindkét ponttal!',
    body: `Ha két pontból írtad fel az egyenes egyenletét, a legvégén **helyettesítsd vissza mindkét pontot** ($A$-t és $B$-t is) a kapott egyenletbe! Ez 5 másodpercbe telik, és 100%-osan kiszűri az előjel- és számlálási hibákat.`,
  },

  // ── 4. Az egyenes iránytényezős alakja és speciális egyenesek ─
  { type: 'section', title: 'Az egyenes iránytényezős alakja és speciális egyenesek' },
  {
    type: 'rule',
    title: 'Iránytényezős (meredekséges) alak és pont–meredekség képlet',
    body: `Minden **nem függőleges** egyenes egyértelműen felírható az **iránytényezős** (meredekséges) alakban:
$$
y = mx + b,
$$
ahol $m = \\operatorname{tg}\\alpha$ az egyenes **meredeksége**, $b$ pedig az **$y$-tengelymetszete** (az egyenes a $(0; b)$ pontban metszi az $y$-tengelyt).

Ha ismerjük az $m$ meredekséget és az egyenes egy $P_0(x_0; y_0)$ pontját, akkor az egyenlet:
$$
y - y_0 = m(x - x_0).
$$
**Tengelymetszetek:**
- **$y$-tengelymetszet ($x = 0$):** $(0; b)$.
- **$x$-tengelymetszet ($y = 0$, ha $m \\neq 0$):** $\\left(-\\frac{b}{m};\\ 0\\right)$.`,
  },
  {
    type: 'figure',
    figure: <SlopeAngleFigure />,
    caption: 'Az y = mx + b alakban b az y-tengelymetszet, m = Δy/Δx = tg α pedig a meredekség, ahol α az x-tengely pozitív irányával bezárt irányszög.',
  },
  {
    type: 'rule',
    title: 'Speciális egyenesek: vízszintes, függőleges és origón átmenő',
    body: `| Egyenes típusa | Egyenlet | Normálvektor | Irányvektor | Meredekség |
| --- | --- | --- | --- | --- |
| **Vízszintes** ($x$-tengellyel párhuzamos) | $y = c$ | $\\mathbf{n}(0; 1)$ | $\\mathbf{v}(1; 0)$ | $m = 0$ ($\\alpha = 0^\\circ$) |
| **Függőleges** ($y$-tengellyel párhuzamos) | $x = c$ | $\\mathbf{n}(1; 0)$ | $\\mathbf{v}(0; 1)$ | **nincs!** ($\\alpha = 90^\\circ$) |
| **Origón átmenő** (nem függőleges) | $y = mx$ | $\\mathbf{n}(m; -1)$ | $\\mathbf{v}(1; m)$ | $m$ |
| **$x$-tengely / $y$-tengely** | $y = 0$ / $x = 0$ | $(0; 1)$ / $(1; 0)$ | $(1; 0)$ / $(0; 1)$ | $0$ / nincs |`,
  },
  {
    type: 'tip',
    title: 'Függőleges egyenesnél ne keress y = mx + b alakot!',
    body: `Ha két pont $x$-koordinátája megegyezik — például $A(3; -2)$ és $B(3; 5)$ —, akkor az egyenes **függőleges**, egyenlete azonnal $x = 3$. Ilyenkor nem szabad a $\\frac{y_2 - y_1}{x_2 - x_1}$ képlettel nullával osztani!`,
  },

  // ── 5. Párhuzamos és merőleges egyenesek ──────────────────────
  { type: 'section', title: 'Párhuzamos és merőleges egyenesek' },
  {
    type: 'rule',
    title: 'Párhuzamosság és merőlegesség feltételei',
    body: `Legyen $e_1: A_1 x + B_1 y = C_1$ (normálvektora $\\mathbf{n}_1(A_1; B_1)$, meredeksége $m_1$) és $e_2: A_2 x + B_2 y = C_2$ (normálvektora $\\mathbf{n}_2(A_2; B_2)$, meredeksége $m_2$).

1. **Párhuzamos egyenesek ($e_1 \\parallel e_2$):**
   - **Normálvektorokkal:** $\\mathbf{n}_1 \\parallel \\mathbf{n}_2$, vagyis létezik $k \\neq 0$, hogy $A_2 = k A_1$ és $B_2 = k B_1$ (azaz $A_1 B_2 - A_2 B_1 = 0$).
   - **Meredekségekkel** (nem függőlegeseknél): $m_1 = m_2$.
   - *Gyors recept:* az $Ax + By = C$ egyenessel párhuzamos, $P_0(x_0; y_0)$-n átmenő egyenes **ugyanazzal a bal oldallal** indul:
     $$Ax + By = Ax_0 + By_0.$$

2. **Merőleges egyenesek ($e_1 \\perp e_2$):**
   - **Normálvektorokkal:** $\\mathbf{n}_1 \\perp \\mathbf{n}_2$, vagyis a skaláris szorzatuk nulla:
     $$A_1 A_2 + B_1 B_2 = 0.$$
   - **Meredekségekkel** (ha egyik sem függőleges vagy vízszintes): a két meredekség **egymás negatív reciproka**:
     $$m_1 \\cdot m_2 = -1 \\quad \\Longleftrightarrow \\quad m_2 = -\\frac{1}{m_1}.$$
   - *Gyors recept:* az $Ax + By = C$ egyenesre merőleges, $P_0(x_0; y_0)$-n átmenő egyenes normálvektora $\\mathbf{n}_\\perp(B; -A)$, egyenlete:
     $$Bx - Ay = B x_0 - A y_0.$$`,
  },
  {
    type: 'figure',
    figure: <ParallelPerpendicularFigure />,
    caption: 'Párhuzamos egyenesek meredeksége megegyezik (m₁ = m₂), merőleges egyenesek meredekségének szorzata −1 (m₁ · m₃ = −1).',
  },
  {
    type: 'tip',
    title: 'Normálvektorral a vízszintes–függőleges eset is automatikus',
    body: `Az $m_1 \\cdot m_2 = -1$ képlet nem alkalmazható, ha az egyik egyenes vízszintes ($m_1 = 0$) és a másik függőleges ($m_2$ nem létezik). A normálvektoros $A_1 A_2 + B_1 B_2 = 0$ feltétel és a $Bx - Ay = B x_0 - A y_0$ recept viszont **minden esetben kivétel nélkül** működik!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Melyik egyenes **párhuzamos** a $2x - 5y = 7$ egyenessel, és megy át a $P(1; -1)$ ponton?`,
        options: ['$2x - 5y = 7$', '$2x - 5y = -3$', '$5x + 2y = 3$', '$2x + 5y = -3$'],
        correct: 0,
        feedback: `A bal oldal változatlan ($2x - 5y$), behelyettesítve $P(1; -1)$-et: $2 \\cdot 1 - 5 \\cdot (-1) = 2 + 5 = 7$. (Az egyenes tehát egybeesik az eredetivel, hiszen $P$ rajta van!)`,
      },
      {
        question: `Mekkora a $y = \\frac{3}{4}x - 2$ egyenesre **merőleges** egyenes meredeksége?`,
        options: ['$\\frac{4}{3}$', '$-\\frac{3}{4}$', '$-\\frac{4}{3}$', '$\\frac{3}{4}$'],
        correct: 2,
        feedback: `A merőleges meredeksége a negatív reciprok: $m_2 = -\\frac{1}{3/4} = -\\frac{4}{3}$. Ellenőrzés: $\\frac{3}{4} \\cdot \\left(-\\frac{4}{3}\\right) = -1$.`,
      },
      {
        question: `Melyik $k$ érték esetén merőleges egymásra a $kx + 6y = 5$ és a $3x - 2y = 1$ egyenes?`,
        options: ['$k = -4$', '$k = 4$', '$k = -9$', '$k = 9$'],
        correct: 1,
        feedback: `A normálvektorok $\\mathbf{n}_1(k; 6)$ és $\\mathbf{n}_2(3; -2)$. Merőlegesség: $3k + 6 \\cdot (-2) = 0 \\implies 3k = 12 \\implies k = 4$.`,
      },
    ],
  },

  // ── 6. Két egyenes kölcsönös helyzete és metszéspontja ────────
  { type: 'section', title: 'Két egyenes kölcsönös helyzete és metszéspontja' },
  {
    type: 'rule',
    title: 'Két egyenes kölcsönös helyzete a síkban',
    body: `Két egyenes közös pontjait a két egyenletből álló **lineáris egyenletrendszer** megoldása adja meg. Három eset lehetséges:

| Kölcsönös helyzet | Normálvektorok / meredekségek | Egyenletrendszer megoldása |
| --- | --- | --- |
| **Metsző egyenesek** | $\\mathbf{n}_1 \\nparallel \\mathbf{n}_2$ ($m_1 \\neq m_2$) | **Pontosan 1 megoldás**: az $M(x_M; y_M)$ metszéspont |
| **Különböző párhuzamosak** | $\\mathbf{n}_1 \\parallel \\mathbf{n}_2$ ($m_1 = m_2$, de $b_1 \\neq b_2$) | **Nincs megoldás** (ellentmondás, pl. $0 = 5$) |
| **Egybeeső egyenesek** | $\\mathbf{n}_1 \\parallel \\mathbf{n}_2$ és a konstans is azonos arányú ($m_1 = m_2$, $b_1 = b_2$) | **Végtelen sok megoldás** (azonosság, $0 = 0$) |`,
  },
  {
    type: 'figure',
    figure: <LineIntersectionFigure />,
    caption: 'Két metsző egyenes közös pontja az egyenletrendszerük egyetlen megoldása: itt x + y = 5 és 2x − y = 1 metszéspontja az M(2; 3) pont.',
  },
  {
    type: 'tip',
    title: 'Válassz okos megoldási módszert az egyenletrendszerhez',
    body: `- Ha mindkét egyenes **$y = mx + b$** alakú: **egyenlővé tétel** ($m_1 x + b_1 = m_2 x + b_2$).
- Ha mindkét egyenes **$Ax + By = C$** alakú: **egyenlő együtthatók módszere** (összeadás/kivonás).
- Ha az egyik egyenesben $x$ vagy $y$ együtthatója $1$ vagy $-1$: **behelyettesítő módszer**.`,
  },

  // ── 7. Háromszög nevezetes egyenesei koordinátákkal ───────────
  { type: 'section', title: 'Háromszög nevezetes egyenesei koordinátákkal' },
  {
    type: 'rule',
    title: 'Oldalegyenes, magasságvonal, oldalfelező merőleges, súlyvonal',
    body: `Adott az $ABC$ háromszög a csúcsok koordinátáival. A négy leggyakoribb nevezetes egyenes receptje (az $AB$ oldalhoz és $C$ csúcshoz):

| Nevezetes egyenes | Melyik ponton megy át? | Irány- vagy normálvektor |
| --- | --- | --- |
| **$AB$ oldalegyenes** | $A$ (és $B$) | Irányvektor: $\\mathbf{v} = \\overrightarrow{AB}$ |
| **$C$-ből induló magasságvonal ($m_c$)** | $C$ csúcs | **Normálvektor:** $\\mathbf{n} = \\overrightarrow{AB}$ (mert $m_c \\perp AB$!) |
| **$AB$ oldalfelező merőlegese ($f_{AB}$)** | $F_{AB} = \\frac{A + B}{2}$ felezőpont | **Normálvektor:** $\\mathbf{n} = \\overrightarrow{AB}$ (mert $f_{AB} \\perp AB$!) |
| **$C$-ből induló súlyvonal ($s_c$)** | $C$ és $F_{AB}$ | Irányvektor: $\\mathbf{v} = \\overrightarrow{CF_{AB}}$ |

**Nevezetes pontok metszéspontként:**
- **Magasságpont ($M$):** bármely két magasságvonal metszéspontja.
- **Körülírt kör középpontja ($O$):** bármely két oldalfelező merőleges metszéspontja (sugara $R = OA = OB = OC$).
- **Súlypont ($S$):** közvetlenül $S\\left(\\frac{x_A + x_B + x_C}{3};\\ \\frac{y_A + y_B + y_C}{3}\\right)$ — ehhez egyenletrendszer sem kell!`,
  },
  {
    type: 'figure',
    figure: <TriangleLinesFigure />,
    caption: 'A C-ből induló magasságvonal és az AB oldalfelező merőlegese párhuzamos egymással, mert mindkettő normálvektora az AB vektor.',
  },
  {
    type: 'tip',
    title: 'A magasságvonalnál és az oldalfelező merőlegesnél NE számolj oldalegyenest!',
    body: `Sok időt spórolsz, ha észreveszed: a $C$-ből induló magasságvonalhoz és az $AB$ oldalfelező merőlegeséhez **egyáltalán nincs szükség** az $AB$ egyenes egyenletére! Maga az $\\overrightarrow{AB} = B - A$ vektor azonnal a keresett egyenes **normálvektora**, csak be kell helyettesíteni $C$-t (magasságvonalnál) vagy $F_{AB}$-t (oldalfelező merőlegesnél).`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Mi az $x + 2y = 7$ és a $3x - 2y = 5$ egyenesek metszéspontja?`,
        options: ['$M(3; 2)$', '$M(2; 3)$', '$M(3; -2)$', '$M(4; 1{,}5)$'],
        correct: 0,
        feedback: `A két egyenletet összeadva: $4x = 12 \\implies x = 3$. Visszahelyettesítve az elsőbe: $3 + 2y = 7 \\implies y = 2$, tehát $M(3; 2)$.`,
      },
      {
        question: `Adott az $A(1; 2)$, $B(5; 4)$, $C(2; 7)$ háromszög. Mi a $C$ csúcsból induló magasságvonal egyenlete?`,
        options: ['$2x + y = 11$', '$x - 2y = -12$', '$2x - y = -3$', '$x + 2y = 16$'],
        correct: 0,
        feedback: `$\\overrightarrow{AB} = (4; 2) \\parallel (2; 1)$, ez a magasságvonal normálvektora. $C(2; 7)$-et behelyettesítve: $2x + y = 2 \\cdot 2 + 7 = 11$.`,
      },
      {
        question: `Mi a kölcsönös helyzete a $2x - 3y = 4$ és a $4x - 6y = 10$ egyeneseknek?`,
        options: ['Egybeesnek', 'Merőlegesek', 'Különböző párhuzamosak', 'Egy pontban metszik egymást'],
        correct: 2,
        feedback: `Az első egyenletet $2$-vel szorozva $4x - 6y = 8$, ami a $4x - 6y = 10$ egyenlettel azonos normálvektorú, de más konstansú — tehát különböző párhuzamosak.`,
      },
    ],
  },

  // ── 8. EMELT: Két egyenes hajlásszöge ─────────────────────────
  { type: 'section', levels: EMELT, title: 'Két egyenes hajlásszöge' },
  {
    type: 'definition',
    levels: EMELT,
    term: 'Két egyenes hajlásszöge',
    body: `Két metsző egyenes négy szöget zár be egymással (két-két csúcsszöget, amelyek egymás kiegészítő szögei: $\\varphi$ és $180^\\circ - \\varphi$). Két egyenes **hajlásszögén** definíció szerint a **kisebbik** (nem tompa) szöget értjük:
$$
0^\\circ \\le \\varphi \\le 90^\\circ.
$$
Párhuzamos (vagy egybeeső) egyenesek hajlásszöge $0^\\circ$, merőleges egyeneseké $90^\\circ$.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Hajlásszög kiszámítása normálvektorokkal, irányvektorokkal és meredekségekkel',
    body: `1. **Normálvektorokkal (vagy irányvektorokkal) — mindig működik!**
   Mivel $\\mathbf{n}_1$ és $\\mathbf{n}_2$ hajlásszöge megegyezik az egyenesek hajlásszögével (vagy annak $180^\\circ$-os kiegészítőjével), a skaláris szorzat **abszolútértéke** garantálja a hegyesszöget ($\\cos\\varphi \\ge 0$):
$$
\\cos\\varphi = \\frac{|\\mathbf{n}_1 \\cdot \\mathbf{n}_2|}{|\\mathbf{n}_1| \\cdot |\\mathbf{n}_2|} = \\frac{|A_1 A_2 + B_1 B_2|}{\\sqrt{A_1^2 + B_1^2} \\cdot \\sqrt{A_2^2 + B_2^2}}.
$$
   *(Ugyanez a képlet működik az irányvektorokkal is: $\\cos\\varphi = \\frac{|\\mathbf{v}_1 \\cdot \\mathbf{v}_2|}{|\\mathbf{v}_1| \\cdot |\\mathbf{v}_2|}$.)*

2. **Irányszögekkel vagy meredekségekkel** (nem függőleges, nem merőleges egyenesekre):
   - Kiszámíthatjuk a két irányszöget ($\\operatorname{tg}\\alpha_1 = m_1$, $\\operatorname{tg}\\alpha_2 = m_2$), majd vesszük $|\\alpha_1 - \\alpha_2|$-t (ha ez $> 90^\\circ$, akkor $180^\\circ - |\\alpha_1 - \\alpha_2|$-t).
   - Közvetlen tangens-képlet ($m_1 m_2 \\neq -1$):
$$
\\operatorname{tg}\\varphi = \\left|\\frac{m_2 - m_1}{1 + m_1 m_2}\\right|.
$$`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <AngleBetweenLinesFigure />,
    caption: 'Két metsző egyenes hajlásszöge mindig a hegyesszög (0° ≤ φ ≤ 90°). A normálvektorok skaláris szorzatának abszolútértéke automatikusan ezt adja meg.',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Ha adott egyeneshez adott φ szögű egyenest keresel, általában KÉT megoldás van!',
    body: `Egy adott $P$ ponton át két olyan egyenes húzható, amely egy adott $e$ egyenessel adott $0^\\circ < \\varphi < 90^\\circ$ szöget zár be (az egyik $+\\varphi$, a másik $-\\varphi$ elforgatással). Az irányszöges módszer ($\\alpha_2 = \\alpha_1 \\pm \\varphi$) vagy a $\\left|\\frac{m - m_1}{1 + m m_1}\\right| = \\operatorname{tg}\\varphi$ abszolútértékes egyenlet mindkét megoldást kiadja — ne felejtsd el, hogy az egyik lehet függőleges ($x = x_P$) is!`,
  },

  // ── 9. EMELT: Szögfelező egyenesek és ponthalmazok egyenlete ──
  { type: 'section', levels: EMELT, title: 'Szögfelező egyenesek és ponthalmazok egyenlete' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Pont távolsága egyenestől (Hesse-képlet)',
    body: `A $P_0(x_0; y_0)$ pont és az $e: Ax + By + C = 0$ (figyelem: **nullára rendezett** alak!) egyenes közötti merőleges távolság:
$$
d(P_0; e) = \\frac{|A x_0 + B y_0 + C|}{\\sqrt{A^2 + B^2}}.
$$
Két párhuzamos egyenes, $Ax + By + C_1 = 0$ és $Ax + By + C_2 = 0$ (azonos $A, B$ együtthatókkal!) távolsága:
$$
d(e_1; e_2) = \\frac{|C_1 - C_2|}{\\sqrt{A^2 + B^2}}.
$$`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Nevezetes ponthalmazok (mértani helyek) egyenlete',
    body: `A sík egy ponthalmazának egyenletét úgy írjuk fel, hogy egy tetszőleges $P(x; y)$ pontra felírjuk a geometriai feltételt, majd algebrailag rendezzük:

1. **Két $A, B$ ponttól egyenlő távolságra lévő pontok ($PA = PB$):**
   - Algebrai út: $(x - x_A)^2 + (y - y_A)^2 = (x - x_B)^2 + (y - y_B)^2$ (az $x^2$ és $y^2$ tagok kiesnek, elsőfokú egyenlet marad!).
   - Geometriai út: ez éppen az **$AB$ szakasz felezőmerőlegese**!

2. **Két metsző $e_1, e_2$ egyenestől egyenlő távolságra lévő pontok ($d(P; e_1) = d(P; e_2)$):**
   - Ez a két egyenes **szögfelező egyenespárja** ($s_1$ és $s_2$, amelyek mindig **merőlegesek** egymásra: $s_1 \\perp s_2$):
$$
\\frac{|A_1 x + B_1 y + C_1|}{\\sqrt{A_1^2 + B_1^2}} = \\frac{|A_2 x + B_2 y + C_2|}{\\sqrt{A_2^2 + B_2^2}}
\\quad \\Longleftrightarrow \\quad
\\frac{A_1 x + B_1 y + C_1}{\\sqrt{A_1^2 + B_1^2}} = \\pm \\frac{A_2 x + B_2 y + C_2}{\\sqrt{A_2^2 + B_2^2}}.
$$
   - A $+$ és a $-$ előjel adja a két merőleges szögfelező egyenest!`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <LocusAngleBisectorFigure />,
    caption: 'Balra: két ponttól egyenlő távolságra lévő pontok halmaza az oldalfelező merőleges. Jobbra: két metsző egyenestől egyenlő távolságra lévő pontok két egymásra merőleges szögfelező egyenest alkotnak.',
  },

  // ── 10. EMELT: Paraméteres egyenesegyenlet és pont tükörképe ──
  { type: 'section', levels: EMELT, title: 'Paraméteres egyenesegyenlet és pont tükörképe egyenesre' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Paraméteres egyenesegyenlet',
    body: `Ha az $e$ egyenes átmegy a $P_0(x_0; y_0)$ ponton, és irányvektora $\\mathbf{v}(v_1; v_2)$, akkor az egyenes tetszőleges $P(x; y)$ pontjának helyvektora $\\mathbf{p} = \\mathbf{p}_0 + t\\mathbf{v}$ ($t \\in \\mathbb{R}$), koordinátákkal:
$$
\\begin{cases} x = x_0 + t \\cdot v_1 \\\\ y = y_0 + t \\cdot v_2 \\end{cases} \\qquad (t \\in \\mathbb{R}).
$$
**Mire kiváló a paraméteres alak?**
- Egyenes és kör metszéspontjánál vagy talppontkeresésnél $x$-et és $y$-t egyetlen $t$ paraméterrel helyettesíthetjük be!
- Ha $P_0 = A$ és $\\mathbf{v} = \\overrightarrow{AB}$, akkor $0 \\le t \\le 1$ pontosan az $AB$ **szakaszt**, $t \\ge 0$ pedig az $A$-ból $B$ felé induló **félegyenest** adja meg.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Pont tükörképe egyenesre (3 lépéses algoritmus)',
    body: `Adott egy $P(x_P; y_P)$ pont és egy $e: Ax + By = C$ egyenes. A $P'$ tükörkép meghatározása:
1. **Merőleges egyenes ($m \\perp e$) $P$-n át:** az $m$ egyenes irányvektora $e$ normálvektora ($\\mathbf{n}(A; B)$), egyenlete $Bx - Ay = B x_P - A y_P$ (vagy paraméteresen $x = x_P + At$, $y = y_P + Bt$).
2. **Talppont ($T = e \\cap m$):** megoldjuk az $e$ és $m$ egyenletrendszerét (paraméteresen egyetlen lineáris egyenlet $t$-re!).
3. **Tükörkép ($P'$):** mivel $T$ a $PP'$ szakasz felezőpontja, vagyis $T = \\frac{P + P'}{2}$:
$$
P' = 2T - P = (2 x_T - x_P;\\ 2 y_T - y_P).
$$`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <PointReflectionLineFigure />,
    caption: `A P pont e egyenesre vett P' tükörképe a P-ből bocsátott merőleges T talppontjából a P' = 2T − P összefüggéssel adódik.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Villámellenőrzés tükrözés után',
    body: `A kapott $P'$ pont helyességét két gyors próbával ellenőrizheted:
1. A $P$ és $P'$ felezőpontja ($\\frac{P + P'}{2}$) **illeszkedik** az $e$ egyenesre.
2. A $\\overrightarrow{PP'}$ vektor **párhuzamos** az $e$ egyenes $\\mathbf{n}$ normálvektorával.`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Mekkora az $x - y = 2$ és a $3x + y = 5$ egyenesek hajlásszögének koszinusza?`,
        options: ['$\\frac{1}{\\sqrt{5}}$', '$\\frac{2}{\\sqrt{5}}$', '$\\frac{1}{\\sqrt{10}}$', '$\\frac{3}{\\sqrt{10}}$'],
        correct: 0,
        feedback: `$\\mathbf{n}_1(1; -1)$ ($|\\mathbf{n}_1| = \\sqrt{2}$), $\\mathbf{n}_2(3; 1)$ ($|\\mathbf{n}_2| = \\sqrt{10}$). $\\cos\\varphi = \\frac{|1 \\cdot 3 + (-1) \\cdot 1|}{\\sqrt{2} \\cdot \\sqrt{10}} = \\frac{2}{\\sqrt{20}} = \\frac{2}{2\\sqrt{5}} = \\frac{1}{\\sqrt{5}}$.`,
      },
      {
        question: `Milyen távolságra van a $P(2; -1)$ pont a $3x - 4y + 5 = 0$ egyenestől?`,
        options: ['$1$', '$2$', '$3$', '$5$'],
        correct: 2,
        feedback: `A Hesse-képlettel: $d = \\frac{|3 \\cdot 2 - 4 \\cdot (-1) + 5|}{\\sqrt{3^2 + (-4)^2}} = \\frac{|6 + 4 + 5|}{5} = \\frac{15}{5} = 3$.`,
      },
      {
        question: `Mi a $P(1; 4)$ pont tükörképe az $y = x$ egyenesre?`,
        options: ['$(-1; -4)$', '$(4; 1)$', '$(-4; -1)$', '$(1; -4)$'],
        correct: 1,
        feedback: `Az $y = x$ egyenesre tükrözés felcseréli az $x$ és $y$ koordinátákat: $P'(4; 1)$. (Felezőpont $(2{,}5; 2{,}5) \\in y = x$, $\\overrightarrow{PP'} = (3; -3) \\perp (1; 1)$.)`,
      },
      {
        question: `Melyik pont illeszkedik az $x = 2 - t$, $y = 1 + 3t$ ($t \\in \\mathbb{R}$) paraméteres egyenesre?`,
        options: ['$(0; 5)$', '$(1; 3)$', '$(3; -2)$', '$(4; 7)$'],
        correct: 2,
        feedback: `$t = -1$ esetén $x = 2 - (-1) = 3$ és $y = 1 + 3 \\cdot (-1) = -2$, tehát $(3; -2)$ rajta van az egyenesen.`,
      },
    ],
  },

  // ── Összefoglalás ────────────────────────────────────────────
  {
    type: 'summary',
    levels: KOZEP,
    items: [
      '**Vektorok és meredekség:** $\\mathbf{n}(A; B) \\perp \\mathbf{v}(-B; A)$; meredekség $m = \\operatorname{tg}\\alpha = \\frac{v_2}{v_1} = \\frac{y_2 - y_1}{x_2 - x_1} = -\\frac{A}{B}$ (függőleges $x = c$ egyenesnek nincs meredeksége!).',
      '**Egyenesegyenlet alakjai:** normálvektoros $Ax + By = Ax_0 + By_0$; két ponton át $\\mathbf{v} = \\overrightarrow{AB}$; iránytényezős $y = mx + b$ (vagy $y - y_0 = m(x - x_0)$).',
      '**Párhuzamosság és merőlegesség:** $e_1 \\parallel e_2 \\iff \\mathbf{n}_1 \\parallel \\mathbf{n}_2$ ($m_1 = m_2$); $e_1 \\perp e_2 \\iff A_1 A_2 + B_1 B_2 = 0$ ($m_1 \\cdot m_2 = -1$).',
      '**Metszéspont és háromszög:** metszéspont = lineáris egyenletrendszer; magasságvonal ($m_c$) és oldalfelező merőleges ($f_{AB}$) normálvektora egyaránt $\\overrightarrow{AB}$.',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Középszint alapjai:** normálvektoros, irányvektoros, kétpontos és iránytényezős alakok, párhuzamosság/merőlegesség, metszéspont, háromszög nevezetes egyenesei és pontjai ($M, O, S$).',
      '**Két egyenes hajlásszöge ($0^\\circ \\le \\varphi \\le 90^\\circ$):** $\\cos\\varphi = \\frac{|\\mathbf{n}_1 \\cdot \\mathbf{n}_2|}{|\\mathbf{n}_1|\\cdot|\\mathbf{n}_2|}$, illetve $\\operatorname{tg}\\varphi = \\left|\\frac{m_2 - m_1}{1 + m_1 m_2}\\right|$.',
      '**Távolság és ponthalmazok:** pont–egyenes távolság $d = \\frac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}$; $PA = PB$ felezőmerőleges; $d(P; e_1) = d(P; e_2)$ két merőleges szögfelező egyenes.',
      `**Paraméteres alak és tükrözés:** $x = x_0 + t v_1$, $y = y_0 + t v_2$; pont tükörképe egyenesre: merőleges $m \\perp e$ $\\to$ talppont $T = e \\cap m$ $\\to$ $P' = 2T - P$.`,
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Most nézd meg a **Kidolgozott feladatok** fülön a 11 lépésről lépésre megoldott példát, az 5 leggyakoribb érettségi hibát és a 4 pontozott érettségi mintafeladatot!',
  },
];
