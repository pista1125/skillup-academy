import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  CuboidAndNetFigure,
  CylinderAndNetFigure,
  HollowPipeAndWaterFigure,
  InscribedPrismTopViewFigure,
  ObliquePrismCavalieriFigure,
  OptimalCanFigure,
  RegularPrismsFigure,
  ShortestPathNetFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 14.2 Hasáb és henger – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const hasabHengerTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `A **hasáb és a henger** a térgeometria leggyakrabban előforduló testei a középszintű matematika érettségin. Az I. részben rendszeresen kérdeznek **kocka, téglatest, szabályos hasáb vagy forgáshenger felszínét és térfogatát**, testháló-felismerést, illetve **űrtartalom-átváltást** (liter, $\\text{dm}^3$, $\\text{cm}^3$, $\\text{m}^3$). A II. részben szinte minden évben szerepel egy gyakorlati szöveges feladat: nyitott medence vagy tartály festése és feltöltése, **tömeg–sűrűség–térfogat** ($m = \\rho \\cdot V$) számítás, üreges cső anyagigénye vagy **folyadékszint-emelkedés**.`,
    typicalTasks: [
      'Egy téglatest élei $6\\text{ cm}$, $8\\text{ cm}$ és $10\\text{ cm}$. Számítsd ki a felszínét, térfogatát és testátlóját!',
      'Egy forgáshenger alapkörének átmérője $12\\text{ cm}$, magassága $15\\text{ cm}$. Hány liter víz fér bele, és mekkora a palástja?',
      'Egy nyitott tetejű, $4\\text{ m}$ hosszú és $2{,}5\\text{ m}$ széles medencét $1{,}8\\text{ m}$ magasságig töltenek fel vízzel. Hány köbméter víz kerül bele, és mekkora a belső burkolandó felület?',
      'Egy $8\\text{ cm}$ sugarú hengeres edényben lévő vízbe teljesen belemerítenek egy $6\\text{ cm}$ élű acélkockát. Hány centiméterrel emelkedik meg a vízszint?',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a középszintű hasáb- és hengerismeretek kiegészülnek a **ferde hasábbal és a Cavalieri-elvvel**, a hasábok és hengerek **síkmetszeteivel** (tengellyel párhuzamos és ferde metszetek, testátlók és élarányok), az **összetett testekkel** (hengerbe írt és köré írt hasábok, téglatest és félhenger kombinációi), valamint a **differenciálszámítással megoldható szélsőérték-feladatokkal** (minimális felszínű konzervdoboz, sarokkivágásos nyitott doboz, hengerbe írt legnagyobb térfogatú test).`,
    typicalTasks: [
      'Egy ferde hasáb alapja $6\\text{ cm}$ oldalú szabályos háromszög, oldaléle $10\\text{ cm}$, és $60^\\circ$-os szöget zár be az alapsíkkal. Számítsd ki a hasáb térfogatát!',
      'Egy $r = 5\\text{ cm}$ sugarú, $12\\text{ cm}$ magas hengerbe szabályos négyzet alapú egyenes hasábot írunk. A henger térfogatának hány százaléka vész el hulladékként?',
      'Egy téglatest alapú raktárcsarnok teteje félhenger alakú. Határozd meg a csarnok térfogatát és a külső hőszigetelendő felületét!',
      'Milyen méretekkel kell legyártani egy $1\\text{ literes}$ ($1000\\text{ cm}^3$-es) zárt, forgáshenger alakú konzervdobozt, hogy a felhasznált lemez mennyisége minimális legyen?',
    ],
  },
  {
    type: 'text',
    body: `A hasábok és a hengerek közös vonása, hogy **két párhuzamos, egybevágó alaplapjuk** (alapkörük) van, és az oldallapjaik (palástjuk) ezeket kötik össze. Éppen ezért a térfogatuk egységes, könnyen megjegyezhető törvényt követ: **alapterület szorozva a merőleges magassággal** ($V = T_a \\cdot m$). Ebben az altémában a kockától és téglatesttől az általános hasábokon és hengereken át eljutunk a gyakorlati űrtartalom-, tömeg-, metszet- és szélsőérték-feladatokig.`,
  },

  // ── 1. Egyenes hasáb fogalma, kocka és téglatest ─────────────
  { type: 'section', title: 'Egyenes hasáb fogalma, kocka és téglatest felszíne és térfogata' },
  {
    type: 'definition',
    term: 'Egyenes hasáb, szabályos hasáb, téglatest és kocka',
    body: `A **hasáb (prizma)** olyan poliéder, amelynek két szemközti lapja párhuzamos síkban fekvő, egybevágó sokszög (**alaplap** és **fedőlap**), a többi lapja (**oldallapok**, összességükben a **palást**) pedig paralelogramma.
- **Egyenes hasáb:** oldalélei merőlegesek az alapsíkra, ezért oldallapjai téglalapok, és az oldalél hossza megegyezik a hasáb $m$ magasságával.
- **Szabályos hasáb:** olyan egyenes hasáb, amelynek alaplapja szabályos sokszög (pl. szabályos háromszög, négyzet, szabályos hatszög).
- **Téglatest:** olyan egyenes hasáb, amelynek alaplapja (és minden lapja) téglalap; három egy csúcsból induló éle $a, b, c$.
- **Kocka:** olyan téglatest, amelynek minden éle egyenlő ($a = b = c$), minden lapja egybevágó négyzet.`,
  },
  {
    type: 'rule',
    title: 'Kocka és téglatest felszíne, térfogata és átlói',
    body: `**Kocka** ($a$ élhosszal):
$$
A = 6a^2, \\qquad V = a^3, \\qquad d_{\\text{lap}} = a\\sqrt{2}, \\qquad D_{\\text{test}} = a\\sqrt{3}.
$$
**Téglatest** ($a, b, c$ élekkel):
$$
A = 2(ab + bc + ac), \\qquad V = a \\cdot b \\cdot c, \\qquad D_{\\text{test}} = \\sqrt{a^2 + b^2 + c^2}.
$$
A téglatest éleinek összhossza $4(a + b + c)$, a kockáé $12a$. A testátló képlete két egymás utáni Pitagorasz-tételből adódik: először az alaplapi $d = \\sqrt{a^2 + b^2}$ lapátló, majd $D = \\sqrt{d^2 + c^2}$.`,
  },
  {
    type: 'figure',
    figure: <CuboidAndNetFigure />,
    caption: 'Balra: a téglatest élei, lapátlója (d) és testátlója (D). Jobbra: a kiterített testháló 6 téglalapból (három egybevágó párból) áll.',
  },
  {
    type: 'tip',
    title: 'Élarányok téglatestnél: használd az x szorzót!',
    body: `Ha egy téglatest éleinek aránya adott (pl. $a : b : c = 2 : 3 : 5$), mindig írd fel őket $a = 2x$, $b = 3x$, $c = 5x$ alakban ($x > 0$)! A felszín egyenletében $x^2$, a térfogat egyenletében pedig $x^3$ jelenik meg — figyelj rá, hogy a végén gyököt (vagy köbgyököt) vonj!`,
  },

  // ── 2. Általános egyenes hasáb ───────────────────────────────
  { type: 'section', title: 'Általános egyenes hasáb felszíne és térfogata' },
  {
    type: 'rule',
    title: 'Általános egyenes hasáb felszín- és térfogatképlete',
    body: `Bármely $T_a$ alapterületű, $k_a$ alapkerületű és $m$ magasságú egyenes hasáb esetén:
$$
T_p = k_a \\cdot m, \\qquad A = 2T_a + T_p = 2T_a + k_a \\cdot m, \\qquad V = T_a \\cdot m.
$$
**Gyakori alaplapok területe és kerülete az érettségin:**
| Alaplap típusa | Alapterület ($T_a$) | Alapkerület ($k_a$) |
| :--- | :--- | :--- |
| Szabályos háromszög ($a$) | $\\dfrac{a^2\\sqrt{3}}{4}$ | $3a$ |
| Derékszögű háromszög ($a, b$ befogók, $c$ átfogó) | $\\dfrac{a \\cdot b}{2}$ | $a + b + c$ |
| Trapéz ($a, c$ alapok, $b, d$ szárak, $m_t$ magasság) | $\\dfrac{a + c}{2} \\cdot m_t$ | $a + b + c + d$ |
| Rombusz ($a$ oldal, $e, f$ átlók) | $\\dfrac{e \\cdot f}{2} = a^2\\sin\\alpha$ | $4a$ |
| Szabályos hatszög ($a$) | $6 \\cdot \\dfrac{a^2\\sqrt{3}}{4} = \\dfrac{3\\sqrt{3}}{2}a^2$ | $6a$ |`,
  },
  {
    type: 'figure',
    figure: <RegularPrismsFigure />,
    caption: 'Balra: szabályos háromszög alapú egyenes hasáb. Jobbra: szabályos hatszög alapú egyenes hasáb, amelynek alaplapja 6 egybevágó szabályos háromszögre bontható.',
  },
  {
    type: 'tip',
    title: 'A hasáb „fekhet” is az oldalán!',
    body: `Gyakori érettségi trükk (pl. vízelvezető árok, csatorna, tetőtér), hogy egy trapéz vagy háromszög alapú hasáb az egyik téglalap alakú **oldallapján fekszik**. Ilyenkor a hasáb **alapterülete** továbbra is a trapéz vagy háromszög keresztmetszet, a **magassága ($m$)** pedig az árok vagy csatorna hossza!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy kocka testátlója $5\\sqrt{3}\\text{ cm}$. Mennyi a kocka felszíne?`,
        options: ['$75\\text{ cm}^2$', '$150\\text{ cm}^2$', '$125\\text{ cm}^2$', '$300\\text{ cm}^2$'],
        correct: 1,
        feedback: `$D = a\\sqrt{3} = 5\\sqrt{3} \\implies a = 5\\text{ cm}$, így a felszín $A = 6a^2 = 6 \\cdot 25 = 150\\text{ cm}^2$.`,
      },
      {
        question: `Egy szabályos háromszög alapú egyenes hasáb alapéle $4\\text{ cm}$, magassága $10\\text{ cm}$. Mennyi a palástjának területe?`,
        options: ['$40\\text{ cm}^2$', '$80\\text{ cm}^2$', '$120\\text{ cm}^2$', '$40\\sqrt{3}\\text{ cm}^2$'],
        correct: 2,
        feedback: `Az alapkerület $k_a = 3 \\cdot 4 = 12\\text{ cm}$, tehát $T_p = k_a \\cdot m = 12 \\cdot 10 = 120\\text{ cm}^2$.`,
      },
      {
        question: `Egy szabályos hatszög alapú egyenes hasáb alapéle $2\\text{ cm}$, magassága $5\\text{ cm}$. Mennyi a térfogata?`,
        options: ['$30\\sqrt{3}\\text{ cm}^3$', '$15\\sqrt{3}\\text{ cm}^3$', '$60\\text{ cm}^3$', '$10\\sqrt{3}\\text{ cm}^3$'],
        correct: 0,
        feedback: `$T_a = 6 \\cdot \\frac{2^2\\sqrt{3}}{4} = 6\\sqrt{3}\\text{ cm}^2$, így $V = T_a \\cdot m = 6\\sqrt{3} \\cdot 5 = 30\\sqrt{3}\\text{ cm}^3$.`,
      },
    ],
  },

  // ── 3. A forgáshenger fogalma, felszíne és térfogata ─────────
  { type: 'section', title: 'A forgáshenger fogalma, felszíne és térfogata' },
  {
    type: 'definition',
    term: 'Egyenes körhenger (forgáshenger) és tengelymetszet',
    body: `Az **egyenes körhenger (forgáshenger)** olyan forgástest, amely úgy keletkezik, hogy egy téglalapot az egyik oldala (mint **tengely**) körül $360^\\circ$-kal megforgatunk.
- A tengelyre merőleges oldal hossza az alapkör **$r$ sugara** (átmérője $d = 2r$), a tengely menti oldal a henger **$m$ magassága** (egyenlő az alkotó hosszával).
- **Tengelymetszet:** a henger tengelyén átmenő síkkal vett metszet, amely egy $2r$ és $m$ oldalú **téglalap** (területe $T_{\\text{tm}} = 2rm$). Ha $m = 2r$, a henger **egyenlő oldalú** (tengelymetszete négyzet).`,
  },
  {
    type: 'rule',
    title: 'Forgáshenger felszíne és térfogata',
    body: `Egy $r$ alapsugarú és $m$ magasságú forgáshenger alaplapjának területe $T_a = r^2\\pi$, kerülete $k_a = 2r\\pi$, ezért:
$$
T_p = 2r\\pi m, \\qquad A = 2T_a + T_p = 2r^2\\pi + 2r\\pi m = 2r\\pi(r + m),
$$
$$
V = T_a \\cdot m = r^2\\pi m.
$$
**Fontos arányosságok:**
- Ha a sugarat $k$-szorosára növeljük (változatlan $m$ mellett), a palást $k$-szorosára, a **térfogat $k^2$-szeresére** nő!
- Ha a magasságot $k$-szorosára növeljük (változatlan $r$ mellett), a palást és a térfogat is $k$-szorosára nő.
- Ha minden lineáris méretet ($r$-et és $m$-et is) $k$-szorosára növelünk (hasonló henger), a felszín $k^2$-szeresére, a térfogat $k^3$-szeresére nő.`,
  },
  {
    type: 'figure',
    figure: <CylinderAndNetFigure />,
    caption: 'Balra: a forgáshenger tengelye, sugara (r) és magassága (m). Jobbra: a kiterített hengerháló két r sugarú körből és egy 2rπ × m méretű palásttéglalapból áll.',
  },
  {
    type: 'tip',
    title: 'Sugár vagy átmérő? Mindig húzd alá a szövegben!',
    body: `Az érettségi feladatok több mint felében nem a sugarat, hanem az **átmérőt ($d$)** adják meg (pl. „$14\\text{ cm}$ átmérőjű konzervdoboz”). Az első sorod mindig legyen $r = d / 2$, mielőtt bármelyik képletbe behelyettesítenél!`,
  },

  // ── 4. Hasáb és henger testhálója, legrövidebb út ────────────
  { type: 'section', title: 'Hasáb és henger testhálója, legrövidebb út a paláston' },
  {
    type: 'rule',
    title: 'Kiterített palást és legrövidebb út a felszínen',
    body: `1. **Egyenes hasáb palástja** kiterítve egy $k_a$ alapú és $m$ magasságú **téglalap** (amely az oldallapokból áll össze).
2. **Forgáshenger palástja** kiterítve egy $2r\\pi$ széles és $m$ magas **téglalap**.
3. **Legrövidebb út a paláston (csiga-, fonal- vagy csíkozás-feladat):** Két pont között a test felszínén haladó legrövidebb utat úgy kapjuk meg, hogy a palástot (vagy az érintett lapokat) **kiterítjük a síkba**, és a két pontot egyenes szakasszal kötjük össze:
   - Ha a fonal pontosan **egyszer** kerüli meg a henger palástját alulról felfelé, a legrövidebb út a kiterített téglalap átlója:
   $$
   s = \\sqrt{(2r\\pi)^2 + m^2}.
   $$
   - Ha **$n$-szer** tekeredik körbe egyenletesen a paláston, az $n$-szeres kiterítés átlója:
   $$
   s_n = \\sqrt{(n \\cdot 2r\\pi)^2 + m^2}.
   $$`,
  },
  {
    type: 'figure',
    figure: <ShortestPathNetFigure />,
    caption: 'A henger palástján futó legrövidebb csavarvonal kiterítés után egyszerűen a 2rπ × m méretű téglalap átlója.',
  },
  {
    type: 'tip',
    title: 'Téglatestből hajtogatott palástnál kétféle henger is létezik!',
    body: `Ha egy $a \\times b$ méretű téglalap alakú papírlapból hengert hajtunk (összeragasztva két szemközti oldalát), két különböző hengert kaphatunk: az egyiknél $2r_1\\pi = a$ és $m_1 = b$, a másiknál $2r_2\\pi = b$ és $m_2 = a$. Mindig a **nagyobb alapkör-kerületű** (alacsonyabb, szélesebb) hengernek nagyobb a térfogata, mert $V \\propto r^2 m$, tehát a sugár négyzete erősebben számít!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy forgáshenger alapkörének átmérője $10\\text{ cm}$, magassága $8\\text{ cm}$. Mennyi a palást területe?`,
        options: ['$40\\pi\\text{ cm}^2$', '$80\\pi\\text{ cm}^2$', '$130\\pi\\text{ cm}^2$', '$200\\pi\\text{ cm}^2$'],
        correct: 1,
        feedback: `$d = 10\\text{ cm} \\implies r = 5\\text{ cm}$, tehát $T_p = 2r\\pi m = 2 \\cdot 5 \\cdot \\pi \\cdot 8 = 80\\pi\\text{ cm}^2$.`,
      },
      {
        question: `Egy $r = 3\\text{ cm}$ sugarú, $m = 8\\pi\\text{ cm}$ magas henger palástján egy fonal pontosan egyszer tekeredik körbe az alsó $A$ ponttól a pontosan fölötte lévő $B$ pontig. Mekkora a fonal legrövidebb hossza?`,
        options: ['$10\\pi\\text{ cm}$', '$14\\pi\\text{ cm}$', '$\\sqrt{73}\\pi\\text{ cm}$', '$6\\pi\\text{ cm}$'],
        correct: 0,
        feedback: `A kiterített palást alapja $2r\\pi = 6\\pi\\text{ cm}$, magassága $8\\pi\\text{ cm}$. Pitagorasz-tétellel: $s = \\sqrt{(6\\pi)^2 + (8\\pi)^2} = 10\\pi\\text{ cm}$.`,
      },
      {
        question: `Egy henger sugarát kétszeresére növeljük, a magasságát pedig felére csökkentjük. Hogyan változik a térfogata?`,
        options: ['Változatlan marad', 'Felére csökken', 'Kétszeresére nő', 'Négyszeresére nő'],
        correct: 2,
        feedback: `$V' = (2r)^2 \\pi \\cdot \\frac{m}{2} = 4r^2\\pi \\cdot \\frac{m}{2} = 2r^2\\pi m = 2V$, tehát kétszeresére nő.`,
      },
    ],
  },

  // ── 5. Űrtartalom, mértékegységek, tömeg–sűrűség–térfogat ────
  { type: 'section', title: 'Űrtartalom, mértékegység-átváltás és tömeg–sűrűség–térfogat' },
  {
    type: 'rule',
    title: 'Felszín-, térfogat- és űrtartalom-váltószámok',
    body: `A területnél a szomszédos mértékegységek váltószáma $10^2 = 100$, a **térfogatnál $10^3 = 1000$**:
$$
1\\text{ m}^3 = 1000\\text{ dm}^3 = 1\\,000\\,000\\text{ cm}^3, \\qquad 1\\text{ dm}^3 = 1000\\text{ cm}^3, \\qquad 1\\text{ cm}^3 = 1000\\text{ mm}^3.
$$
**Űrtartalom-egyenértékek (kötelező fejből tudni!):**
$$
1\\text{ dm}^3 = 1\\text{ liter (l)}, \\qquad 1\\text{ m}^3 = 1000\\text{ l} = 10\\text{ hl}, \\qquad 1\\text{ cm}^3 = 1\\text{ ml}, \\qquad 1\\text{ dl} = 100\\text{ cm}^3.
$$`,
  },
  {
    type: 'rule',
    title: 'Tömeg, sűrűség és térfogat kapcsolata',
    body: `Egy egynemű anyagból készült test tömege ($m_{\\text{tömeg}}$), sűrűsége ($\\rho$) és térfogata ($V$) közötti összefüggés:
$$
\\rho = \\frac{m_{\\text{tömeg}}}{V} \\quad \\Longleftrightarrow \\quad m_{\\text{tömeg}} = \\rho \\cdot V \\quad \\Longleftrightarrow \\quad V = \\frac{m_{\\text{tömeg}}}{\\rho}.
$$
**Mértékegység-párok (mindig egyeztesd a $V$ és a $\\rho$ egységét!):**
- Ha $\\rho$ egysége $\\text{g/cm}^3$, akkor $V$-t $\\text{cm}^3$-ben számold $\\implies$ a tömeg **grammban** ($\\text{g}$) adódik.
- Ha $\\rho$ egysége $\\text{kg/dm}^3$ (számértékben megegyezik a $\\text{g/cm}^3$-rel!), akkor $V$-t $\\text{dm}^3$-ben számold $\\implies$ a tömeg **kilogrammban** ($\\text{kg}$) adódik.
- Ha $\\rho$ egysége $\\text{kg/m}^3$, akkor $V$-t $\\text{m}^3$-ben számold ($1\\text{ g/cm}^3 = 1000\\text{ kg/m}^3$).`,
  },
  {
    type: 'tip',
    title: 'Aranyszabály literes feladatoknál: válts deciméterre már az elején!',
    body: `Ha a kérdés **literben** kéri a térfogatot, vagy $\\text{kg/dm}^3$-ben adja meg a sűrűséget, váltsd át a megadott hosszak mindegyikét **deciméterbe ($\\text{dm}$)** még a számolás előtt! Így a $V$ eredménye azonnal $\\text{dm}^3 = \\text{liter}$ lesz, és elkerülöd a $1000$-es váltási hibákat.`,
  },

  // ── 6. Nyitott tartályok, csövek, folyadékszint-emelkedés ────
  { type: 'section', title: 'Nyitott tartályok, csövek és folyadékszint-emelkedés' },
  {
    type: 'rule',
    title: 'Nyitott tartályok felszíne és üreges henger (cső)',
    body: `1. **Nyitott tetejű tartály / medence / doboz:** Csak **egy** alaplapja van (fedőlap nincs!), tehát:
$$
A_{\\text{nyitott hasáb}} = T_a + T_p, \\qquad A_{\\text{nyitott henger}} = r^2\\pi + 2r\\pi m.
$$
   *(Két végén nyitott cső külső palástja egyszerűen $T_p = 2R\\pi m$; teljes felszíne külső palást + belső palást + két körgyűrű.)*
2. **Üreges henger (cső) anyagtérfogata** ($R$ külső sugár, $r$ belső sugár, $d = R - r$ falvastagság, $m$ hossz):
$$
V_{\\text{cső}} = (R^2 - r^2)\\pi \\cdot m = (R - r)(R + r)\\pi m.
$$`,
  },
  {
    type: 'rule',
    title: 'Folyadékszint-emelkedés bemerített test hatására',
    body: `Ha egy $T_{\\text{edény}}$ belső alapterületű egyenes hasáb vagy henger alakú edényben lévő folyadékba **teljesen belemerítünk** egy $V_{\\text{test}}$ térfogatú testet (és a víz nem folyik ki), a megemelkedett folyadékoszlop térfogata megegyezik a bemerített test térfogatával:
$$
T_{\\text{edény}} \\cdot \\Delta h = V_{\\text{test}} \\quad \\Longrightarrow \\quad \\Delta h = \\frac{V_{\\text{test}}}{T_{\\text{edény}}}.
$$
Hengeres edény esetén $T_{\\text{edény}} = R^2\\pi$, téglatest alakú edénynél $T_{\\text{edény}} = a \\cdot b$.`,
  },
  {
    type: 'figure',
    figure: <HollowPipeAndWaterFigure />,
    caption: 'Balra: üreges henger (cső) körgyűrű keresztmetszete (R külső, r belső sugár). Jobbra: bemerített test hatására a vízszint Δh = V_test / T_edény értékkel emelkedik.',
  },
  {
    type: 'tip',
    title: 'Folyadékszint-feladatnál ellenőrizd, nem csordul-e túl!',
    body: `Ha a feladat megadja az edény teljes $H$ magasságát és a kezdeti $h_0$ vízszintet, a végén mindig vesd össze $h_0 + \\Delta h$-t $H$-val! Ha $h_0 + \\Delta h > H$, akkor a felesleges $(h_0 + \\Delta h - H) \\cdot T_{\\text{edény}}$ térfogatú víz kifolyik az edényből.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Hány liter víz fér el egy $50\\text{ cm} \\times 40\\text{ cm} \\times 30\\text{ cm}$ belső méretű akváriumban?`,
        options: ['$6\\text{ liter}$', '$60\\text{ liter}$', '$600\\text{ liter}$', '$6000\\text{ liter}$'],
        correct: 1,
        feedback: `Deciméterben: $5 \\cdot 4 \\cdot 3 = 60\\text{ dm}^3 = 60\\text{ liter}$.`,
      },
      {
        question: `Egy felül nyitott hengeres víztartály sugara $2\\text{ m}$, magassága $3\\text{ m}$. Mekkora a belső festendő felülete?`,
        options: ['$12\\pi\\text{ m}^2$', '$16\\pi\\text{ m}^2$', '$20\\pi\\text{ m}^2$', '$24\\pi\\text{ m}^2$'],
        correct: 1,
        feedback: `Nyitott henger: $A = r^2\\pi + 2r\\pi m = 4\\pi + 2 \\cdot 2 \\cdot 3\\pi = 4\\pi + 12\\pi = 16\\pi\\text{ m}^2$.`,
      },
      {
        question: `Egy $20\\text{ cm} \\times 25\\text{ cm}$ alapterületű téglatest alakú edényben lévő vízbe teljesen belemerítünk egy $10\\text{ cm}$ élű kockát. Hány centiméterrel emelkedik a vízszint?`,
        options: ['$1\\text{ cm}$', '$2\\text{ cm}$', '$2{,}5\\text{ cm}$', '$4\\text{ cm}$'],
        correct: 1,
        feedback: `$V_{\\text{kocka}} = 10^3 = 1000\\text{ cm}^3$, $T_{\\text{edény}} = 20 \\cdot 25 = 500\\text{ cm}^2$, így $\\Delta h = \\frac{1000}{500} = 2\\text{ cm}$.`,
      },
    ],
  },

  // ── 7. EMELT: Ferde hasáb és Cavalieri-elv ───────────────────
  { type: 'section', levels: EMELT, title: 'Ferde hasáb és a Cavalieri-elv' },
  {
    type: 'definition',
    levels: EMELT,
    term: 'Ferde hasáb és Cavalieri-elv',
    body: `- **Ferde hasáb:** olyan hasáb, amelynek oldalélei nem merőlegesek az alapsíkra. Oldallapjai paralelogrammák, és a hasáb $m$ magassága (a két alapsík távolsága) **kisebb**, mint a $b$ oldalél hossza.
- **Cavalieri-elv:** Ha két test két párhuzamos sík között helyezkedik el, és bármely velük párhuzamos sík a két testből **egyenlő területű síkidomokat** metsz ki, akkor a két test **térfogata egyenlő**.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Ferde hasáb térfogata és felszíne',
    body: `Ha a ferde hasáb alaplapjának területe $T_a$, oldaléle $b$, és az oldalél $\\alpha$ szöget zár be az alapsíkkal ($0^\\circ < \\alpha < 90^\\circ$), akkor a merőleges magasság:
$$
m = b \\cdot \\sin\\alpha, \\qquad V = T_a \\cdot m = T_a \\cdot b \\cdot \\sin\\alpha.
$$
A Cavalieri-elv közvetlen következménye, hogy a ferde hasáb térfogata **megegyezik** az azonos $T_a$ alapterületű és $m$ magasságú egyenes hasáb térfogatával (ugyanúgy, ahogy egy eltolt kártyapakli térfogata nem változik!).
- **Figyelem a felszínnél:** Ferde hasáb palástja **nem** $k_a \\cdot m$ és nem is feltétlenül $k_a \\cdot b$ — minden oldallap paralelogramma területét külön-külön kell kiszámítani (vagy az oldalélekre merőleges **normálmetszet** $k_\\perp$ kerületével: $T_p = k_\\perp \\cdot b$).`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <ObliquePrismCavalieriFigure />,
    caption: 'A ferde hasáb merőleges magassága m = b·sin α; a Cavalieri-elv szerint az azonos alapterületű és magasságú egyenes hasábbal egyenlő a térfogata.',
  },

  // ── 8. EMELT: Síkmetszetek hasábban és hengerben ─────────────
  { type: 'section', levels: EMELT, title: 'Síkmetszetek hasábban és hengerben' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Fontos síkmetszetek hasábban és hengerben',
    body: `1. **Henger tengellyel párhuzamos síkmetszete:** Ha a sík a henger tengelyétől $t$ ($0 \\le t < r$) távolságra van, a metszet egy $m$ magasságú és $h = 2\\sqrt{r^2 - t^2}$ szélességű **téglalap** (mert az alapkörben a $t$ távolságú húr hossza $2\\sqrt{r^2 - t^2}$).
2. **Henger ferde síkmetszete:** Az alapsíkkal $\\varphi$ ($0^\\circ < \\varphi < 90^\\circ$) szöget bezáró, csak a palástot metsző sík egy **ellipszist** metsz ki, amelynek kistengelye $2r$, nagytengelye $\\dfrac{2r}{\\cos\\varphi}$, területe pedig $T_{\\text{ellipszis}} = \\dfrac{r^2\\pi}{\\cos\\varphi}$.
3. **Kocka és téglatest síkmetszetei:**
   - **Átlósík-metszet:** Két szemközti párhuzamos élen átmenő sík téglalapot metsz ki (kockában oldalai $a$ és $a\\sqrt{2}$, területe $a^2\\sqrt{2}$).
   - **Ferde metszet:** Párhuzamos lapokat a metszősík mindig **párhuzamos szakaszokban** metsz! Három szomszédos él felezőpontján (vagy csúcsán) átmenő sík kockából szabályos háromszöget vagy **szabályos hatszöget** is kimetszhet.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Henger tengellyel párhuzamos metszeténél rajzolj felülnézetet!',
    body: `Minden olyan feladatnál, ahol egy hengerben tengellyel párhuzamos síkmetszet, húr vagy hengerbe írt hasáb szerepel, rajzold le külön a **felülnézeti alapkört**! Ebben egy egyszerű Pitagorasz-tétellel ($r^2 = t^2 + (h/2)^2$) azonnal megkapod a metszet szélességét vagy a tengelytől való távolságot.`,
  },

  // ── 9. EMELT: Összetett testek hasábbal és hengerrel ─────────
  { type: 'section', levels: EMELT, title: 'Összetett testek hasábbal és hengerrel' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Hengerbe írt és köré írt hasábok, kombinált testek',
    body: `Egy $r$ sugarú, $m$ magasságú hengerbe írt (azonos magasságú) szabályos hasáb alaplapja az alapkörbe írt szabályos sokszög:
- **Négyzet alapú hasáb a hengerben:** a négyzet átlója $2r \\implies a = r\\sqrt{2}$, $T_a = 2r^2$, térfogatarány $\\dfrac{V_{\\text{hasáb}}}{V_{\\text{henger}}} = \\dfrac{2}{\\pi} \\approx 63{,}7\\%$.
- **Szabályos háromszög alapú hasáb a hengerben:** $a = r\\sqrt{3}$, $T_a = \\dfrac{3\\sqrt{3}}{4}r^2$, térfogatarány $\\dfrac{3\\sqrt{3}}{4\\pi} \\approx 41{,}3\\%$.
- **Szabályos hatszög alapú hasáb a hengerben:** $a = r$, $T_a = \\dfrac{3\\sqrt{3}}{2}r^2$, térfogatarány $\\dfrac{3\\sqrt{3}}{2\\pi} \\approx 82{,}7\\%$.
- **Henger köré írt négyzet alapú hasáb:** $a = 2r$, $T_a = 4r^2$, a henger a hasáb térfogatának $\\dfrac{\\pi}{4} \\approx 78{,}5\\%$-át tölti ki.
- **Összetett testek (pl. téglatest + félhenger tető, vagy furattal ellátott hasáb):**
  - A **térfogatok** egyszerűen összeadódnak (hozzáépítésnél) vagy kivonódnak (kivágásnál/furatnál).
  - A **felszínnél** SOHA ne add össze vakon a két test teljes felszínét! Az **érintkező (belső) lapok eltűnnek**, furatnál pedig a belső palást **hozzáadódik** a felszínhez.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <InscribedPrismTopViewFigure />,
    caption: 'Felülnézetből azonnal leolvasható a hengerbe írt négyzet (a = r√2) és a szabályos hatszög (a = r) oldala az alapkör r sugarával kifejezve.',
  },

  // ── 10. EMELT: Szélsőérték-feladatok hasábbal és hengerrel ───
  { type: 'section', levels: EMELT, title: 'Szélsőérték-feladatok hasábbal és hengerrel' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Szélsőérték-feladatok megoldási menete és klasszikus eredmények',
    body: `**Általános stratégia (4 lépés):**
1. Válassz egyetlen független változót (pl. $r$ vagy $x$), és add meg az **értelmezési tartományát** (pl. $r > 0$, vagy $0 < x < a/2$).
2. A mellékfeltételből (adott térfogat $V$ vagy adott felszín $A$) fejezd ki a másik változót (pl. $m = \\dfrac{V}{r^2\\pi}$).
3. Írd fel a célfüggvényt egyetlen változóval, deriváld ($f'(x) = 0$), és oldd meg az egyenletet!
4. Igazold, hogy valóban minimum vagy maximum van ott (előjelváltás vagy $f''(x)$ előjele alapján)!

**Három klasszikus emelt szintű eredmény:**
1. **Zárt konzervdoboz (adott $V$ mellett minimális $A$):**
$$
A(r) = 2r^2\\pi + \\frac{2V}{r} \\implies A'(r) = 4r\\pi - \\frac{2V}{r^2} = 0 \\implies V = 2r^3\\pi \\implies m = 2r.
$$
   *(Az optimális zárt henger tengelymetszete **négyzet**!)*
2. **Felül nyitott hengeres tartály (adott $V$ mellett minimális $A$):**
$$
A(r) = r^2\\pi + \\frac{2V}{r} \\implies A'(r) = 2r\\pi - \\frac{2V}{r^2} = 0 \\implies V = r^3\\pi \\implies m = r.
$$
3. **Nyitott doboz $a \\times a$-s négyzet alakú lemezből ($x$ oldalú sarkok kivágásával):**
$$
V(x) = x(a - 2x)^2, \\quad 0 < x < \\frac{a}{2} \\implies V'(x) = (a - 2x)(a - 6x) = 0 \\implies x = \\frac{a}{6}.
$$`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <OptimalCanFigure />,
    caption: 'Adott V térfogatú zárt konzervdoboz felszíne akkor minimális, ha m = 2r (négyzetes tengelymetszet); ekkor A′(r) = 0.',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Ne hagyd ki a második deriváltat vagy a monotonitástáblázatot!',
    body: `Az emelt érettségin az $f'(x) = 0$ megoldása önmagában **nem teljes pontszám**! Mindig indokold meg 1–2 sorban, hogy miért minimumról vagy maximumról van szó — például a konzervdoboznál $A''(r) = 4\\pi + \\frac{4V}{r^3} > 0$ minden $r > 0$-ra, ezért biztosan globális minimum.`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Egy ferde hasáb alapterülete $24\\text{ cm}^2$, oldaléle $10\\text{ cm}$, amely $30^\\circ$-os szöget zár be az alapsíkkal. Mennyi a hasáb térfogata?`,
        options: ['$240\\text{ cm}^3$', '$120\\text{ cm}^3$', '$120\\sqrt{3}\\text{ cm}^3$', '$240\\sqrt{3}\\text{ cm}^3$'],
        correct: 1,
        feedback: `$m = b\\sin 30^\\circ = 10 \\cdot 0{,}5 = 5\\text{ cm}$, tehát $V = T_a \\cdot m = 24 \\cdot 5 = 120\\text{ cm}^3$.`,
      },
      {
        question: `Egy $r = 5\\text{ cm}$ sugarú, $10\\text{ cm}$ magas henger tengelyétől $3\\text{ cm}$ távolságra lévő, tengellyel párhuzamos síkmetszet mekkora területű téglalap?`,
        options: ['$40\\text{ cm}^2$', '$60\\text{ cm}^2$', '$80\\text{ cm}^2$', '$100\\text{ cm}^2$'],
        correct: 2,
        feedback: `A húr hossza $h = 2\\sqrt{5^2 - 3^2} = 2 \\cdot 4 = 8\\text{ cm}$, így a téglalap területe $8 \\cdot 10 = 80\\text{ cm}^2$.`,
      },
      {
        question: `Adott térfogatú, felül **nyitott** hengeres tartály felszíne milyen $m / r$ aránynál minimális?`,
        options: ['$m = 2r$', '$m = r$', '$m = \\frac{r}{2}$', '$m = \\pi r$'],
        correct: 1,
        feedback: `Nyitott hengernél $A(r) = r^2\\pi + \\frac{2V}{r}$, $A'(r) = 2r\\pi - \\frac{2V}{r^2} = 0 \\implies V = r^3\\pi \\implies m = r$.`,
      },
      {
        question: `Egy $18\\text{ cm} \\times 18\\text{ cm}$-es négyzet alakú karton négy sarkából mekkora $x$ oldalú négyzeteket kell kivágni, hogy a felhajtott nyitott doboz térfogata maximális legyen?`,
        options: ['$x = 2\\text{ cm}$', '$x = 3\\text{ cm}$', '$x = 4{,}5\\text{ cm}$', '$x = 6\\text{ cm}$'],
        correct: 1,
        feedback: `A klasszikus szabály szerint $x = \\frac{a}{6} = \\frac{18}{6} = 3\\text{ cm}$ (ellenőrizhető: $V(x) = x(18-2x)^2$ deriváltja $x=3$-nál nulla).`,
      },
    ],
  },

  // ── Összefoglalás ────────────────────────────────────────────
  {
    type: 'summary',
    levels: KOZEP,
    items: [
      '**Kocka és téglatest:** $A_{\\text{kocka}} = 6a^2$, $V = a^3$, $D = a\\sqrt{3}$; $A_{\\text{téglatest}} = 2(ab+bc+ac)$, $V = abc$, $D = \\sqrt{a^2+b^2+c^2}$.',
      '**Általános egyenes hasáb:** $T_p = k_a \\cdot m$, $A = 2T_a + T_p$, $V = T_a \\cdot m$.',
      '**Forgáshenger:** $T_p = 2r\\pi m$, $A = 2r^2\\pi + 2r\\pi m = 2r\\pi(r+m)$, $V = r^2\\pi m$; kiterített palástja $2r\\pi \\times m$-es téglalap.',
      '**Gyakorlati feladatok:** $1\\text{ dm}^3 = 1\\text{ l}$, $1\\text{ m}^3 = 1000\\text{ l}$, $1\\text{ cm}^3 = 1\\text{ ml}$; $m_{\\text{tömeg}} = \\rho \\cdot V$; nyitott tartályhoz csak $1$ alaplap tartozik; üreges cső $V = (R^2-r^2)\\pi m$; vízszint-emelkedés $\\Delta h = V_{\\text{test}} / T_{\\text{edény}}$.',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Középszint alapjai:** hasábok és hengerek felszíne, térfogata, testhálója, legrövidebb út a paláston ($\\sqrt{(n\\cdot 2r\\pi)^2 + m^2}$), űrtartalom, sűrűség, üreges cső és vízszint-emelkedés.',
      '**Ferde hasáb és Cavalieri-elv:** $V = T_a \\cdot m = T_a \\cdot b\\sin\\alpha$ (merőleges magassággal!); azonos $T_a$ és $m$ esetén a ferde és az egyenes hasáb térfogata egyenlő.',
      '**Síkmetszetek és összetett testek:** henger $t$ távolságú tengelypárhuzamos metszete $2\\sqrt{r^2-t^2} \\times m$; hengerbe írt négyzet ($a = r\\sqrt{2}$), szabályos háromszög ($a = r\\sqrt{3}$), szabályos hatszög ($a = r$); összetett testeknél a belső érintkező lapok kiesnek a felszínből.',
      `**Szélsőérték-feladatok:** mellékfeltételből egyváltozós célfüggvény, $f'(x) = 0$ + szélsőérték-igazolás ($f''$ vagy előjelváltás); zárt henger $m = 2r$, nyitott henger $m = r$, négyzetlemez-doboz $x = a/6$.`,
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Most nézd meg a **Kidolgozott feladatok** fülön a 11 lépésről lépésre megoldott példát, az 5 tipikus érettségi hibát és a 4 pontozott érettségi mintafeladatot!',
  },
];
