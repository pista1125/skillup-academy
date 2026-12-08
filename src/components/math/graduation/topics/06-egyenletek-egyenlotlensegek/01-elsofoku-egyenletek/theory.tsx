import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  BalanceScaleDiagram,
  EquivalentStepsFlow,
  InequalitySignFlipLine,
  IntervalNumberLine,
  MixtureBeakersDiagram,
  MotionDiagram,
  ParametricDecisionTree,
  WorkRateDiagram,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 6.1 Elsőfokú egyenletek, egyenlőtlenségek, szöveges feladatok – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const elsofokuEgyenletekTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `Középszinten az elsőfokú egyenletek és egyenlőtlenségek az **I. részben 2–4 pontos** alapfeladatként, a **II. részben pedig szöveges feladatok** (mozgás, keverés, munka, életkor, pénzügyi vagy geometriai összefüggések) gerinceként jelennek meg szinte minden érettségin. A pontszerzés kulcsa: magabiztos **mérlegelv** (zárójelek, törtek, előjelek), az **irányváltás** negatív szorzásnál egyenlőtlenségekben, a **megoldáshalmaz pontos felírása** (intervallum, számegyenes), valamint a **szöveges válasz ellenőrzése** a feladat eredeti szövegével.`,
    typicalTasks: [
      'Oldja meg a valós számok halmazán a $\\dfrac{2x - 1}{3} - \\dfrac{x + 2}{2} = 1$ egyenletet!',
      'Oldja meg a $3(2 - x) \\ge x + 14$ egyenlőtlenséget a valós számok halmazán, és adja meg a megoldáshalmazt intervallummal!',
      'Két város $240\\text{ km}$-re van egymástól. Egymással szemben indul egy $70\\text{ km/h}$ és egy $50\\text{ km/h}$ sebességű jármű. Hány óra múlva találkoznak?',
      'Hány gramm $30\\%$-os sóoldatot kell önteni $300\\text{ g}$ $10\\%$-os sóoldathoz, hogy $22\\%$-os oldatot kapjunk?',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a biztos egyenlet- és egyenlőtlenség-megoldás alapeszköz, amelyre **paraméteres elsőfokú egyenletek és egyenlőtlenségek** épülnek: meg kell tudnod vizsgálni, hogy egy $p$ paraméter mely értékeire van az egyenletnek **egyetlen megoldása**, **végtelen sok megoldása (azonosság)**, vagy **nincs megoldása (ellentmondás)**, illetve mikor pozitív, egész vagy adott intervallumba eső a gyök. A szöveges feladatok összetettebbek: többlépcsős **keveréses, mozgásos, munkavégzéses és feltételes (egyenlőtlenséges) modellezést** kérhetnek, ahol a reális tartományt és a kerekítési irányt is indokolni kell.`,
    typicalTasks: [
      'Oldja meg az $x$ ismeretlenre nézve a $(p - 2)x = p^2 - 4$ egyenletet a $p \\in \\mathbb{R}$ paraméter függvényében!',
      'Mely $a \\in \\mathbb{R}$ valós paraméterekre teljesül az $a(x - 1) > 2x + 3$ egyenlőtlenség minden $x > 5$ számra?',
      'Egy medencét két csap együtt $4$ óra alatt tölt meg. Ha az első csap $2$ óráig egyedül megy, majd a másodikat is megnyitják, akkor még $3$ óra kell a telítődéshez. Mennyi idő alatt töltené meg az egyes csap egyedül?',
      'Egy túrázó oda-vissza úton hegynek felfelé $3\\text{ km/h}$, lefelé $6\\text{ km/h}$ sebességgel halad. Milyen hosszú lehet a szakasz, ha a teljes út legfeljebb $5$ óráig tarthat?',
    ],
  },
  {
    type: 'text',
    body: `Az egyenlet a matematika egyik legerősebb eszköze: segítségével ismeretlen mennyiségeket tudunk kiszámítani úgy, hogy a róluk ismert kapcsolatokat **egyenlőség** alakjában írjuk fel. Az egyenlőtlenség ugyanezt teszi akkor, amikor nem pontos értéket, hanem **határokat, feltételeket** (legalább, legfeljebb, több, kevesebb) keresünk.`,
  },

  // ── 1. Mi az elsőfokú egyenlet, és mi a megoldáshalmaza? ──
  { type: 'section', title: 'Mi az elsőfokú egyenlet, és mi a megoldáshalmaza?' },
  {
    type: 'definition',
    term: 'Elsőfokú (lineáris) egyenlet',
    body: `**Egyismeretlenes elsőfokú egyenletnek** nevezzük az olyan egyenletet, amely ekvivalens átalakításokkal az

$$
ax + b = 0 \\qquad (a, b \\in \\mathbb{R},\\ a \\ne 0)
$$

alakra hozható. Az $x$ az **ismeretlen**, az $a$ az ismeretlen **együtthatója**, a $b$ pedig a **konstans tag**. Az egyenlet **gyökének (megoldásának)** nevezzük azt a számot, amelyet $x$ helyébe írva a két oldal értéke egyenlő lesz (igaz állítást kapunk).`,
  },
  {
    type: 'definition',
    term: 'Alaphalmaz és megoldáshalmaz',
    body: `Minden egyenletet egy adott **alaphalmazon** ($A$) oldunk meg — az érettségin ez szinte mindig a valós számok halmaza ($\\mathbb{R}$), de szöveges feladatokban lehet például a pozitív számok ($\\mathbb{R}^+$) vagy a természetes számok ($\\mathbb{N}$) halmaza.

A **megoldáshalmaz** ($M$) az alaphalmaz azon elemeinek halmaza, amelyek kielégítik az egyenletet. Egyetlen megoldás esetén $M = \\{x_0\\}$, megoldás hiányában $M = \\emptyset$.`,
  },
  {
    type: 'text',
    body: `Figyelj a különbségre: a $2x = 5$ egyenletnek a valós számok halmazán van megoldása ($x = 2{,}5$), de ha az alaphalmaz az egész számok halmaza ($\\mathbb{Z}$), akkor **nincs megoldása** ($M = \\emptyset$). Szöveges feladatokban ugyanez történik, ha például tanulók számára vagy megvásárolható darabszámra tört vagy negatív érték jön ki.`,
  },
  {
    type: 'tip',
    title: 'Mindig ellenőrizz az eredeti egyenletbe!',
    body: `A kapott $x$ értéket **az eredeti, még át nem alakított egyenlet** bal és jobb oldalába helyettesítsd be külön-külön! Ha a két oldal megegyezik, biztosan nem számoltál el előjelet vagy zárójelet. Az érettségin az ellenőrzés sokszor külön pontot nem ér, viszont egyetlen előjelhiba miatti 2–3 pontos veszteségtől ment meg.`,
  },

  // ── 2. A mérlegelv és az ekvivalens átalakítások ──
  { type: 'section', title: 'A mérlegelv és az ekvivalens átalakítások' },
  {
    type: 'text',
    body: `Az egyenletet úgy képzelheted el, mint egy **egyensúlyban lévő kétkarú mérleget**: a bal oldali serpenyőben a bal oldal, a jobb oldali serpenyőben a jobb oldal áll. Akkor marad meg az egyensúly — azaz akkor kapunk pontosan ugyanazzal a megoldáshalmazzal rendelkező (**ekvivalens**) egyenletet —, ha mindkét oldallal ugyanazt a megengedett műveletet végezzük el.`,
  },
  {
    type: 'figure',
    figure: <BalanceScaleDiagram />,
    caption: 'A mérlegelv szemléltetése a $2x + 3 = 11$ egyenleten: előbb mindkét oldalból kivonunk $3$-at, majd osztunk $2$-vel.',
  },
  {
    type: 'rule',
    title: 'Ekvivalens átalakítások egyenleteknél',
    body: `Egy egyenlet megoldáshalmaza **nem változik**, ha:
1. Mindkét oldalához **hozzáadjuk ugyanazt** a számot vagy kifejezést (illetve kivonunk ugyanannyit) — a gyakorlatban ez az „átvitel a másik oldalra **ellentétes előjellel**”.
2. Mindkét oldalát **megszorozzuk vagy elosztjuk ugyanazzal a nem nulla** ($c \\ne 0$) számmal.
3. Az egyik vagy mindkét oldalon **azonos átalakítást** végzünk (zárójelbontás, összevonás, szorzattá alakítás).

**Tilos:** $0$-val szorozni (ekkor mindenből $0 = 0$ lesz, hamis gyökök lépnek be) vagy $0$-val osztani!`,
  },
  {
    type: 'figure',
    figure: <EquivalentStepsFlow />,
    caption: 'A négy lépéses biztos sorrend: előbb egyszerűsítünk (törtek, zárójelek, összevonás), aztán rendezünk és osztunk.',
  },
  {
    type: 'tip',
    title: 'Melyik oldalra rendezd az x-eket?',
    body: `Mindegy, hogy a bal vagy a jobb oldalra gyűjtöd az $x$-es tagokat! Ha például $2x + 7 = 5x - 8$ az egyenlet, célszerű a $2x$-et jobbra vinni ($15 = 3x \\Rightarrow x = 5$), így elkerülöd a negatív együtthatót és az előjelhibát.`,
  },

  // ── 3. Zárójelek felbontása és törtek eltüntetése ──
  { type: 'section', title: 'Zárójelek felbontása és törtek eltüntetése' },
  {
    type: 'text',
    body: `Az érettségi elsőfokú egyenleteiben szinte mindig vannak **zárójelek** vagy **számnevezős törtek**. A két leggyakoribb hibalehetőség a zárójel (vagy törtvonal!) előtti mínuszjel, illetve az, hogy a közös nevezővel való szorzáskor egy egész számot elfelejtünk megszorozni.`,
  },
  {
    type: 'rule',
    title: 'Zárójelek és törtvonal előtti mínuszjel',
    body: `- **Szorzószám zárójel előtt:** minden belső tagot megszorzunk vele: $-3(2x - 5) = -6x + 15$.
- **Mínuszjel zárójel előtt:** minden belső tag előjele megfordul: $-(4x - 7) = -4x + 7$.
- **Mínuszjel törtvonal előtt:** a törtvonal **láthatatlan zárójelként** fogja össze a teljes számlálót! Ezért a közös nevezővel való szorzás után **mindig írd ki a zárójelet**:

$$
-\\frac{x - 3}{2} \\xrightarrow{\\cdot 2} -(x - 3) = -x + 3.
$$`,
  },
  {
    type: 'rule',
    title: 'Törtek eltüntetése közös nevezővel',
    body: `Ha az egyenletben számnevezős törtek szerepelnek, szorozd meg az egyenlet **MINDEN egyes tagját** (az egész számokat és a különálló $x$-eket is!) a nevezők legkisebb közös többszörösével!

Például a $\\dfrac{x - 1}{3} - \\dfrac{x + 2}{4} = 2$ egyenletnél a közös nevező $12$:

$$
4(x - 1) - 3(x + 2) = 2 \\cdot 12 = 24.
$$

Ezzel egyetlen lépésben eltűnik minden tört, és sima egész együtthatós egyenletet kapsz.`,
  },
  {
    type: 'tip',
    title: 'Tizedes törtek eltüntetése 10-zel vagy 100-zal',
    body: `Ha az egyenletben tizedes törtek állnak (például $0{,}25x + 1{,}5 = 0{,}4x - 0{,}3$, ami keveréses és pénzügyi feladatokban nagyon gyakori), szorozd meg mindkét oldalt $10$-zel vagy $100$-zal ($25x + 150 = 40x - 30$)! Így sokkal kisebb a számolási hiba esélye.`,
  },

  // ── 4. Különleges esetek: azonosság és ellentmondás ──
  { type: 'section', title: 'Különleges esetek: azonosság és ellentmondás' },
  {
    type: 'text',
    body: `Előfordulhat, hogy az összevonás és rendezés után az $x$-es tagok **teljesen kiesnek**, vagyis az egyenlet $0 \\cdot x = c$ alakra redukálódik. Ilyenkor nem hibáztál — két speciális eset valamelyikébe jutottál!`,
  },
  {
    type: 'rule',
    title: 'A 0 · x = c típusú egyenlet két esete',
    body: `1. **Azonosság ($0 \\cdot x = 0$, pl. $5 = 5$):** bármely valós számot írunk $x$ helyébe, a bal oldal $0$, a jobb oldal $0$, tehát az egyenlőség **mindig igaz**. A megoldáshalmaz az egész alaphalmaz: $M = \\mathbb{R}$.
2. **Ellentmondás ($0 \\cdot x = c$, ahol $c \\ne 0$, pl. $0 = 7$ vagy $2 = -3$):** bármely számot írunk $x$ helyébe, $0$-t kapunk a bal oldalon, ami nem egyenlő $c$-vel, tehát az egyenlőség **soha nem igaz**. Nincs megoldás: $M = \\emptyset$.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Mi a $3(x - 2) = 3x - 6$ egyenlet megoldáshalmaza a valós számok halmazán?',
        options: ['$M = \\{0\\}$', '$M = \\{2\\}$', '$M = \\mathbb{R}$ (minden valós szám)', '$M = \\emptyset$ (nincs megoldás)'],
        correct: 2,
        feedback: 'Zárójelbontás után $3x - 6 = 3x - 6 \\Rightarrow 0 \\cdot x = 0$, ami minden valós $x$-re igaz (azonosság).',
      },
      {
        question: 'Mi a $2(x + 1) - 2x = 5$ egyenlet megoldáshalmaza $\\mathbb{R}$-en?',
        options: ['$M = \\emptyset$', '$M = \\mathbb{R}$', '$M = \\{1{,}5\\}$', '$M = \\{0\\}$'],
        correct: 0,
        feedback: '$2x + 2 - 2x = 5 \\Rightarrow 2 = 5$, ami ellentmondás, így nincs megoldás ($M = \\emptyset$).',
      },
      {
        question: 'Mivel szorozzuk meg a $\\dfrac{x}{2} - \\dfrac{x - 1}{3} = 1$ egyenletet a törtek eltüntetéséhez, és mi lesz a jobb oldal?',
        options: ['$6$-tal, a jobb oldal $1$ marad', '$6$-tal, a jobb oldal $6$ lesz', '$5$-tel, a jobb oldal $5$ lesz', '$3$-mal, a jobb oldal $3$ lesz'],
        correct: 1,
        feedback: 'A $2$ és $3$ legkisebb közös többszöröse $6$, és az egyenlet **minden** tagját szorozni kell vele, így a jobb oldal $1 \\cdot 6 = 6$.',
      },
    ],
  },

  // ── 5. Elsőfokú egyenlőtlenségek és az irányváltás szabálya ──
  { type: 'section', title: 'Elsőfokú egyenlőtlenségek és az irányváltás szabálya' },
  {
    type: 'definition',
    term: 'Elsőfokú egyenlőtlenség',
    body: `**Elsőfokú egyenlőtlenségnek** nevezzük az $ax + b < 0$, $ax + b \\le 0$, $ax + b > 0$ vagy $ax + b \\ge 0$ ($a \\ne 0$) alakra hozható egyenlőtlenségeket. A megoldása általában nem egyetlen szám, hanem egy **számtartomány (félegyenes / intervallum)**.`,
  },
  {
    type: 'text',
    body: `Az egyenlőtlenségek megoldása majdnem pontosan úgy működik, mint az egyenleteké — **egyetlen, létfontosságú különbséggel**: ha mindkét oldalt **negatív számmal szorozzuk vagy osztjuk**, a relációjel **megfordul**! Miért? Mert a negatív szorzás tükrözi a számegyenest a $0$-ra, és a tükrözés megcseréli a „balra” és „jobbra” irányt.`,
  },
  {
    type: 'figure',
    figure: <InequalitySignFlipLine />,
    caption: 'A $2 < 5$ igaz állítást $(-1)$-gyel szorozva $-2 > -5$ lesz: a negatív szorzás megfordítja a sorrendet a számegyenesen.',
  },
  {
    type: 'rule',
    title: 'Ekvivalens átalakítások egyenlőtlenségeknél',
    body: `1. **Összeadás / kivonás:** bármely valós szám (pozitív vagy negatív!) hozzáadása vagy kivonása **NEM** változtatja meg a relációjel irányát.
2. **Szorzás / osztás POZITÍV számmal ($c > 0$):** a relációjel **változatlan marad**.
3. **Szorzás / osztás NEGATÍV számmal ($c < 0$):** a relációjel **MEGFORDUL** ($<$ helyett $>$, $\\le$ helyett $\\ge$, és fordítva)!
4. **Oldalak felcserélése:** ha a bal és jobb oldalt megcseréled, a nyitott szája ugyanarra a nagyobb oldalra nézzen: $5 > x \\iff x < 5$.`,
  },
  {
    type: 'tip',
    title: 'Így kerüld el a negatívval való osztást!',
    body: `Ha például $3x - 4 < 5x + 2$ az egyenlőtlenség, vidd az $x$-eket a jobb oldalra, ahol pozitív lesz az együttható: $-6 < 2x \\Rightarrow -3 < x$, vagyis $x > -3$. Így egyáltalán nem kellett negatív számmal osztanod — és egy pillanat alatt leellenőrizheted egy próbaszámmal (pl. $x = 0$: $-4 < 2$, igaz!).`,
  },

  // ── 6. Intervallumok és a megoldáshalmaz ábrázolása ──
  { type: 'section', title: 'Intervallumok és a megoldáshalmaz ábrázolása' },
  {
    type: 'text',
    body: `Az érettségin az egyenlőtlenségek megoldáshalmazát gyakran **számegyenesen** vagy **intervallum-jelöléssel** kérik. Fontos, hogy ne keverd össze a nyitott és zárt végpontokat: a szigorú ($<$, $>$) jelekhez **üres karika** és kifelé néző zárójel (vagy kerek zárójel), a megengedő ($\\le$, $\\ge$) jelekhez **teli karika** és befelé néző szögletes zárójel tartozik.`,
  },
  {
    type: 'figure',
    figure: <IntervalNumberLine />,
    caption: 'A négy leggyakoribb intervallumtípus számegyenesen és magyar érettségin használt intervallum-jelöléssel.',
  },
  {
    type: 'rule',
    title: 'Intervallum-jelölések és kettős egyenlőtlenségek',
    body: `- **Nyitott végpont** ($<$, $>$): a végpont **nem** tartozik bele → üres karika, ` + '`]`' + ` / ` + '`[`' + ` kifelé (vagy kerek zárójel ` + '`(`' + ` / ` + '`)`' + `): $x < 3 \\iff x \\in ]-\\infty;\\ 3[$.
- **Zárt végpont** ($\\le$, $\\ge$): a végpont **bele** tartozik → teli karika, szögletes zárójel befelé: $x \\ge -2 \\iff x \\in [-2;\\ +\\infty[$.
- A $-\\infty$ és $+\\infty$ mellett a zárójel **mindig nyitott**!
- **Kettős egyenlőtlenség** (pl. $-3 \\le 2x - 1 < 7$): ugyanazt a műveletet egyszerre **mindhárom részre** elvégezheted! Itt $+1$: $-2 \\le 2x < 8$, majd $: 2$: $-1 \\le x < 4$, vagyis $x \\in [-1;\\ 4[$.`,
  },
  {
    type: 'tip',
    title: 'Számolj próbaszámmal a megoldáshalmaz ellenőrzéséhez!',
    body: `Miután megkaptad például az $x \\ge -2$ megoldást, válassz egy kényelmes számot a tartományból (pl. $x = 0$) és egyet rajta kívül (pl. $x = -3$), és helyettesítsd be az eredeti egyenlőtlenségbe! Az elsőnek igazat, a másodiknak hamisat kell adnia — ezzel 100%-osan kiszűröd az iránytévesztést.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Mi a $-3x \\le 12$ egyenlőtlenség megoldáshalmaza a valós számok halmazán?',
        options: ['$x \\le -4$', '$x \\ge -4$', '$x \\le 4$', '$x \\ge 4$'],
        correct: 1,
        feedback: 'Negatív számmal ($-3$) osztunk, ezért a $\\le$ jel $\\ge$-re fordul: $x \\ge \\frac{12}{-3} = -4$.',
      },
      {
        question: 'Melyik intervallum felel meg a $-2 < x \\le 5$ kettős egyenlőtlenségnek?',
        options: ['$[-2;\\ 5]$', '$]-2;\\ 5[$', '$]-2;\\ 5]$', '$[-2;\\ 5[$'],
        correct: 2,
        feedback: 'A $-2$ szigorú ($<$, nyitott: $]$), az $5$ megengedő ($\\le$, zárt: $]$), tehát $x \\in ]-2;\\ 5]$.',
      },
      {
        question: 'Hány pozitív egész szám elégíti ki a $4 - 2x > -3$ egyenlőtlenséget?',
        options: ['$2$', '$3$', '$4$', 'Végtelen sok'],
        correct: 1,
        feedback: '$-2x > -7 \\Rightarrow x < 3{,}5$. A pozitív egész megoldások: $1, 2, 3$, vagyis $3$ darab.',
      },
    ],
  },

  // ── 7. Szöveges feladatok: a modellezés öt lépése és az életkoros feladatok ──
  { type: 'section', title: 'Szöveges feladatok: a modellezés öt lépése és az életkoros feladatok' },
  {
    type: 'text',
    body: `A szöveges feladatoknál nem az egyenlet megoldása a nehéz, hanem a **szöveg lefordítása a matematika nyelvére**. Ha szisztematikusan, mindig ugyanazzal az öt lépéssel dolgozol, a legbonyolultabb érettségi szöveges feladat is átláthatóvá válik.`,
  },
  {
    type: 'rule',
    title: 'A szöveges feladatok 5 lépéses receptje',
    body: `1. **Ismeretlen választása ($x$):** írd le szóban, pontos mértékegységgel, mit jelöl $x$ (gyakran a kisebb mennyiséget vagy magát a kérdezett értéket érdemes választani).
2. **Többi mennyiség kifejezése $x$-szel:** készíts rövid táblázatot (pl. „most” / „5 év múlva”, vagy „1. oldat” / „2. oldat”).
3. **Egyenlet (vagy egyenlőtlenség) felírása:** keresd meg a szövegben az **egyenlőséget kifejező mondatot** (pl. „összesen”, „kétszer annyi”, „ugyanannyi idő alatt”, „$15$-tel több”).
4. **Megoldás:** oldd meg az egyenletet.
5. **Szöveges ellenőrzés és válasz:** ellenőrizd a kapott számot az **eredeti szöveggel** (nem csak a felírt egyenlettel!), és fogalmazz meg teljes, mértékegységes választ!`,
  },
  {
    type: 'rule',
    title: 'Életkoros feladatok aranyszabálya',
    body: `Az életkoros feladatokban két dologra figyelj:
- **Mindenki ugyanannyit öregszik:** $k$ év múlva minden szereplő életkora $+k$-val nő, $k$ évvel ezelőtt $-k$-val volt kevesebb.
- **A korkülönbség állandó:** két ember életkorának különbsége az idő múlásával sosem változik!

Táblázattal (oszlopok: **Most** és **k év múlva / ezelőtt**) szinte lehetetlen elrontani.`,
  },
  {
    type: 'tip',
    title: 'Számjegyes és arányos szöveges feladatok trükkje',
    body: `- **Kétjegyű szám:** ha a tízesek helyén $a$, az egyesekén $b$ áll, a szám értéke **$10a + b$** (nem $a + b$!), a megfordított számé pedig $10b + a$.
- **Arány ($3 : 5$):** ne törtekkel bajlódj! Jelöld a két mennyiséget **$3x$-szel és $5x$-szel** — azonnal eltűnnek a törtek.`,
  },

  // ── 8. Mozgásos feladatok: egyenletes haladás, találkozás, utolérés ──
  { type: 'section', title: 'Mozgásos feladatok: egyenletes haladás, találkozás, utolérés' },
  {
    type: 'rule',
    title: 'Az egyenletes mozgás alapösszefüggése és mértékegységek',
    body: `Egyenletes mozgásnál a megtett út ($s$), a sebesség ($v$) és az idő ($t$) kapcsolata:

$$
s = v \\cdot t, \\qquad v = \\frac{s}{t}, \\qquad t = \\frac{s}{v}.
$$

**Mértékegység-figyelem:** ha a sebesség $\\text{km/h}$-ban van, az időt **órában**, az utat **kilométerben** kell kifejezni! Például $20\\text{ perc} = \\dfrac{20}{60}\\text{ óra} = \\dfrac{1}{3}\\text{ óra}$, $45\\text{ perc} = \\dfrac{3}{4}\\text{ óra} = 0{,}75\\text{ óra}$.`,
  },
  {
    type: 'figure',
    figure: <MotionDiagram />,
    caption: 'Szemben induló járműveknél a megtett utak összege adja a városok távolságát: $s_1 + s_2 = s$.',
  },
  {
    type: 'rule',
    title: 'A mozgásos feladatok három alaptípusa',
    body: `1. **Egymással szemben indulnak ($d$ távolságról):** a találkozásig megtett utak **összege** egyenlő a kezdeti távolsággal: $s_1 + s_2 = d$.
2. **Utolérés (egy irányba indulnak, $d$ előnnyel):** a gyorsabb jármű pontosan $d$-vel több utat tesz meg, mint a lassabb: $s_{\\text{gyors}} - s_{\\text{lassú}} = d$ (vagy ha azonos helyről indulnak, de különböző időpontban: az utak egyenlők, $s_1 = s_2$, viszont a korábban induló több ideig megy: $t_1 = t_2 + \\Delta t$).
3. **Oda-vissza út különböző sebességgel:** ha oda $v_1$, vissza $v_2$ sebességgel teszi meg ugyanazt az $s$ utat, az összidő $t = \\dfrac{s}{v_1} + \\dfrac{s}{v_2}$. Az átlagsebesség **NEM** $\\dfrac{v_1 + v_2}{2}$, hanem $\\dfrac{2s}{t} = \\dfrac{2v_1 v_2}{v_1 + v_2}$ (harmonikus közép)!`,
  },

  // ── 9. Keveréses és munkavégzéses feladatok ──
  { type: 'section', title: 'Keveréses és munkavégzéses feladatok' },
  {
    type: 'text',
    body: `A keveréses (oldatos, ötvözetes, árkeveréses) és a munkavégzéses (csapos, közös munkás) feladatok az érettségi klasszikusai. Mindkettőnek van egyetlen, univerzális alapegyenlete, amely minden változatot megold.`,
  },
  {
    type: 'figure',
    figure: <MixtureBeakersDiagram />,
    caption: 'Keverésnél mind a teljes tömeg ($m_1 + m_2$), mind az oldott anyag mennyisége ($m_1 c_1 + m_2 c_2$) megmarad.',
  },
  {
    type: 'rule',
    title: 'Keveréses feladatok alapegyenlete',
    body: `Minden keverés alapja az **oldott anyag (vagy érték) megmaradása**:

$$
m_1 \\cdot c_1 + m_2 \\cdot c_2 = (m_1 + m_2) \\cdot c,
$$

ahol $m_1, m_2$ az összekevert tömegek, $c_1, c_2, c$ pedig a töménységek (mind százalékban, vagy mind tizedes törtben — csak következetesen!).

**Speciális anyagok, amiket sokan elrontanak:**
- **Tiszta víz hozzáadása (hígítás):** töménysége **$0\\%$**!
- **Víz elpárologtatása (besűrítés):** mínuszjellel szerepel ($m_2$ negatív), és töménysége **$0\\%$**!
- **Tiszta oldott anyag (pl. tiszta só, tiszta alkohol) hozzáadása:** töménysége **$100\\%$**!`,
  },
  {
    type: 'figure',
    figure: <WorkRateDiagram />,
    caption: 'Munkavégzésnél az 1 óra (1 nap) alatt elvégzett részmunkák adódnak össze, nem a teljes idők!',
  },
  {
    type: 'rule',
    title: 'Munkavégzéses feladatok alapegyenlete',
    body: `Ha az egész munkát $1$-nek tekintjük, és az első szereplő egyedül $t_1$, a második egyedül $t_2$ idő alatt végezné el, akkor **1 időegység alatt** $\\dfrac{1}{t_1}$, illetve $\\dfrac{1}{t_2}$ részét végzik el.

- Ha **együtt** dolgoznak $t$ ideig a teljes munkáért:
$$
\\frac{t}{t_1} + \\frac{t}{t_2} = 1 \\qquad \\Longleftrightarrow \\qquad \\frac{1}{t_1} + \\frac{1}{t_2} = \\frac{1}{t}.
$$
- Ha az egyikük $a$ ideig, a másikuk $b$ ideig dolgozik (különböző ideig!), akkor egyszerűen az elvégzett részmunkák összege $1$:
$$
\\frac{a}{t_1} + \\frac{b}{t_2} = 1.
$$
- **Lefolyó csap (ürítés):** negatív előjellel szerepel ($-\\dfrac{t}{t_{\\text{lefolyó}}}$)!`,
  },
  {
    type: 'tip',
    title: 'Gyors realitáskontroll keverésnél és munkánál',
    body: `- **Keverés:** a kapott keverék töménysége **mindig** a két kiinduló töménység **közé** esik! Ha több van a töményebből, a keverék közelebb lesz a magasabb százalékhoz.
- **Közös munka:** két együtt dolgozó munkás vagy csap **mindig gyorsabban** végez, mint a gyorsabbik egyedül ($t < \\min(t_1, t_2)$)! Ha nagyobb időt kaptál, biztosan az időket adtad össze a sebességek helyett.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Ha $200\\text{ g}$ $15\\%$-os sóoldathoz $100\\text{ g}$ tiszta vizet öntünk, mennyi lesz az oldott só tömege a keverékben?',
        options: ['$15\\text{ g}$', '$30\\text{ g}$', '$45\\text{ g}$', '$130\\text{ g}$'],
        correct: 1,
        feedback: 'A tiszta vízben $0\\text{ g}$ só van, így az oldott só tömege változatlanul $200 \\cdot 0{,}15 = 30\\text{ g}$ (a töménység pedig $\\frac{30}{300} = 10\\%$ lesz).',
      },
      {
        question: 'Egy csap $3$ óra alatt, egy másik $6$ óra alatt tölt meg egy medencét. Hány óra alatt töltik meg együtt?',
        options: ['$4{,}5$ óra', '$9$ óra', '$2$ óra', '$1{,}5$ óra'],
        correct: 2,
        feedback: '$\\frac{1}{3} + \\frac{1}{6} = \\frac{3}{6} = \\frac{1}{2} = \\frac{1}{t} \\Rightarrow t = 2$ óra.',
      },
      {
        question: 'Két autó $180\\text{ km}$-re van egymástól és egyszerre indul egymással szemben $50\\text{ km/h}$ és $40\\text{ km/h}$ sebességgel. Hány óra múlva találkoznak?',
        options: ['$2$ óra', '$1{,}5$ óra', '$3$ óra', '$2{,}5$ óra'],
        correct: 0,
        feedback: 'Együtt $50 + 40 = 90\\text{ km/h}$-val közelednek, tehát $t = \\frac{180}{90} = 2$ óra múlva találkoznak.',
      },
    ],
  },

  // ── 10. Paraméteres elsőfokú egyenletek és egyenlőtlenségek (EMELT) ──
  { type: 'section', levels: EMELT, title: 'Paraméteres elsőfokú egyenletek és egyenlőtlenségek' },
  {
    type: 'definition',
    levels: EMELT,
    term: 'Paraméteres egyenlet és esetszétválasztás',
    body: `**Paraméteres egyenletben** az $x$ ismeretlen mellett egy vagy több, számot helyettesítő betű — úgynevezett **paraméter** (pl. $p, a, m, k$) — is szerepel. A feladat célja nem egyetlen szám megkeresése, hanem annak megadása, hogy **a paraméter minden lehetséges értékére** mi az $x$ megoldáshalmaza.`,
  },
  {
    type: 'text',
    levels: EMELT,
    body: `Az elsőfokú paraméteres egyenlet megoldása mindig ugyanazzal a lépéssel kezdődik: rendezzük **$A(p) \\cdot x = B(p)$** alakra, ahol az $x$ együtthatója $A(p)$, a jobb oldal pedig $B(p)$. **SOHA ne ossz $A(p)$-vel addig, amíg meg nem vizsgáltad, mikor lehet $A(p) = 0$!**`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <ParametricDecisionTree />,
    caption: 'Az $a \\cdot x = b$ egyenlet teljes esetszétválasztási fája: minden paraméteres vizsgálat erre a három ágra vezethető vissza.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Paraméteres elsőfokú egyenlet megoldásának menete',
    body: `1. **Rendezés:** hozd az egyenletet $A(p) \\cdot x = B(p)$ alakra (emeld ki az $x$-et!).
2. **Kritikus paraméterértékek:** keresd meg, mikor $A(p) = 0$.
3. **1. eset ($A(p) \\ne 0$):** szabad osztani $A(p)$-vel, **egyetlen megoldás** van: $x = \\dfrac{B(p)}{A(p)}$ (ha lehet, egyszerűsíts!).
4. **2. eset ($A(p) = 0$):** helyettesítsd be az adott $p$ értéket az $A(p) \\cdot x = B(p)$ egyenletbe!
   - Ha $0 \\cdot x = 0$ adódik: **végtelen sok megoldás** ($M = \\mathbb{R}$, azonosság).
   - Ha $0 \\cdot x = c$ ($c \\ne 0$) adódik: **nincs megoldás** ($M = \\emptyset$, ellentmondás).`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Paraméteres elsőfokú egyenlőtlenség: három eset!',
    body: `Az $A(p) \\cdot x > B(p)$ (vagy $\\ge, <, \\le$) egyenlőtlenségnél az $A(p)$ **előjele** is számít, ezért **három** esetet kell szétválasztani:
1. **$A(p) > 0$:** osztásnál a relációjel **marad**: $x > \\dfrac{B(p)}{A(p)}$.
2. **$A(p) < 0$:** osztásnál a relációjel **megfordul**: $x < \\dfrac{B(p)}{A(p)}$.
3. **$A(p) = 0$:** behelyettesítéssel kapunk egy $0 > B(p)$ típusú szám-egyenlőtlenséget — ha ez igaz, $M = \\mathbb{R}$; ha hamis, $M = \\emptyset$.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Feltételes paraméteres kérdések (pozitív gyök, egész gyök)',
    body: `Ha a feladat azt kérdezi, hogy „mely $p$ értékekre **pozitív** a megoldás?”, akkor az $A(p) \\ne 0$ feltétel mellett fel kell írnod a $\\dfrac{B(p)}{A(p)} > 0$ törtes egyenlőtlenséget! Ha pedig „mely egész $p$-kre **egész szám** a gyök?”, alakítsd a törtet polinomosztással vagy szétbontással $q + \\dfrac{r}{A(p)}$ alakra, és vizsgáld meg $r$ osztóit!`,
  },

  // ── 11. Összetett modellezési feladatok és feltételes vizsgálatok (EMELT) ──
  { type: 'section', levels: EMELT, title: 'Összetett modellezési feladatok és feltételes vizsgálatok' },
  {
    type: 'text',
    levels: EMELT,
    body: `Emelt szinten a szöveges feladatok gyakran több témát kombinálnak, vagy **egyenlőtlenség-feltétellel** (optimalizálás, határérték, minimum/maximum egész szám) zárulnak. Ilyenkor a matematikai megoldás után a **valós kontextus korlátait** (nemnegativitás, egész szám, kapacitáskorlát) is érvényesíteni kell.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Összetett modellezési stratégiák emelt szinten',
    body: `- **Többlépcsős keverés / leöntés:** ha egy oldatból elveszünk valamennyit, a maradék töménysége változatlan marad, csak a tömege csökken; az újabb hozzáöntésnél mindig az **aktuális** tömeggel és töménységgel számolj!
- **Szakaszos mozgás / munkavégzés:** bontsd fel a folyamatot **időszakaszokra** (pl. „először csak az A csap megy $2$ órán át, majd mindkettő együtt $t$ órán át”), és minden szakaszban írd fel a megtett utat / elvégzett munkarészt!
- **Diszkrét (egész számos) optimalizálás:** ha például egy költség- vagy pontszám-egyenlőtlenségből $n \\ge 14{,}2$ adódik, a legkisebb megfelelő egész szám $n = 15$ (felfelé kerekítés!); ha $n \\le 14{,}8$, a legnagyobb megfelelő egész $n = 14$ (lefelé kerekítés!).`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Ne feledd a szöveg rejtett feltételeit!',
    body: `Ha például keverésnél $x$ gramm oldatot öntesz egy $1000\\text{ g}$-os edénybe, amelyben már $400\\text{ g}$ folyadék van, akkor a rejtett korlát $0 \\le x \\le 600$. Egyenlőtlenséges feladatoknál a végső intervallumot **metszd el** a feladat értelmezési korlátaival!`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'Mely $p$ valós számra **nincs megoldása** a $(p - 3)x = 2p - 6$ egyenletnek?',
        options: ['$p = 3$', '$p = 0$', 'Egyetlen $p$-re sem (minden $p$-re van megoldása)', '$p = -3$'],
        correct: 2,
        feedback: 'Ha $p = 3$, akkor $0 \\cdot x = 0$ adódik, aminek végtelen sok megoldása van ($M = \\mathbb{R}$); ha $p \\ne 3$, akkor $x = 2$. Tehát minden $p$-re van megoldása!',
      },
      {
        question: 'Mely $a$ paraméterre lesz **ellentmondás** az $(a^2 - 4)x = a + 2$ egyenlet?',
        options: ['$a = 2$', '$a = -2$', '$a = 2$ és $a = -2$ is', '$a = 0$'],
        correct: 0,
        feedback: '$a^2 - 4 = 0 \\iff a = 2$ vagy $a = -2$. Ha $a = -2$: $0 \\cdot x = 0$ (azonosság). Ha $a = 2$: $0 \\cdot x = 4$ (ellentmondás, nincs megoldás).',
      },
      {
        question: 'Mi az $(a - 1)x < 2(a - 1)$ egyenlőtlenség megoldása, ha $a < 1$?',
        options: ['$x < 2$', '$x > 2$', '$x < -2$', '$M = \\emptyset$'],
        correct: 1,
        feedback: 'Mivel $a < 1$, az $(a - 1)$ osztó **negatív**, ezért az osztáskor a relációjel megfordul: $x > 2$.',
      },
      {
        question: 'Mely $k$ egész számokra lesz a $(k - 2)x = 6$ egyenlet megoldása pozitív egész szám?',
        options: ['$k \\in \\{3;\\ 4;\\ 5;\\ 8\\}$', '$k \\in \\{1;\\ 2;\\ 3;\\ 6\\}$', '$k \\in \\{3;\\ 5;\\ 8\\}$', '$k \\in \\{-4;\\ -1;\\ 0;\\ 1\\}$'],
        correct: 0,
        feedback: '$x = \\frac{6}{k - 2}$ akkor pozitív egész, ha $k - 2$ a $6$ pozitív osztója ($1, 2, 3, 6$), tehát $k \\in \\{3;\\ 4;\\ 5;\\ 8\\}$.',
      },
    ],
  },

  // ── Összefoglaló kártyák ────────────────────────────────────
  {
    type: 'summary',
    levels: KOZEP,
    items: [
      '**Mérlegelv:** mindkét oldalhoz ugyanannyit adhatsz hozzá / vonhatsz ki, és mindkét oldalt szorozhatod / oszthatod nem nulla számmal.',
      '**Törtek és zárójelek:** közös nevezővel **minden** tagot szorozz meg; a törtvonal előtti mínuszjel zárójelként működik!',
      '**Különleges esetek:** $0 \\cdot x = 0 \\Rightarrow M = \\mathbb{R}$ (azonosság); $0 \\cdot x = c\\ (c \\ne 0) \\Rightarrow M = \\emptyset$ (ellentmondás).',
      '**Egyenlőtlenségek:** negatív számmal való szorzáskor/osztáskor a relációjel **megfordul**! Szigorú jel → üres karika, megengedő → teli karika.',
      '**Szöveges alapképletek:** mozgásnál $s = v \\cdot t$ (egységes mértékegység!); keverésnél $m_1 c_1 + m_2 c_2 = (m_1 + m_2)c$; munkánál $\\frac{1}{t_1} + \\frac{1}{t_2} = \\frac{1}{t}$.',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Paraméteres $A(p) \\cdot x = B(p)$ egyenlet:** először mindig vizsgáld az $A(p) = 0$ esetet! Ha $A(p) \\ne 0$, egyetlen gyök $x = B(p)/A(p)$; ha $A(p) = 0$, akkor $B(p) = 0 \\Rightarrow M = \\mathbb{R}$, $B(p) \\ne 0 \\Rightarrow M = \\emptyset$.',
      '**Paraméteres egyenlőtlenség:** három eset van: $A(p) > 0$ (irány marad), $A(p) < 0$ (irány fordul), $A(p) = 0$ (behelyettesítés).',
      '**Középszintű alapok biztosan:** törtek eltüntetése, előjelek, intervallum-jelölés, kettős egyenlőtlenségek, ellenőrzés.',
      '**Összetett modellezés:** bontsd szakaszokra a mozgást/munkát/keverést, ügyelj a rejtett tartományi korlátokra és az egész számú kerekítés irányára!',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Most nézd meg a **Kidolgozott feladatok** fülön a 11 lépésenként megoldott példát, az 5 leggyakoribb érettségi csapdát és a 4 pontozott érettségi mintafeladatot!',
  },
];
