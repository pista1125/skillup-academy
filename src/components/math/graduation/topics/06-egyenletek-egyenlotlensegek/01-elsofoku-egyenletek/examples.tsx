import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  IntervalNumberLine,
  MixtureBeakersDiagram,
  MotionDiagram,
  ParametricDecisionTree,
  WorkRateDiagram,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 6.1 Elsőfokú egyenletek, egyenlőtlenségek, szöveges feladatok – KIDOLGOZOTT FELADATOK.
 * Minden `basedOn` mező karakterre pontosan egyezik egy `theory.tsx` szakaszcímmel.
 */
export const elsofokuEgyenletekExamples: GradLessonBlock[] = [
  // ── 11 kidolgozott példa ────────────────────────────────────
  {
    type: 'example',
    title: 'Alap elsőfokú egyenlet mérlegelvvel és ellenőrzéssel',
    difficulty: 1,
    basedOn: 'Mi az elsőfokú egyenlet, és mi a megoldáshalmaza?',
    problem: 'Oldja meg a valós számok halmazán az $5x - 7 = 2x + 8$ egyenletet, és ellenőrizze a megoldást!',
    steps: [
      {
        text: 'Vonjunk ki mindkét oldalból $2x$-et, hogy az ismeretlen csak a bal oldalon szerepeljen: $3x - 7 = 8$.',
      },
      {
        text: 'Adjunk hozzá mindkét oldalhoz $7$-et: $3x = 15$.',
      },
      {
        text: 'Osszuk el mindkét oldalt $3$-mal: $x = 5$.',
      },
      {
        text: '**Ellenőrzés az eredeti egyenletbe:** Bal oldal $= 5 \\cdot 5 - 7 = 18$; Jobb oldal $= 2 \\cdot 5 + 8 = 18$. A két oldal egyenlő, a megoldás helyes.',
      },
    ],
    answer: '$x = 5$, vagyis $M = \\{5\\}$.',
  },
  {
    type: 'example',
    title: 'Zárójeles egyenlet előjel-figyelemmel',
    difficulty: 1,
    basedOn: 'A mérlegelv és az ekvivalens átalakítások',
    problem: 'Oldja meg a valós számok halmazán a $4(x - 3) - 2(3 - x) = 3x + 3$ egyenletet!',
    steps: [
      {
        text: '**1. Zárójelbontás:** figyelj a második zárójel előtti $-2$-re ($-2 \\cdot (-x) = +2x$)! Kapjuk: $4x - 12 - 6 + 2x = 3x + 3$.',
      },
      {
        text: '**2. Összevonás a bal oldalon:** $6x - 18 = 3x + 3$.',
      },
      {
        text: '**3. Rendezés:** vonjunk ki $3x$-et és adjunk hozzá $18$-at: $3x = 21$.',
      },
      {
        text: '**4. Osztás és próba:** $x = 7$. Ellenőrzés: $4(7 - 3) - 2(3 - 7) = 4 \\cdot 4 - 2 \\cdot (-4) = 16 + 8 = 24$, és $3 \\cdot 7 + 3 = 24$. ✓',
      },
    ],
    answer: '$x = 7$.',
  },
  {
    type: 'example',
    title: 'Számnevezős törteket tartalmazó egyenlet',
    difficulty: 2,
    basedOn: 'Zárójelek felbontása és törtek eltüntetése',
    problem: 'Oldja meg a valós számok halmazán a $\\dfrac{2x - 1}{3} - \\dfrac{x + 2}{2} = 1$ egyenletet!',
    steps: [
      {
        text: '**1. Közös nevező:** a $3$ és $2$ legkisebb közös többszöröse $6$. Szorozzuk meg az egyenlet **minden tagját** $6$-tal (a jobb oldali $1$-et is!), és a számlálókat tegyük zárójelbe: $2(2x - 1) - 3(x + 2) = 6$.',
      },
      {
        text: '**2. Zárójelbontás:** $4x - 2 - 3x - 6 = 6$.',
      },
      {
        text: '**3. Összevonás és rendezés:** $x - 8 = 6 \\Rightarrow x = 14$.',
      },
      {
        text: '**Ellenőrzés:** $\\dfrac{2 \\cdot 14 - 1}{3} - \\dfrac{14 + 2}{2} = \\dfrac{27}{3} - \\dfrac{16}{2} = 9 - 8 = 1$. ✓',
      },
    ],
    answer: '$x = 14$.',
  },
  {
    type: 'example',
    title: 'Azonosság és ellentmondás felismerése',
    difficulty: 1,
    basedOn: 'Különleges esetek: azonosság és ellentmondás',
    problem: 'Adja meg az alábbi két egyenlet megoldáshalmazát a valós számok halmazán: a) $2(3x - 4) - 6x = -8$; b) $4(x + 1) - 2(2x - 3) = 5$.',
    steps: [
      {
        text: '**a) eset:** bontsuk fel a zárójelet: $6x - 8 - 6x = -8 \\Rightarrow -8 = -8$ (azaz $0 \\cdot x = 0$). Ez minden valós $x$-re igaz, tehát **azonosság**.',
      },
      {
        text: '**b) eset:** zárójelbontás után $4x + 4 - 4x + 6 = 5 \\Rightarrow 10 = 5$ (azaz $0 \\cdot x = -5$). Ez egyetlen valós $x$-re sem igaz, tehát **ellentmondás**.',
      },
    ],
    answer: 'a) $M = \\mathbb{R}$ (minden valós szám megoldás); b) $M = \\emptyset$ (nincs megoldás).',
  },
  {
    type: 'example',
    title: 'Elsőfokú egyenlőtlenség negatív együtthatóval',
    difficulty: 2,
    basedOn: 'Elsőfokú egyenlőtlenségek és az irányváltás szabálya',
    problem: 'Oldja meg a $3(2 - x) \\ge x + 14$ egyenlőtlenséget a valós számok halmazán, és adja meg a megoldáshalmazt intervallummal!',
    figure: (
      <IntervalNumberLine
        title="A 3(2 − x) ≥ x + 14 egyenlőtlenség megoldáshalmaza"
        from={-5}
        to={2}
        rows={[{ label: 'x ≤ −2', notation: ']−∞; −2]', right: -2, rightClosed: true, color: '#7c3aed' }]}
      />
    ),
    steps: [
      {
        text: '**1. Zárójelbontás:** $6 - 3x \\ge x + 14$.',
      },
      {
        text: '**2. Rendezés:** vonjunk ki $x$-et és $6$-ot mindkét oldalból: $-4x \\ge 8$.',
      },
      {
        text: '**3. Osztás negatív számmal ($-4$):** a relációjel **megfordul**! Kapjuk: $x \\le -2$.',
      },
      {
        text: '**Ellenőrzés próbaszámmal:** $x = -3$-ra $3(2 - (-3)) = 15 \\ge 11$ (igaz ✓); $x = 0$-ra $6 \\ge 14$ (hamis ✓).',
      },
    ],
    answer: '$x \\le -2$, vagyis $M = ]-\\infty;\\ -2]$.',
  },
  {
    type: 'example',
    title: 'Kettős egyenlőtlenség és egész megoldások száma',
    difficulty: 2,
    basedOn: 'Intervallumok és a megoldáshalmaz ábrázolása',
    problem: 'Oldja meg a $-5 < 3x + 1 \\le 10$ kettős egyenlőtlenséget a valós számok halmazán, és sorolja fel az egész megoldásokat!',
    figure: (
      <IntervalNumberLine
        title="A −5 < 3x + 1 ≤ 10 kettős egyenlőtlenség megoldása"
        from={-3}
        to={4}
        rows={[{ label: '−2 < x ≤ 3', notation: ']−2; 3]', left: -2, right: 3, leftClosed: false, rightClosed: true, color: '#0d9488' }]}
      />
    ),
    steps: [
      {
        text: 'Vonjunk ki $1$-et mindhárom részből: $-6 < 3x \\le 9$.',
      },
      {
        text: 'Osszuk el mindhárom részt a pozitív $3$-mal (a jelek nem fordulnak meg): $-2 < x \\le 3$.',
      },
      {
        text: 'Az intervallum: $]-2;\\ 3]$. A $-2$ nem tartozik bele (szigorú $<$), a $3$ viszont igen ($\\le$).',
      },
      {
        text: 'A tartományba eső egész számok: $-1,\\ 0,\\ 1,\\ 2,\\ 3$ (összesen $5$ darab).',
      },
    ],
    answer: '$M = ]-2;\\ 3]$; egész megoldások: $-1,\\ 0,\\ 1,\\ 2,\\ 3$.',
  },
  {
    type: 'example',
    title: 'Életkoros szöveges feladat',
    difficulty: 2,
    basedOn: 'Szöveges feladatok: a modellezés öt lépése és az életkoros feladatok',
    problem: 'Egy édesapa most $42$ éves, a fia pedig $12$ éves. Hány év múlva lesz az apa pontosan háromszor olyan idős, mint a fia?',
    steps: [
      {
        text: '**1. Ismeretlen:** legyen $x$ a keresett évek száma ($x > 0$).',
      },
      {
        text: '**2. Kifejezések $x$ év múlva:** az apa kora $42 + x$, a fiú kora $12 + x$ lesz.',
      },
      {
        text: '**3. Egyenlet:** $42 + x = 3(12 + x)$.',
      },
      {
        text: '**4. Megoldás:** $42 + x = 36 + 3x \\Rightarrow 6 = 2x \\Rightarrow x = 3$.',
      },
      {
        text: '**5. Szöveges ellenőrzés:** $3$ év múlva az apa $45$, a fia $15$ éves lesz, és valóban $45 = 3 \\cdot 15$. ✓',
      },
    ],
    answer: '$3$ év múlva lesz az apa háromszor annyi idős, mint a fia.',
  },
  {
    type: 'example',
    title: 'Mozgásos feladat: utolérés eltérő indulási idővel',
    difficulty: 2,
    basedOn: 'Mozgásos feladatok: egyenletes haladás, találkozás, utolérés',
    problem: 'Egy kerékpáros reggel $8{:}00$-kor indul $18\\text{ km/h}$ sebességgel. Délelőtt $10{:}00$-kor ugyanarról a helyről, ugyanabba az irányba utána indul egy motoros $54\\text{ km/h}$ sebességgel. Hány órakor és a kiindulóponttól milyen távolságra éri utol a motoros a kerékpárost?',
    figure: (
      <MotionDiagram
        title="Utoléréses feladat: azonos megtett út, különböző indulási idő"
        cityA="Start (8:00 / 10:00)"
        cityB="Utolérés"
        totalDist="s₁ = s₂ = 54 km"
        v1Label="Kerékpáros: 18 km/h (t + 2 óra)"
        v2Label="Motoros: 54 km/h (t óra)"
        s1Label="s₁ = 18 · (t + 2)"
        s2Label="s₂ = 54 · t"
        equationText="Utolérésnél az utak egyenlők:   54 · t = 18 · (t + 2)   ⇒   t = 1 óra"
      />
    ),
    steps: [
      {
        text: '**1. Ismeretlen:** legyen $t$ a motoros utazási ideje órában ($10{:}00$-tól számítva). Ekkor a kerékpáros $2$ órával többet, vagyis $t + 2$ órát halad.',
      },
      {
        text: '**2. Megtett utak:** a motoros útja $54t$, a kerékpáros útja $18(t + 2)$ kilométer.',
      },
      {
        text: '**3. Egyenlet (utoléréskor az utak egyenlők):** $54t = 18(t + 2)$.',
      },
      {
        text: '**4. Megoldás:** $54t = 18t + 36 \\Rightarrow 36t = 36 \\Rightarrow t = 1$ óra.',
      },
      {
        text: '**5. Időpont és távolság:** $10{:}00 + 1\\text{ óra} = 11{:}00$. A megtett távolság $54 \\cdot 1 = 54\\text{ km}$ (ellenőrzés: a kerékpáros $3$ óra alatt $3 \\cdot 18 = 54\\text{ km}$-t tesz meg ✓).',
      },
    ],
    answer: 'Délelőtt $11{:}00$-kor, a kiindulóponttól $54\\text{ km}$-re éri utol a motoros a kerékpárost.',
  },
  {
    type: 'example',
    title: 'Keveréses feladat: két sóoldat összekeverése',
    difficulty: 2,
    basedOn: 'Keveréses és munkavégzéses feladatok',
    problem: 'Hány gramm $30\\%$-os sóoldatot kell önteni $300\\text{ g}$ $10\\%$-os sóoldathoz, hogy $22\\%$-os sóoldatot kapjunk?',
    figure: <MixtureBeakersDiagram />,
    steps: [
      {
        text: '**1. Ismeretlen:** legyen $x$ a hozzáöntött $30\\%$-os sóoldat tömege grammban ($x > 0$). A keverék össztömege $300 + x$ gramm lesz.',
      },
      {
        text: '**2. Oldott só megmaradása:** $300 \\cdot 0{,}10 + x \\cdot 0{,}30 = (300 + x) \\cdot 0{,}22$.',
      },
      {
        text: '**3. Szorzás $100$-zal a tizedes törtek eltüntetéséhez:** $3000 + 30x = 22(300 + x) \\Rightarrow 3000 + 30x = 6600 + 22x$.',
      },
      {
        text: '**4. Rendezés és osztás:** $8x = 3600 \\Rightarrow x = 450$.',
      },
      {
        text: '**5. Ellenőrzés:** összes oldat $300 + 450 = 750\\text{ g}$, összes só $30 + 135 = 165\\text{ g}$, töménység $\\dfrac{165}{750} = 0{,}22 = 22\\%$. ✓',
      },
    ],
    answer: '$450\\text{ g}$ $30\\%$-os sóoldatot kell hozzáönteni.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Paraméteres elsőfokú egyenlet teljes esetszétválasztása',
    difficulty: 3,
    basedOn: 'Paraméteres elsőfokú egyenletek és egyenlőtlenségek',
    problem: 'Oldja meg a valós számok halmazán az $x$ ismeretlenre nézve a $(p^2 - 9)x = p + 3$ egyenletet a $p \\in \\mathbb{R}$ paraméter függvényében!',
    figure: <ParametricDecisionTree />,
    steps: [
      {
        text: '**1. Tényezőkre bontás:** az $x$ együtthatója $A(p) = p^2 - 9 = (p - 3)(p + 3)$. Ez pontosan akkor $0$, ha $p = 3$ vagy $p = -3$.',
      },
      {
        text: '**2. eset: $p \\ne 3$ és $p \\ne -3$.** Ekkor $p^2 - 9 \\ne 0$, szabad vele osztani és $(p + 3)$-mal egyszerűsíteni: $x = \\dfrac{p + 3}{(p - 3)(p + 3)} = \\dfrac{1}{p - 3}$. Egyetlen megoldás van.',
      },
      {
        text: '**3. eset: $p = -3$.** Behelyettesítve: $0 \\cdot x = -3 + 3 = 0$, ami azonosság, tehát minden valós szám megoldás: $M = \\mathbb{R}$.',
      },
      {
        text: '**4. eset: $p = 3$.** Behelyettesítve: $0 \\cdot x = 3 + 3 = 6$, ami ellentmondás, tehát nincs megoldás: $M = \\emptyset$.',
      },
    ],
    answer: 'Ha $p \\in \\mathbb{R} \\setminus \\{-3;\\ 3\\}$: $x = \\dfrac{1}{p - 3}$; ha $p = -3$: $M = \\mathbb{R}$; ha $p = 3$: $M = \\emptyset$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Szakaszos munkavégzés lefolyó csappal',
    difficulty: 3,
    basedOn: 'Összetett modellezési feladatok és feltételes vizsgálatok',
    problem: 'Egy üres tartályt az A csap egyedül $6$ óra alatt, a B csap egyedül $9$ óra alatt tölt meg, a C lefolyó pedig a tele tartályt $18$ óra alatt üríti ki. Először csak az A csapot nyitják meg $1$ órára, majd megnyitják a B csapot és a C lefolyót is. Hány további óra múlva telik meg a tartály?',
    figure: <WorkRateDiagram />,
    steps: [
      {
        text: '**1. szakasz (1 óra, csak A csap):** az A csap $1$ óra alatt a tartály $\\dfrac{1}{6}$ részét tölti meg. A feltöltendő maradék: $1 - \\dfrac{1}{6} = \\dfrac{5}{6}$.',
      },
      {
        text: '**2. szakasz (A + B tölt, C ürít):** $1$ óra alatt a tartály töltődése: $\\dfrac{1}{6} + \\dfrac{1}{9} - \\dfrac{1}{18} = \\dfrac{3 + 2 - 1}{18} = \\dfrac{4}{18} = \\dfrac{2}{9}$ rész.',
      },
      {
        text: '**3. Egyenlet:** ha $t$ további óra kell a maradék $\\dfrac{5}{6}$ részhez, akkor $\\dfrac{2}{9} \\cdot t = \\dfrac{5}{6}$.',
      },
      {
        text: '**4. Megoldás:** $t = \\dfrac{5}{6} \\cdot \\dfrac{9}{2} = \\dfrac{15}{4} = 3{,}75$ óra $= 3$ óra $45$ perc.',
      },
      {
        text: '**Ellenőrzés:** $\\dfrac{1}{6} + \\dfrac{15}{4} \\cdot \\dfrac{2}{9} = \\dfrac{1}{6} + \\dfrac{5}{6} = 1$ (teljes tartály ✓).',
      },
    ],
    answer: 'További $3$ óra $45$ perc ($3{,}75$ óra) múlva telik meg a tartály.',
  },

  // ── 5 tipikus érettségi hiba ────────────────────────────────
  {
    type: 'mistake',
    title: 'Negatív számmal való szorzásnál/osztásnál elmarad az irányfordítás',
    wrong: '$-3x < 12 \\Rightarrow x < -4$',
    why: 'A $-3$ negatív szám! Negatív számmal való osztáskor a számegyenes tükröződik, ezért a kisebb-nagyobb viszony megfordul. Próba: $x = -5$-re $-3 \\cdot (-5) = 15$, ami NEM kisebb $12$-nél!',
    right: '$-3x < 12 \\;\\big|\\;:(-3) \\Rightarrow x > -4$ (próba $x = 0$: $0 < 12$ ✓).',
  },
  {
    type: 'mistake',
    title: 'A 0 · x = 0 és a 0 · x = 5 esetek összekeverése',
    wrong: '$0 \\cdot x = 0 \\Rightarrow x = 0$, illetve $0 \\cdot x = 5 \\Rightarrow x = 0$.',
    why: 'Nullával nem szabad osztani! Az első egyenletbe bármely számot beírva $0 = 0$ (igaz) adódik, tehát nem csak a $0$, hanem **minden valós szám** gyök. A másodiknál semelyik szám szorozva $0$-val nem ad $5$-öt, tehát **egyetlen** megoldás sincs.',
    right: '$0 \\cdot x = 0 \\Rightarrow M = \\mathbb{R}$ (azonosság); $0 \\cdot x = 5 \\Rightarrow M = \\emptyset$ (ellentmondás).',
  },
  {
    type: 'mistake',
    title: 'Törtek eltüntetésénél kimarad egy egész tag szorzása',
    wrong: '$\\dfrac{x}{2} + \\dfrac{x}{3} = 5 \\;\\big|\\;\\cdot 6 \\Rightarrow 3x + 2x = 5 \\Rightarrow x = 1$.',
    why: 'A mérlegelv szerint az egyenlet **minden egyes tagját** szorozni kell a közös nevezővel — a jobb oldali $5$-öt is! Ha csak a törteket szorozzuk meg, a mérleg felborul.',
    right: '$3x + 2x = 5 \\cdot 6 = 30 \\Rightarrow 5x = 30 \\Rightarrow x = 6$ (próba: $3 + 2 = 5$ ✓).',
  },
  {
    type: 'mistake',
    title: 'Keverésnél a százalékok egyszerű átlagolása súlyozás nélkül',
    wrong: 'Ha $100\\text{ g}$ $10\\%$-os és $300\\text{ g}$ $30\\%$-os oldatot összekeverünk, a keverék $\\dfrac{10\\% + 30\\%}{2} = 20\\%$-os lesz.',
    why: 'Az egyszerű átlag csak akkor működik, ha **egyenlő tömegű** oldatokat keverünk! Itt háromszor annyi van a $30\\%$-osból, ezért a töménység sokkal közelebb lesz a $30\\%$-hoz.',
    right: 'Oldott anyag: $100 \\cdot 0{,}10 + 300 \\cdot 0{,}30 = 10 + 90 = 100\\text{ g}$; össztömeg $400\\text{ g}$; töménység: $\\dfrac{100}{400} = 25\\%$.',
  },
  {
    type: 'mistake',
    levels: EMELT,
    title: 'Paraméteres osztásnál az a = 0 eset elfelejtése',
    wrong: '$(p - 2)x = p^2 - 4 \\Rightarrow x = \\dfrac{p^2 - 4}{p - 2} = p + 2$.',
    why: 'Ha $p = 2$, akkor $p - 2 = 0$, és **nullával osztottál**! Ezzel elvesztetted azt a tényt, hogy $p = 2$ esetén az egyenlet $0 \\cdot x = 0$, tehát minden valós szám megoldás (nem csak $x = 4$).',
    right: 'Két eset: ha $p \\ne 2$, akkor $x = p + 2$; ha $p = 2$, akkor $0 \\cdot x = 0 \\Rightarrow M = \\mathbb{R}$.',
  },

  // ── 4 pontozott érettségi mintafeladat ──────────────────────
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszint I. rész – Törtes egyenlőtlenség és legnagyobb egész megoldás',
    points: 4,
    problem: 'Oldja meg a valós számok halmazán a $\\dfrac{3x - 2}{4} - \\dfrac{x + 1}{6} \\le \\dfrac{1}{3}$ egyenlőtlenséget! Adja meg a megoldáshalmazt intervallummal, és írja le a legnagyobb egész megoldást!',
    steps: [
      {
        text: 'Szorozzuk meg mindkét oldalt a nevezők legkisebb közös többszörösével, $12$-vel (pozitív szám, a $\\le$ jel marad): $3(3x - 2) - 2(x + 1) \\le 4$.',
      },
      {
        text: 'Bontsuk fel a zárójeleket (figyelve a $-2$-re): $9x - 6 - 2x - 2 \\le 4$.',
      },
      {
        text: 'Összevonás és rendezés: $7x - 8 \\le 4 \\Rightarrow 7x \\le 12 \\Rightarrow x \\le \\dfrac{12}{7}$.',
      },
      {
        text: 'Mivel $\\dfrac{12}{7} = 1\\dfrac{5}{7} \\approx 1{,}71$, a legnagyobb egész megoldás az $1$.',
      },
    ],
    answer: 'Megoldáshalmaz: $M = ]-\\infty;\\ \\dfrac{12}{7}]$. A legnagyobb egész megoldás: $x = 1$.',
    scoring: [
      'A közös nevezővel ($12$) való helyes szorzás és zárójelbontás: **1 pont**',
      'Az $7x \\le 12$ egyenlőtlenség elérése: **1 pont**',
      'A megoldáshalmaz helyes megadása intervallummal ($]-\\infty;\\ \\frac{12}{7}]$): **1 pont**',
      'A legnagyobb egész megoldás ($x = 1$) helyes megadása: **1 pont**',
    ],
  },
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszint II. rész – Kerékpár-kölcsönzés és túrázók találkozása',
    points: 12,
    problem: `a) Egy kerékpár-kölcsönző két tarifacsomagot kínál: az „Alap” csomagban $1500\\text{ Ft}$ az alapdíj és $400\\text{ Ft}$ minden megkezdett óra; a „Bérlet” csomagban $3900\\text{ Ft}$ az alapdíj és $200\\text{ Ft}$ minden megkezdett óra. Legalább hány egész órás kölcsönzés esetén lesz olcsóbb a „Bérlet” csomag?

b) Két túrázó egymástól $52\\text{ km}$-re lévő két településről egyszerre indul egymással szemben kerékpárral. Az egyikük $14\\text{ km/h}$, a másikuk $12\\text{ km/h}$ állandó sebességgel halad. Hány óra múlva találkoznak, és mekkora utat tesz meg külön-külön a találkozásig?`,
    steps: [
      {
        text: '**a) Egyenlőtlenség felírása:** legyen $x$ a megkezdett órák száma ($x \\in \\mathbb{N}^+$). Az „Alap” díja $1500 + 400x$, a „Bérlet” díja $3900 + 200x$. Azt keressük, mikor olcsóbb a „Bérlet”: $3900 + 200x < 1500 + 400x$.',
      },
      {
        text: '**a) Megoldás és értelmezés:** $2400 < 200x \\Rightarrow x > 12$. Mivel $x$ egész szám, legalább **$13$ órától** olcsóbb a „Bérlet” csomag ($12$ óránál mindkettő pontosan $6300\\text{ Ft}$).',
      },
      {
        text: '**b) Egyenlet felírása:** legyen $t$ a találkozásig eltelt idő órában. Az első túrázó $14t$, a második $12t$ kilométert tesz meg. Mivel szemben haladnak: $14t + 12t = 52$.',
      },
      {
        text: '**b) Megoldás és megtett utak:** $26t = 52 \\Rightarrow t = 2$ óra. Az első túrázó $14 \\cdot 2 = 28\\text{ km}$-t, a második $12 \\cdot 2 = 24\\text{ km}$-t tesz meg. Ellenőrzés: $28 + 24 = 52\\text{ km}$. ✓',
      },
    ],
    answer: 'a) Legalább $13$ órás kölcsönzés esetén olcsóbb a „Bérlet” csomag. b) $2$ óra múlva találkoznak; az egyik $28\\text{ km}$-t, a másik $24\\text{ km}$-t tesz meg.',
    scoring: [
      'a) A két tarifa helyes kifejezése $x$-szel és a $3900 + 200x < 1500 + 400x$ egyenlőtlenség felírása: **2 pont**',
      'a) Az $x > 12$ megoldás levezetése: **2 pont**',
      'a) Az egész számos válasz ($13$ óra) helyes megadása: **1 pont**',
      'b) A megtett utak felírása ($14t$ és $12t$) és a $14t + 12t = 52$ egyenlet: **3 pont**',
      'b) A találkozási idő ($t = 2$ óra) kiszámítása: **2 pont**',
      'b) A két megtett út ($28\\text{ km}$ és $24\\text{ km}$) kiszámítása és ellenőrzése: **2 pont**',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szint – Paraméteres egyenlet esetszétválasztása, pozitív és egész gyökök',
    points: 14,
    problem: `Adott az $(a^2 - 4)x + 2a = a^2$ egyenlet, ahol $a \\in \\mathbb{R}$ valós paraméter.

a) Oldja meg az egyenletet az $x$ ismeretlenre nézve a valós számok halmazán az $a$ paraméter függvényében!

b) Mely $a \\in \\mathbb{R}$ valós paraméterértékekre van az egyenletnek **egyetlen**, és ráadásul **pozitív** megoldása?

c) Mely $a \\in \\mathbb{Z}$ egész paraméterértékekre lesz az egyenlet egyetlen megoldása **egész szám**?`,
    steps: [
      {
        text: '**a) Rendezés és tényezőkre bontás:** $(a^2 - 4)x = a^2 - 2a \\Rightarrow (a - 2)(a + 2)x = a(a - 2)$. A kritikus paraméterértékek: $a = 2$ és $a = -2$.',
      },
      {
        text: '**a) Három eset:** (1) Ha $a = 2$: $0 \\cdot x = 0 \\Rightarrow M = \\mathbb{R}$. (2) Ha $a = -2$: $0 \\cdot x = (-2) \\cdot (-4) = 8 \\Rightarrow M = \\emptyset$. (3) Ha $a \\ne 2$ és $a \\ne -2$: oszthatunk $(a - 2)(a + 2)$-vel, így $x = \\dfrac{a(a - 2)}{(a - 2)(a + 2)} = \\dfrac{a}{a + 2}$.',
      },
      {
        text: '**b) Pozitív egyetlen gyök:** feltétel, hogy $a \\ne \\pm 2$ és $\\dfrac{a}{a + 2} > 0$. Egy hányados akkor pozitív, ha számlálója és nevezője azonos előjelű: $a > 0$ (mert ekkor $a + 2 > 0$ is) vagy $a < -2$ (ekkor $a < 0$ és $a + 2 < 0$). Az $a = 2$ érték kizárásával: $a \\in ]-\\infty;\\ -2[ \\cup ]0;\\ 2[ \\cup ]2;\\ +\\infty[$.',
      },
      {
        text: '**c) Egész egyetlen gyök:** alakítsuk át a gyököt: $x = \\dfrac{a}{a + 2} = \\dfrac{(a + 2) - 2}{a + 2} = 1 - \\dfrac{2}{a + 2}$. Ez pontosan akkor egész, ha $a + 2$ osztója a $2$-nek, azaz $a + 2 \\in \\{-2;\\ -1;\\ 1;\\ 2\\}$.',
      },
      {
        text: '**c) Paraméterértékek ellenőrzése:** innen $a \\in \\{-4;\\ -3;\\ -1;\\ 0\\}$. Egyik sem egyenlő $\\pm 2$-vel, és a megfelelő gyökök rendre $x = 2,\\ 3,\\ -1,\\ 0$ (mind egész ✓).',
      },
    ],
    answer: 'a) $a = 2 \\Rightarrow M = \\mathbb{R}$; $a = -2 \\Rightarrow M = \\emptyset$; $a \\ne \\pm 2 \\Rightarrow x = \\dfrac{a}{a + 2}$. b) $a \\in ]-\\infty;\\ -2[ \\cup ]0;\\ 2[ \\cup ]2;\\ +\\infty[$. c) $a \\in \\{-4;\\ -3;\\ -1;\\ 0\\}$.',
    scoring: [
      'a) Rendezés és tényezőkre bontás: $(a - 2)(a + 2)x = a(a - 2)$: **2 pont**',
      'a) Az $a = 2$ ($M = \\mathbb{R}$) és $a = -2$ ($M = \\emptyset$) esetek helyes vizsgálata: **2 pont**',
      'a) Az $a \\ne \\pm 2$ eset és egyszerűsítés ($x = \\frac{a}{a + 2}$): **2 pont**',
      'b) A $\\frac{a}{a + 2} > 0$ egyenlőtlenség megoldása: **3 pont**',
      'b) Az $a = 2$ kizárása az egyetlen megoldás feltétele miatt: **1 pont**',
      'c) Az $1 - \\frac{2}{a + 2}$ átalakítás és az oszthatósági feltétel: **2 pont**',
      'c) A négy egész $a$ érték ($-4, -3, -1, 0$) meghatározása és kikötés-ellenőrzés: **2 pont**',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szint – Többlépcsős laboratóriumi keverés és kapacitáskorlát',
    points: 16,
    problem: `Egy laboratóriumban $600\\text{ g}$ $15\\%$-os sóoldat van.

a) Először elpárologtatnak belőle $x$ gramm tiszta vizet, így $20\\%$-os sóoldatot kapnak. Határozza meg $x$ értékét!

b) Ezután a kapott $20\\%$-os oldatból elvesznek $50\\text{ g}$-ot, majd a maradékhoz $y$ gramm $40\\%$-os sóoldatot öntenek. Milyen határok közé essen $y$, ha azt szeretnék, hogy az új oldat töménysége **legalább $24\\%$**, de **legfeljebb $32\\%$** legyen?

c) Ha az edény maximális befogadóképessége $850\\text{ g}$, és a $40\\%$-os oldatot kizárólag bontatlan, $50\\text{ g}$-os kiszerelésű csomagokban adagolják, hány darab csomagot önthetnek hozzá a b) rész feltételeinek megtartásával?`,
    steps: [
      {
        text: '**a) Párologtatás:** az oldott só tömege $600 \\cdot 0{,}15 = 90\\text{ g}$ (a párolgás során nem változik). Az új tömeg $600 - x$ gramm, így $(600 - x) \\cdot 0{,}20 = 90 \\Rightarrow 600 - x = 450 \\Rightarrow x = 150\\text{ g}$. Marad $450\\text{ g}$ $20\\%$-os oldat.',
      },
      {
        text: '**b) Elvétel és új keverék:** $50\\text{ g}$ elvétele után $400\\text{ g}$ $20\\%$-os oldat marad, ebben $400 \\cdot 0{,}20 = 80\\text{ g}$ só van. Ha $y$ gramm $40\\%$-os oldatot adunk hozzá, az össztömeg $400 + y$, a só tömege $80 + 0{,}4y$ gramm.',
      },
      {
        text: '**b) Alsó korlát ($\\ge 24\\%$):** $\\dfrac{80 + 0{,}4y}{400 + y} \\ge 0{,}24$. Mivel $400 + y > 0$, szorozhatunk vele: $80 + 0{,}4y \\ge 96 + 0{,}24y \\Rightarrow 0{,}16y \\ge 16 \\Rightarrow y \\ge 100$.',
      },
      {
        text: '**b) Felső korlát ($\\le 32\\%$):** $80 + 0{,}4y \\le 0{,}32(400 + y) = 128 + 0{,}32y \\Rightarrow 0{,}08y \\le 48 \\Rightarrow y \\le 600$. Tehát $100 \\le y \\le 600$ (gramm).',
      },
      {
        text: '**c) Kapacitáskorlát és csomagszám:** az edény miatt $400 + y \\le 850 \\Rightarrow y \\le 450$. A két feltétel metszete: $100 \\le y \\le 450$. Mivel $y = 50n$ ($n \\in \\mathbb{N}$), ezért $100 \\le 50n \\le 450 \\Rightarrow 2 \\le n \\le 9$.',
      },
    ],
    answer: 'a) $x = 150\\text{ g}$ vizet párologtattak el. b) $100\\text{ g} \\le y \\le 600\\text{ g}$. c) $2, 3, 4, 5, 6, 7, 8$ vagy $9$ darab csomagot önthetnek hozzá ($8$-féle lehetőség).',
    scoring: [
      'a) Az oldott só tömegének ($90\\text{ g}$) kiszámítása és a $(600 - x) \\cdot 0{,}20 = 90$ egyenlet: **3 pont**',
      'a) Az $x = 150\\text{ g}$ eredmény és a maradék $450\\text{ g}$ megállapítása: **2 pont**',
      'b) Az elvétel utáni $400\\text{ g}$ oldat és $80\\text{ g}$ só meghatározása: **2 pont**',
      'b) Az alsó korlát ($y \\ge 100$) felírása és megoldása: **2 pont**',
      'b) A felső korlát ($y \\le 600$) felírása és megoldása, intervallum megadása: **3 pont**',
      'c) A kapacitáskorlát ($y \\le 450$) és a metszet ($100 \\le y \\le 450$) felírása: **2 pont**',
      'c) A csomagszámok ($2 \\le n \\le 9$, azaz $2$-től $9$-ig) helyes megadása: **2 pont**',
    ],
  },
];
