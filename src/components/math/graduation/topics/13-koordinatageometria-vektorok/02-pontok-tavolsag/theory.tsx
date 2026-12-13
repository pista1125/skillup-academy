import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  DistancePythagorasFigure,
  MidpointReflectionFigure,
  ParallelLinesDistanceFigure,
  ParallelogramFourthVertexFigure,
  PointLineDistanceFigure,
  RatioDivisionPointFigure,
  TriangleCentroidFigure,
  TrisectionPointsFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 13.2 Pontok, felezőpont, osztópont, távolság – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const pontokTavolsagTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `A **koordinátageometria alapképletei** (két pont távolsága, szakasz felezőpontja és harmadolópontjai, a háromszög súlypontja) a középszintű érettségi I. és II. részében is szinte minden évben megjelennek. Az I. részben rendszeresen kérdeznek **távolságszámítást**, **felezőpont vagy tükrözött végpont meghatározását**, **súlypont koordinátáit** vagy **paralelogramma negyedik csúcsát**. A II. részben ezek a képletek adják az alapot síkidomok (egyenlő szárú vagy derékszögű háromszög, téglalap, rombusz, négyzet) tulajdonságainak bizonyításához, illetve az egyenesek és körök egyenletével kombinált feladatokhoz.`,
    typicalTasks: [
      'Adott az $A(-3; 5)$ és $B(5; -1)$ pont. Számítsd ki az $AB$ szakasz hosszát és felezőpontjának koordinátáit!',
      'Egy szakasz egyik végpontja $A(2; -4)$, felezőpontja $F(5; 1)$. Határozd meg a másik végpont ($B$) koordinátáit!',
      'Határozd meg az $A(-2; 1)$, $B(4; 7)$ szakasz két harmadolópontját, valamint az $A(-1; 2)$, $B(5; -4)$, $C(2; 8)$ háromszög súlypontját!',
      'Adott az $A(1; 2)$, $B(5; 0)$ és $C(3; 6)$ pont. Igazold, hogy az $ABC$ háromszög derékszögű és egyenlő szárú, majd számítsd ki a területét!',
      'Határozd meg a $D$ pont koordinátáit úgy, hogy az $ABCD$ négyszög paralelogramma legyen!',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a középszintű eszközök kiegészülnek a **szakasz adott $m : n$ arányú osztópontjával** (keresztbe súlyozott átlag), valamint a **pont és egyenes távolságképletével** és a **párhuzamos egyenesek távolságával**. Ezek kulcsfontosságúak háromszögek magasságának és területének koordinátás számításában, kör és egyenes kölcsönös helyzetének (érintés feltétele: $d(O, e) = r$) vizsgálatában, továbbá a **térbeli ($\\mathbb{R}^3$) pontok távolságának és felezőpontjának** kiszámításában.`,
    typicalTasks: [
      'Határozd meg az $A(-4; 3)$ és $B(6; -2)$ pontokat összekötő szakasz azon $H$ belső osztópontját, amelyre $AH : HB = 2 : 3$!',
      'Számítsd ki a $P_0(2; -3)$ pont és az $e: 3x - 4y + 7 = 0$ egyenes távolságát!',
      'Határozd meg a $3x - 4y + 5 = 0$ és a $6x - 8y - 15 = 0$ párhuzamos egyenesek távolságát!',
      'Adott az $A(1; 2)$, $B(7; 4)$, $C(3; 8)$ háromszög. Számítsd ki a $C$ csúcshoz tartozó magasságot a pont–egyenes távolságképlettel, majd a háromszög területét!',
      'Milyen $k$ paraméter esetén érinti a $3x + 4y + k = 0$ egyenes az $O(1; -2)$ középpontú, $r = 5$ sugarú kört?',
    ],
  },
  {
    type: 'text',
    body: `A **koordinátageometria** (analitikus geometria) lényege, hogy geometriai alakzatokat — pontokat, szakaszokat, háromszögeket, négyszögeket — **számokkal és algebrai egyenletekkel** írunk le. Így a szerkesztés és mérés helyett pontos számításokkal tudjuk megállapítani a távolságokat, az oldalfelezőpontokat, a merőlegességet vagy éppen egy háromszög területét.`,
  },

  // ── 1. Descartes-féle koordináta-rendszer és pontok ──────────
  { type: 'section', title: 'Descartes-féle koordináta-rendszer és pontok' },
  {
    type: 'definition',
    term: 'Derékszögű (Descartes-féle) koordináta-rendszer',
    body: `A síkban felveszünk két, egymásra merőleges számegyenest, amelyek az $O(0; 0)$ **origóban** metszik egymást: a vízszintes az **$x$-tengely** (abszcisszatengely), a függőleges az **$y$-tengely** (ordinátatengely). A sík minden $P$ pontjához egyértelműen hozzárendelhető egy rendezett számpár, $P(x; y)$, ahol $x$ az **első koordináta** (abszcissza), $y$ pedig a **második koordináta** (ordináta).`,
  },
  {
    type: 'rule',
    title: 'Síknégyedek és tengelyeken fekvő pontok',
    body: `A két tengely a síkot négy **síknégyedre** (kvadránsra) osztja (az óramutató járásával ellentétes irányban számozva):

| Síknégyed / Tengely | $x$ előjele | $y$ előjele | Példa |
| --- | --- | --- | --- |
| I. síknégyed | $x > 0$ | $y > 0$ | $P(3; 2)$ |
| II. síknégyed | $x < 0$ | $y > 0$ | $P(-3; 2)$ |
| III. síknégyed | $x < 0$ | $y < 0$ | $P(-3; -2)$ |
| IV. síknégyed | $x > 0$ | $y < 0$ | $P(3; -2)$ |
| $x$-tengely | tetszőleges | $y = 0$ | $P(4; 0)$ |
| $y$-tengely | $x = 0$ | tetszőleges | $P(0; -5)$ |

**Speciális tükrözések a koordináta-rendszerben** ($P(x; y)$ képe):
- az **$x$-tengelyre** tükrözve: $P_x(x; -y)$ (csak $y$ vált előjelet),
- az **$y$-tengelyre** tükrözve: $P_y(-x; y)$ (csak $x$ vált előjelet),
- az **origóra** tükrözve: $P_O(-x; -y)$ (mindkettő előjelet vált).`,
  },
  {
    type: 'tip',
    title: 'Magyar jelölés: pontosvessző a koordináták között',
    body: `Magyarországon a tizedesvessző miatt a pont koordinátáit **pontosvesszővel** választjuk el: $P(2{,}5; -3)$, hogy ne keveredjen össze a tizedesvesszővel. A pont távolsága az **$x$-tengelytől** $\\lvert y \\rvert$, az **$y$-tengelytől** pedig $\\lvert x \\rvert$ — vigyázz, ez pont fordított, mint a tengely neve!`,
  },

  // ── 2. Két pont távolsága a síkban ───────────────────────────
  { type: 'section', title: 'Két pont távolsága a síkban' },
  {
    type: 'rule',
    title: 'Két pont távolságképlete (Pitagorasz-tételből)',
    body: `Az $A(x_A; y_A)$ és $B(x_B; y_B)$ pontok távolsága az őket összekötő $AB$ szakasz hossza (amely megegyezik az $\\overrightarrow{AB}(x_B - x_A;\\, y_B - y_A)$ vektor hosszával):
$$
d(A, B) = |AB| = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}.
$$
**Miért igaz?** A $C(x_B; y_A)$ segédponttal az $ABC$ háromszög derékszögű, befogói a vízszintes $|x_B - x_A|$ és a függőleges $|y_B - y_A|$ szakaszok, átfogója pedig éppen $d(A, B)$.

**Speciális esetek:**
- Pont távolsága az $O(0; 0)$ origótól: $d(O, P) = \\sqrt{x_P^2 + y_P^2}$.
- Ha $y_A = y_B$ (vízszintes szakasz): $d(A, B) = |x_B - x_A|$.
- Ha $x_A = x_B$ (függőleges szakasz): $d(A, B) = |y_B - y_A|$.`,
  },
  {
    type: 'figure',
    figure: <DistancePythagorasFigure />,
    caption: 'Az A és B pontok közötti d(A, B) távolság a koordinátakülönbségekből alkotott derékszögű háromszög átfogója.',
  },
  {
    type: 'tip',
    title: 'A kivonás sorrendje mindegy, de a negatív számot mindig tedd zárójelbe!',
    body: `Mivel $(x_B - x_A)^2 = (x_A - x_B)^2$, a pontok sorrendje nem számít ($d(A, B) = d(B, A)$). Negatív koordinátánál azonban **mindig írj zárójelet**: például $A(-3; 5)$ és $B(5; -1)$ esetén $x_B - x_A = 5 - (-3) = 8$, nem pedig $5 - 3 = 2$! Ha csak oldalhosszakat hasonlítasz össze (pl. egyenlő szárúság vagy Pitagorasz-tétel ellenőrzésekor), elég a **távolságok négyzetével** ($d^2$) számolni, így elkerülöd a gyököket.`,
  },

  // ── 3. Szakasz felezőpontja és középpontos tükrözés ──────────
  { type: 'section', title: 'Szakasz felezőpontja és középpontos tükrözés' },
  {
    type: 'definition',
    term: 'Szakasz felezőpontja',
    body: `Az $A(x_A; y_A)$ és $B(x_B; y_B)$ pontok által meghatározott $AB$ szakasz **$F$ felezőpontja** a szakasz azon egyetlen pontja, amely egyenlő távolságra van mindkét végponttól ($AF = FB$). Koordinátái a végpontok megfelelő koordinátáinak **számtani közepei**:
$$
F\\left(\\frac{x_A + x_B}{2};\\; \\frac{y_A + y_B}{2}\\right).
$$`,
  },
  {
    type: 'rule',
    title: 'Végpont visszakeresése és középpontos tükrözés',
    body: `Ha ismerjük a szakasz egyik $A(x_A; y_A)$ végpontját és az $F(x_F; y_F)$ felezőpontját, akkor a másik $B(x_B; y_B)$ végpont (más szóval az $A$ pont **$F$-re vonatkozó tükörképe**, $A'$) a felezőpont-képlet átrendezésével adódik:
$$
\\frac{x_A + x_B}{2} = x_F \\;\\Longrightarrow\\; x_B = 2x_F - x_A, \\qquad
\\frac{y_A + y_B}{2} = y_F \\;\\Longrightarrow\\; y_B = 2y_F - y_A.
$$
**Vektoros szemlélet (nagyon gyors!):** Amennyit „lépünk” $A$-ból $F$-be, pontosan ugyanannyit lépünk tovább $F$-ből $B$-be:
$$
\\overrightarrow{AF} = \\overrightarrow{FB} \\quad \\Longrightarrow \\quad B = F + \\overrightarrow{AF}.
$$`,
  },
  {
    type: 'figure',
    figure: <MidpointReflectionFigure />,
    caption: 'A felezőpont a két végpont átlaga; tükrözéskor (B = A′) kétszer vesszük a középpontot és kivonjuk az eredeti pontot.',
  },
  {
    type: 'tip',
    title: 'Ne keverd össze: távolságnál kivonás, felezőpontnál összeadás!',
    body: `A leggyakoribb érettségi hiba, hogy a két képlet művelete felcserélődik:
- **Távolság** (különbség hossza): **kivonás** $(x_B - x_A)^2 + (y_B - y_A)^2$.
- **Felezőpont** (átlag): **összeadás** $\\frac{x_A + x_B}{2}$.
Tükrözésnél ($B = 2F - A$) pedig mindig ellenőrizd vissza: a kapott $B$ és az eredeti $A$ átlaga tényleg $F$-et ad-e?`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Mekkora az $A(-2; 5)$ és $B(4; -3)$ pontok távolsága?`,
        options: ['$8$', '$10$', '$\\sqrt{28}$', '$14$'],
        correct: 1,
        feedback: `$d(A, B) = \\sqrt{(4 - (-2))^2 + (-3 - 5)^2} = \\sqrt{6^2 + (-8)^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10$.`,
      },
      {
        question: `Mi az $A(-5; 7)$ és $B(3; -1)$ szakasz felezőpontja?`,
        options: ['$F(-4; 4)$', '$F(1; 3)$', '$F(-1; 3)$', '$F(-2; 6)$'],
        correct: 2,
        feedback: `$F\\left(\\frac{-5 + 3}{2};\\, \\frac{7 + (-1)}{2}\\right) = F(-1; 3)$.`,
      },
      {
        question: `Az $A(3; -2)$ pontot tükrözzük az $F(1; 4)$ pontra. Mi lesz a tükörkép ($A'$) koordinátája?`,
        options: [`$A'(-1; 10)$`, `$A'(2; 1)$`, `$A'(5; -8)$`, `$A'(-2; 6)$`],
        correct: 0,
        feedback: `$x_{A'} = 2 \\cdot 1 - 3 = -1$ és $y_{A'} = 2 \\cdot 4 - (-2) = 10$, tehát $A'(-1; 10)$.`,
      },
    ],
  },

  // ── 4. Szakasz harmadolópontjai ──────────────────────────────
  { type: 'section', title: 'Szakasz harmadolópontjai' },
  {
    type: 'rule',
    title: 'Az AB szakasz két harmadolópontjának képlete',
    body: `Az $A(x_A; y_A)$ és $B(x_B; y_B)$ pontok közötti szakaszt két pont, $H_1$ és $H_2$ osztja **három egyenlő részre** ($AH_1 = H_1H_2 = H_2B$):
- **$H_1$ (az $A$-hoz közelebbi harmadolópont**, $AH_1 : H_1B = 1 : 2$):
$$
H_1\\left(\\frac{2x_A + x_B}{3};\\; \\frac{2y_A + y_B}{3}\\right)
$$
- **$H_2$ (a $B$-hez közelebbi harmadolópont**, $AH_2 : H_2B = 2 : 1$):
$$
H_2\\left(\\frac{x_A + 2x_B}{3};\\; \\frac{y_A + 2y_B}{3}\\right)
$$
**Vektoros módszer (egyszerű lépkedés):** Számítsd ki az $\\overrightarrow{AB} = (x_B - x_A;\\, y_B - y_A)$ vektort, oszd el $3$-mal, és add hozzá egyszer, majd kétszer az $A$ ponthoz:
$$
H_1 = A + \\frac{1}{3}\\overrightarrow{AB}, \\qquad H_2 = A + \\frac{2}{3}\\overrightarrow{AB}.
$$`,
  },
  {
    type: 'figure',
    figure: <TrisectionPointsFigure />,
    caption: 'Az AB szakasz harmadolópontjai: amelyik végponthoz közelebb van a harmadolópont, az a végpont kapja a nagyobb (2-es) súlyt!',
  },
  {
    type: 'tip',
    title: 'Melyik végpont kapja a 2-es szorzót?',
    body: `Gondolj egy mérleghintára vagy súlyozott átlagra: amelyik végponthoz **közelebb** van a harmadolópont, annak a végpontnak a koordinátája **nagyobb súllyal** ($2$-vel) szerepel a képletben! Az $A$-hoz közelebbi $H_1$-ben tehát $2A + B$, a $B$-hez közelebbi $H_2$-ben pedig $A + 2B$ áll a számlálóban.`,
  },

  // ── 5. A háromszög súlypontja ────────────────────────────────
  { type: 'section', title: 'A háromszög súlypontja' },
  {
    type: 'rule',
    title: 'A háromszög súlypontjának koordinátái és 2 : 1 tulajdonsága',
    body: `Az $A(x_A; y_A)$, $B(x_B; y_B)$, $C(x_C; y_C)$ csúcsú háromszög **súlyvonalai** (a csúcsokat a szemközti oldalak felezőpontjával összekötő szakaszok) egyetlen közös pontban, az **$S$ súlypontban** metszik egymást. A súlypont koordinátái a három csúcs koordinátáinak **számtani közepei**:
$$
S\\left(\\frac{x_A + x_B + x_C}{3};\\; \\frac{y_A + y_B + y_C}{3}\\right).
$$
**Fontos tulajdonságok:**
1. A súlypont minden súlyvonalat a csúcstól mérve **$2 : 1$ arányban** oszt (tehát $S$ az oldalfelezőponthoz közelebbi **harmadolópontja** a súlyvonalnak: $CS : SF_c = 2 : 1$).
2. **Hiányzó csúcs visszakeresése:** Ha két csúcs ($A, B$) és a súlypont ($S$) adott, a harmadik csúcs azonnal megkapható:
$$
x_C = 3x_S - x_A - x_B, \\qquad y_C = 3y_S - y_A - y_B.
$$
3. Az oldalfelezőpontok ($F_a, F_b, F_c$) által alkotott háromszög súlypontja **megegyezik** az eredeti $ABC$ háromszög $S$ súlypontjával.`,
  },
  {
    type: 'figure',
    figure: <TriangleCentroidFigure />,
    caption: 'A háromszög S súlypontja a három csúcs átlaga, és minden súlyvonalat a csúcstól mérve 2 : 1 arányban harmadol.',
  },

  // ── 6. Paralelogramma negyedik csúcsa ────────────────────────
  { type: 'section', title: 'Paralelogramma negyedik csúcsa' },
  {
    type: 'rule',
    title: 'Negyedik csúcs meghatározása kétféleképpen',
    body: `Az $ABCD$ négyszög akkor és csak akkor **paralelogramma** (a csúcsok ebben a körüljárási sorrendben!), ha az $AC$ és $BD$ átlók **közös $K$ felezőpontban** metszik egymást:
$$
\\frac{A + C}{2} = \\frac{B + D}{2} \\quad \\Longleftrightarrow \\quad A + C = B + D.
$$
Ebből a hiányzó $D$ csúcs koordinátái egyetlen lépésben adódnak:
$$
x_D = x_A + x_C - x_B, \\qquad y_D = y_A + y_C - y_B.
$$
*(Ugyanezt adja a vektoros feltétel is: $\\overrightarrow{AB} = \\overrightarrow{DC}$ vagy $\\overrightarrow{AD} = \\overrightarrow{BC}$, ahonnan $D = A + \\overrightarrow{BC} = A + C - B$.)*`,
  },
  {
    type: 'figure',
    figure: <ParallelogramFourthVertexFigure />,
    caption: 'Az ABCD paralelogrammában a szemközti csúcsok koordinátáinak összege egyenlő (A + C = B + D), mert az átlók felezik egymást.',
  },
  {
    type: 'tip',
    title: 'Figyeld a megfogalmazást: egy vagy három megoldás van?',
    body: `Nagyon figyelj a feladat szövegére az érettségin!
- Ha a kérdés az **$ABCD$ paralelogramma** $D$ csúcsát kéri (rögzített betűsorrend!), akkor **egyetlen** megoldás van: $D = A + C - B$ (mert $AC$ és $BD$ az átlók).
- Ha viszont azt kérdezik, hogy az $A, B, C$ pontokat milyen $D$ pont egészíti ki paralelogrammává (sorrend megkötése nélkül!), akkor **három különböző** megoldás létezik aszerint, hogy melyik két pont alkotja az átlót: $D_1 = A + C - B$, $D_2 = A + B - C$ és $D_3 = B + C - A$.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Az $A(1; 4)$ és $B(7; -2)$ szakasz $A$-hoz közelebbi $H_1$ harmadolópontja:`,
        options: ['$H_1(5; 0)$', '$H_1(3; 2)$', '$H_1(4; 1)$', '$H_1(2; 3)$'],
        correct: 1,
        feedback: `$H_1 = \\left(\\frac{2 \\cdot 1 + 7}{3};\\, \\frac{2 \\cdot 4 + (-2)}{3}\\right) = \\left(\\frac{9}{3};\\, \\frac{6}{3}\\right) = (3; 2)$.`,
      },
      {
        question: `Az $A(-2; 5)$, $B(4; -1)$, $C(7; 2)$ háromszög $S$ súlypontjának koordinátái:`,
        options: ['$S(3; 2)$', '$S(4{,}5; 3)$', '$S(9; 6)$', '$S(3; 3)$'],
        correct: 0,
        feedback: `$S = \\left(\\frac{-2 + 4 + 7}{3};\\, \\frac{5 + (-1) + 2}{3}\\right) = \\left(\\frac{9}{3};\\, \\frac{6}{3}\\right) = (3; 2)$.`,
      },
      {
        question: `Az $ABCD$ paralelogramma három csúcsa $A(1; 2)$, $B(5; 1)$, $C(6; 5)$. Mi a $D$ csúcs koordinátája?`,
        options: ['$D(10; 4)$', '$D(0; -2)$', '$D(2; 6)$', '$D(3; 4)$'],
        correct: 2,
        feedback: `$D = A + C - B = (1 + 6 - 5;\\, 2 + 5 - 1) = (2; 6)$. Ellenőrzés: $AC$ felezőpontja $(3{,}5; 3{,}5)$, $BD$ felezőpontja is $(3{,}5; 3{,}5)$.`,
      },
    ],
  },

  // ── 7. Síkidomok vizsgálata koordinátákkal ───────────────────
  { type: 'section', title: 'Síkidomok vizsgálata koordinátákkal' },
  {
    type: 'rule',
    title: 'Háromszögek és négyszögek típusának igazolása távolságokkal',
    body: `Koordinátákkal adott pontokból alkotott síkidomok tulajdonságait az oldalhosszak és átlók hosszának kiszámításával (sokszor elég a hosszok **négyzete**, $d^2$) igazolhatjuk:

| Alakzat / Tulajdonság | Mit kell kiszámítani és igazolni? |
| --- | --- |
| **Egyenlő szárú háromszög** | Legalább két oldal hossza (vagy négyzete) egyenlő, pl. $a^2 = b^2$. |
| **Szabályos háromszög** | Mindhárom oldal egyenlő: $a^2 = b^2 = c^2$. |
| **Derékszögű háromszög** | Pitagorasz-tétel megfordítása: a két rövidebb oldal négyzetösszege egyenlő a leghosszabb oldal négyzetével ($a^2 + b^2 = c^2$). |
| **Rombusz** | Mind a négy oldal egyenlő hosszúságú ($AB = BC = CD = DA$). |
| **Téglalap** | Paralelogramma ($A + C = B + D$) ÉS az átlói egyenlők ($AC = BD$). |
| **Négyzet** | Mind a négy oldal egyenlő ÉS az átlói is egyenlők ($AC = BD$). |
| **Három pont egy egyenesen (kollineáris)** | A két rövidebb szakasz összege egyenlő a leghosszabbal (pl. $AB + BC = AC$). |`,
  },
  {
    type: 'rule',
    title: 'Kerület és terület koordinátás feladatokban',
    body: `- **Kerület:** egyszerűen az oldalak távolságképlettel kapott hosszának összege: $K = a + b + c$ (háromszögnél).
- **Derékszögű háromszög területe:** ha igazoltad, hogy $\\gamma = 90^\\circ$, akkor $T = \\frac{a \\cdot b}{2}$.
- **Egyenlő szárú háromszög területe:** számítsd ki az alap $F$ felezőpontját, majd a csúcs és $F$ távolsága lesz az alaphoz tartozó $m$ magasság, innen $T = \\frac{\\text{alap} \\cdot m}{2}$.
- **Rombusz vagy deltoid területe:** az átlók hosszából $T = \\frac{e \\cdot f}{2}$.
- **Általános háromszög befoglaló téglalappal:** ha nincs könnyen látható magasság, rajzolj a háromszög köré tengelypárhuzamos téglalapot, és vond ki belőle a sarokban keletkező derékszögű háromszögek területét!`,
  },
  {
    type: 'tip',
    title: 'Elég a négyzetekkel számolni a derékszög igazolásához!',
    body: `Ha például $AB = \\sqrt{10}$, $BC = \\sqrt{40}$ és $AC = \\sqrt{50}$, ne kerekítsd őket tizedes törtekre ($3{,}16^2 + 6{,}32^2 \\approx 49{,}93 \\ne 50$)! Írd fel pontosan a négyzeteket: $AB^2 + BC^2 = 10 + 40 = 50 = AC^2$, így a Pitagorasz-tétel megfordítása miatt a háromszög **pontosan** derékszögű $B$-nél.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Az $A(0; 0)$, $B(4; 2)$, $C(2; 6)$ háromszög oldalainak négyzetei: $AB^2 = 20$, $BC^2 = 20$, $AC^2 = 40$. Milyen háromszög $ABC$?`,
        options: [
          'Szabályos háromszög',
          'Derékszögű és egyenlő szárú háromszög',
          'Tompaszögű egyenlő szárú háromszög',
          'Általános hegyesszögű háromszög',
        ],
        correct: 1,
        feedback: `Mivel $AB^2 = BC^2 = 20$, a háromszög egyenlő szárú, és mivel $AB^2 + BC^2 = 20 + 20 = 40 = AC^2$, a $B$ csúcsnál derékszögű is!`,
      },
      {
        question: `Mennyi az előző $A(0; 0)$, $B(4; 2)$, $C(2; 6)$ derékszögű háromszög területe?`,
        options: ['$10$', '$20$', '$4\\sqrt{5}$', '$40$'],
        correct: 0,
        feedback: `A $B$-nél derékszögű háromszög befogói $AB = \\sqrt{20}$ és $BC = \\sqrt{20}$, így $T = \\frac{\\sqrt{20} \\cdot \\sqrt{20}}{2} = \\frac{20}{2} = 10$.`,
      },
      {
        question: `Egy rombusz átlóinak hossza $e = 6$ és $f = 8$ egység. Mekkora a rombusz oldala és területe?`,
        options: [
          'Oldala $5$, területe $24$',
          'Oldala $10$, területe $48$',
          'Oldala $5$, területe $48$',
          'Oldala $7$, területe $24$',
        ],
        correct: 0,
        feedback: `A rombusz átlói merőlegesen felezik egymást, így félátlói $3$ és $4$, oldala $\\sqrt{3^2 + 4^2} = 5$, területe $T = \\frac{e \\cdot f}{2} = \\frac{6 \\cdot 8}{2} = 24$.`,
      },
    ],
  },

  // ── 8. EMELT: Szakasz adott arányú osztópontja ───────────────
  { type: 'section', levels: EMELT, title: 'Szakasz adott arányú osztópontja' },
  {
    type: 'definition',
    levels: EMELT,
    term: 'Szakasz adott m : n arányú osztópontja',
    body: `Az $A(x_A; y_A)$ és $B(x_B; y_B)$ pontok által meghatározott $AB$ szakasz azon $H$ belső pontja, amely a szakaszt $A$-tól $B$ felé haladva **$m : n$ arányban** osztja ($AH : HB = m : n$, ahol $m, n > 0$), a végpontok **keresztbe súlyozott átlaga**:
$$
\\mathbf{h} = \\frac{n\\mathbf{a} + m\\mathbf{b}}{m + n}, \\qquad
H\\left(\\frac{n x_A + m x_B}{m + n};\\; \\frac{n y_A + m y_B}{m + n}\\right).
$$`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Speciális esetek és a külső osztópont',
    body: `1. **Felezőpont ($m : n = 1 : 1$):** $H = \\frac{1 \\cdot A + 1 \\cdot B}{2} = \\frac{A + B}{2}$.
2. **Harmadolópontok ($1 : 2$ és $2 : 1$):** $H_1 = \\frac{2A + B}{3}$ és $H_2 = \\frac{A + 2B}{3}$.
3. **Vektoros alak:** $H = A + \\frac{m}{m + n}\\overrightarrow{AB}$ (mivel a teljes szakasz $m + n$ egyenlő részből áll, és $A$-tól $m$ részt lépünk $B$ felé).
4. **Külső osztópont (emelt ritkább eset):** Ha $H$ az $AB$ egyenesen a szakaszon **kívül** van úgy, hogy $AH : HB = m : n$ ($m \\ne n$), akkor a képletben az egyik súly **negatív előjelet** kap:
$$
H_{\\text{külső}} = \\frac{-n\\mathbf{a} + m\\mathbf{b}}{m - n} = \\frac{n\\mathbf{a} - m\\mathbf{b}}{n - m}.
$$`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <RatioDivisionPointFigure />,
    caption: 'Az AH : HB = m : n arányú osztópontnál mindig keresztbe súlyozunk: az A ponthoz a távolabbi n rész, a B ponthoz az m rész tartozik.',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Keresztbe-szabály: amelyikhez közelebb van, az kapja a nagyobb súlyt!',
    body: `Az osztópontképletben a legtöbb hiba az $m$ és $n$ felcserélése. Ellenőrizd mindig fejben: ha $AH : HB = 1 : 4$, akkor $H$ sokkal **közelebb van $A$-hoz**, mint $B$-hez, tehát $A$ kapja a $4$-es, $B$ pedig az $1$-es súlyt: $H = \\frac{4A + 1B}{5}$. Ha $m$-et és $n$-et felcserélnéd, a pont $B$-hez esne közelebb!`,
  },

  // ── 9. EMELT: Pont és egyenes távolsága ──────────────────────
  { type: 'section', levels: EMELT, title: 'Pont és egyenes távolsága' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Pont és egyenes távolságképlete',
    body: `A $P_0(x_0; y_0)$ pont és az $e: Ax + By + C = 0$ egyenes ($A^2 + B^2 > 0$) távolsága (a $P_0$-ból $e$-re bocsátott merőleges szakasz hossza):
$$
d(P_0, e) = \\frac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}.
$$
**Hogyan használd biztosan hiba nélkül?**
1. **Rendezd az egyenest általános ($= 0$) alakra!** Ha például $y = 2x - 3$, írd át $2x - y - 3 = 0$ alakra ($A = 2, B = -1, C = -3$).
2. **Helyettesítsd be** a $P_0(x_0; y_0)$ pont koordinátáit a bal oldalba, és vedd az **abszolútértékét**!
3. **Oszd el** a normálvektor $\\mathbf{n}(A; B)$ hosszával, vagyis $\\sqrt{A^2 + B^2}$-nel!

**Speciális esetek:**
- Ha $d(P_0, e) = 0$, akkor $P_0$ **rajta van** az $e$ egyenesen.
- Ha $P_0 = O(0; 0)$ (az origó), akkor $d(O, e) = \\frac{|C|}{\\sqrt{A^2 + B^2}}$.
- **Kör és egyenes érintése:** az $e$ egyenes akkor és csak akkor érinti a $K(u; v)$ középpontú, $r$ sugarú kört, ha $d(K, e) = r$.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <PointLineDistanceFigure />,
    caption: 'A P₀ pont és az e egyenes távolsága a T merőleges talppontig mért szakasz hossza; a nevezőben az n(A; B) normálvektor hossza áll.',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Két klasszikus csapda a pont–egyenes távolságnál',
    body: `1. **Nem nullára rendezett egyenlet:** A $3x + 4y = 10$ egyenletben $C = -10$ (nem $+10$!), mert előbb $3x + 4y - 10 = 0$ alakra kell hozni!
2. **Nevezőben a pont koordinátái helyett az egyenes együtthatói állnak:** Mindig $\\sqrt{A^2 + B^2}$ van alul, soha nem $\\sqrt{x_0^2 + y_0^2}$! (Pitagoraszi számhármasoknál — pl. $3, 4 \\to 5$ vagy $5, 12 \\to 13$ — a nevező szép egész szám lesz.)`,
  },

  // ── 10. EMELT: Párhuzamos egyenesek távolsága és háromszög területe
  { type: 'section', levels: EMELT, title: 'Párhuzamos egyenesek távolsága és háromszög területe' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Két párhuzamos egyenes távolsága',
    body: `Ha $e_1$ és $e_2$ párhuzamos egyenesek, akkor egyenletük **azonos $A$ és $B$ együtthatókkal** írható fel:
$$
e_1: Ax + By + C_1 = 0, \\qquad e_2: Ax + By + C_2 = 0.
$$
Ekkor a két egyenes távolsága:
$$
d(e_1, e_2) = \\frac{|C_1 - C_2|}{\\sqrt{A^2 + B^2}}.
$$
**Fontos előfeltétel:** Csak akkor használhatod közvetlenül ezt a képletet, ha az $x$ és $y$ együtthatói ($A$ és $B$) **pontosan megegyeznek** a két egyenletben! Ha pl. $e_1: 3x - 4y + 5 = 0$ és $e_2: 6x - 8y - 10 = 0$, akkor előbb oszd el $e_2$-t $2$-vel ($3x - 4y - 5 = 0$), és csak ezután vond ki $C_1$-ből $C_2$-t! *(Alternatíva: válassz egy tetszőleges $P_1$ pontot $e_1$-en, és számítsd ki $d(P_1, e_2)$-t — ez mindig működik!)*`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Háromszög magassága és területe koordinátákkal',
    body: `Az $A, B, C$ csúcsú háromszög $c = AB$ oldalához tartozó $m_c$ magassága nem más, mint a $C$ csúcs távolsága az $AB$ egyenestől:
$$
m_c = d(C, e_{AB}), \\qquad T_{ABC} = \\frac{|AB| \\cdot m_c}{2}.
$$
**Gyors emelt szintű ellenőrző képlet (determináns / vektoros területképlet):**
Ha $\\overrightarrow{AB} = (u_1; u_2)$ és $\\overrightarrow{AC} = (v_1; v_2)$, akkor a háromszög területe egyetlen sorban:
$$
T_{ABC} = \\frac{|u_1 v_2 - u_2 v_1|}{2}.
$$
*(Ez a képlet a Függvénytáblázatban is szerepel, és kiváló gyors ellenőrzésre, de érettségin az $m_c = d(C, e_{AB})$ út is teljes pontot ér!)*`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <ParallelLinesDistanceFigure />,
    caption: 'Párhuzamos egyenesek távolsága bármelyik egyenes egy pontjának a másik egyenestől mért merőleges távolsága.',
  },

  // ── 11. EMELT: Térbeli pontok távolsága és felezőpontja ──────
  { type: 'section', levels: EMELT, title: 'Térbeli pontok távolsága és felezőpontja' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Koordinátageometria a térben (három koordinátával)',
    body: `A háromdimenziós térben ($\\mathbb{R}^3$) minden pontnak három koordinátája van: $A(x_A; y_A; z_A)$ és $B(x_B; y_B; z_B)$. A síkbeli képletek teljesen természetesen általánosíthatók a harmadik ($z$) koordinátára:
- **Két térbeli pont távolsága** (téglatest testátlója Pitagorasz-tétellel):
$$
d(A, B) = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2 + (z_B - z_A)^2}.
$$
- **Szakasz felezőpontja a térben:**
$$
F\\left(\\frac{x_A + x_B}{2};\\; \\frac{y_A + y_B}{2};\\; \\frac{z_A + z_B}{2}\\right).
$$
- **Térbeli háromszög súlypontja és $m : n$ osztópontja:** pontosan ugyanúgy, a harmadik koordinátára is alkalmazva ($z_S = \\frac{z_A + z_B + z_C}{3}$, $z_H = \\frac{n z_A + m z_B}{m + n}$).
- **Gömbfelület egyenlete:** $O(x_0; y_0; z_0)$ középpontú, $r$ sugarú gömb pontjaira $d(O, P) = r$, azaz $(x - x_0)^2 + (y - y_0)^2 + (z - z_0)^2 = r^2$.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Térgeometriai feladatok „megtörése” koordináta-rendszerrel',
    body: `Kocka vagy téglatest csúcsait, élfelezőpontjait vagy lapátlóit érintő emelt feladatokban érdemes felvenni egy koordináta-rendszert a test egyik csúcsában ($O(0; 0; 0)$). Így két tetszőleges pont távolságát vagy egy belső háromszög oldalait másodpercek alatt kiszámolhatod térlátási nehézségek nélkül!`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Az $A(-2; 5)$ és $B(8; 0)$ szakaszt a $H$ pont $AH : HB = 2 : 3$ arányban osztja. Mi a $H$ pont koordinátája?`,
        options: ['$H(4; 2)$', '$H(2; 3)$', '$H(3; 2{,}5)$', '$H(1; 4)$'],
        correct: 1,
        feedback: `Keresztbe súlyozva: $H = \\frac{3A + 2B}{5} = \\left(\\frac{3(-2) + 2 \\cdot 8}{5};\\, \\frac{3 \\cdot 5 + 2 \\cdot 0}{5}\\right) = \\left(\\frac{10}{5};\\, \\frac{15}{5}\\right) = (2; 3)$.`,
      },
      {
        question: `Mekkora a $P_0(1; -2)$ pont távolsága az $e: 3x - 4y + 4 = 0$ egyenestől?`,
        options: ['$3$', '$\\frac{15}{7}$', '$\\frac{7}{5}$', '$15$'],
        correct: 0,
        feedback: `$d(P_0, e) = \\frac{|3 \\cdot 1 - 4 \\cdot (-2) + 4|}{\\sqrt{3^2 + (-4)^2}} = \\frac{|3 + 8 + 4|}{5} = \\frac{15}{5} = 3$.`,
      },
      {
        question: `Mekkora a $4x + 3y - 2 = 0$ és a $8x + 6y + 16 = 0$ párhuzamos egyenesek távolsága?`,
        options: ['$3{,}6$', '$1{,}2$', '$2$', '$18$'],
        correct: 2,
        feedback: `A második egyenletet osszuk el $2$-vel: $4x + 3y + 8 = 0$. Így $d = \\frac{|-2 - 8|}{\\sqrt{4^2 + 3^2}} = \\frac{10}{5} = 2$.`,
      },
      {
        question: `Mekkora az $A(1; -2; 3)$ és $B(3; 4; 0)$ térbeli pontok távolsága?`,
        options: ['$5$', '$7$', '$\\sqrt{41}$', '$9$'],
        correct: 1,
        feedback: `$d(A, B) = \\sqrt{(3 - 1)^2 + (4 - (-2))^2 + (0 - 3)^2} = \\sqrt{4 + 36 + 9} = \\sqrt{49} = 7$.`,
      },
    ],
  },

  // ── Összefoglalás ────────────────────────────────────────────
  {
    type: 'summary',
    levels: KOZEP,
    items: [
      '**Két pont távolsága:** $d(A, B) = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$; negatív koordinátánál mindig tegyél zárójelet! Összehasonlításhoz és derékszög igazolásához elég a $d^2$ négyzet.',
      '**Felezőpont és tükrözés:** $F\\left(\\frac{x_A + x_B}{2};\\, \\frac{y_A + y_B}{2}\\right)$; az $A$ pont $F$-re vett tükörképe $B = 2F - A$.',
      '**Harmadolópontok és súlypont:** $H_1 = \\frac{2A + B}{3}$ ($A$-hoz közelebbi), $H_2 = \\frac{A + 2B}{3}$ ($B$-hez közelebbi); háromszög súlypontja $S\\left(\\frac{x_A + x_B + x_C}{3};\\, \\frac{y_A + y_B + y_C}{3}\\right)$ ($2 : 1$ arányban osztja a súlyvonalakat).',
      '**Paralelogramma és síkidomok:** $ABCD$ paralelogrammában $A + C = B + D \\implies D = A + C - B$; derékszög igazolása Pitagorasz-tétellel ($a^2 + b^2 = c^2$), rombusz (4 egyenlő oldal), téglalap (paralelogramma + egyenlő átlók).',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Középszint alapjai:** két pont távolsága, felezőpont és tükrözés, harmadolópontok, háromszög súlypontja, paralelogramma negyedik csúcsa, síkidomok vizsgálata.',
      '**Adott $m : n$ arányú osztópont:** $AH : HB = m : n$ esetén keresztbe súlyozott átlag: $H = \\frac{nA + mB}{m + n}$ (külső osztásnál az egyik súly negatív).',
      '**Pont–egyenes és párhuzamos egyenesek távolsága:** $d(P_0, e) = \\frac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}$ (előbb mindig $= 0$ alakra rendezve!); párhuzamos egyeneseknél azonos $A, B$ esetén $d = \\frac{|C_1 - C_2|}{\\sqrt{A^2 + B^2}}$.',
      '**Alkalmazások és $\\mathbb{R}^3$:** háromszög magassága $m_c = d(C, e_{AB})$, kör érintése $d(K, e) = r$; térbeli távolság $d = \\sqrt{\\Delta x^2 + \\Delta y^2 + \\Delta z^2}$ és térbeli felezőpont $F = \\frac{A + B}{2}$.',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Most nézd meg a **Kidolgozott feladatok** fülön a 11 lépésről lépésre megoldott példát, az 5 leggyakoribb érettségi hibát és a 4 pontozott érettségi mintafeladatot!',
  },
];
