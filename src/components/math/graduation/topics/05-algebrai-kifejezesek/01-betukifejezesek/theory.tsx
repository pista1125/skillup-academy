import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  BinomialAreaFigure,
  BracketSignFigure,
  LikeTermsFigure,
  MonomialPolynomialFigure,
  PhysicsFormulasFigure,
  PolynomialEqualityFigure,
  SubstitutionNegativeFigure,
  TrapezoidFormulaFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

export const betukifejezesekTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: 'A betűkifejezésekkel végzett műveletek az egész algebra alapját adják: szinte minden egyenletnél, szöveges feladatnál, függvényvizsgálatnál és geometriai számításnál szükséged van rájuk. A középszintű érettségi I. részében gyakran közvetlenül is rákérdeznek egy képlet átrendezésére, helyettesítési értékre vagy zárójelfelbontásra (2–4 pontért).',
    typicalTasks: [
      'Zárójelek felbontása és egynemű kifejezések összevonása (pl. $3(2x - 5) - (x - 4)$).',
      'Két kéttag vagy egytag és polinom szorzása, majd összevonás.',
      'Kifejezés helyettesítési értékének kiszámítása (gyakran negatív számmal vagy törttel!).',
      'Geometriai vagy fizikai képlet (pl. trapéz területe, út–idő képlet) átrendezése egy megadott változóra.',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: 'Emelt szinten a magabiztos, hibátlan algebrai rutin alapfeltétel: a hosszabb, több lépésből álló paraméteres átalakítások, a polinomok együtthatóinak összehasonlítása és az olyan képletek átrendezése, ahol a keresett változó többször (akár nevezőben is) szerepel, rendszeresen visszaköszönnek mind az I., mind a II. részben.',
    typicalTasks: [
      'Többszörös zárójeles és paraméteres kifejezések egyszerűsítése, rendezése egy kiválasztott változó szerint.',
      'Polinomok fokszámának meghatározása és ismeretlen együtthatók kiszámítása azonosságból.',
      'Képletek átrendezése kiemeléssel, amikor a keresett betű két tagban vagy tört nevezőjében is megjelenik.',
      'Behelyettesítéssel vagy azonossággal való bizonyítás, paraméter értékének meghatározása adott feltételhez.',
    ],
  },
  {
    type: 'text',
    body: 'Az algebrai (betűs) kifejezések olyan műveletsorok, amelyekben számok mellett **változókat** (betűket) is használunk. Egy betűkifejezés ereje abban áll, hogy **egyszerre végtelen sok számra** ír le egy összefüggést — így tudunk általános képleteket felírni, átalakítani és egyenleteket megoldani.',
  },

  // ═══════════════════════════════════════════════════════════
  // 1. Egytagok, polinomok és fokszám
  // ═══════════════════════════════════════════════════════════
  {
    type: 'section',
    title: 'Egytagok, polinomok és fokszám',
  },
  {
    type: 'definition',
    term: 'Egytag (monom)',
    body: 'Egy **egytag** számok és változók nemnegatív egész kitevőjű hatványainak szorzata (például $-4x^3y^2$, $\\frac{2}{5}a$, $7$). A szorzat számrészét **együtthatónak**, a változók kitevőinek összegét pedig az egytag **fokszámának** nevezzük. Ha a számrész nincs kiírva, az együttható $1$ vagy $-1$ (pl. $-x^2 = -1 \\cdot x^2$).',
  },
  {
    type: 'definition',
    term: 'Polinom (többtag)',
    body: 'A **polinom** véges sok egytag összege (vagy különbsége), például $P(x) = 3x^4 - 2x^2 + 5x - 7$. Egy egyváltozós polinom **fokszáma** a benne szereplő legnagyobb kitevő (amelyhez nem nulla együttható tartozik), e tag együtthatója a **főegyüttható**, a változó nélküli tag pedig a **konstans tag**.',
  },
  {
    type: 'figure',
    figure: <MonomialPolynomialFigure />,
    caption: 'Egy egytag felépítése (együttható, változók, kitevők, fokszám) és egy rendezett, negyedfokú egyváltozós polinom fő részei.',
  },
  {
    type: 'rule',
    title: 'Konstansok fokszáma és a rendezett alak',
    body: '- Minden nem nulla konstans (pl. $7 = 7x^0$) **nulladfokú** polinom.\n- A $0$ polinomnak (nullapolinomnak) általában nem adunk meg fokszámot (vagy $-\\infty$-nek tekintjük).\n- Egyváltozós polinomot érdemes **csökkenő kitevő szerint rendezve** írni: $a_n x^n + a_{n-1}x^{n-1} + \\dots + a_1 x + a_0$.',
  },
  {
    type: 'tip',
    title: 'Mi NEM polinom?',
    body: 'Ha a változó **nevezőben** van ($\\frac{3}{x}$), **gyök alatt** áll ($\\sqrt{x}$), vagy **kitevőben** szerepel ($2^x$), akkor a kifejezés **nem polinom**! Polinomban a változó kitevői kizárólag $0, 1, 2, 3, \\dots$ nemnegatív egész számok lehetnek.',
  },

  // ═══════════════════════════════════════════════════════════
  // 2. Egynemű kifejezések összevonása
  // ═══════════════════════════════════════════════════════════
  {
    type: 'section',
    title: 'Egynemű kifejezések összevonása',
  },
  {
    type: 'text',
    body: 'Két egytagot akkor nevezünk **egyneműnek**, ha pontosan ugyanazok a változók szerepelnek bennük, és **minden változónak ugyanaz a kitevője**. Például $3x^2y$ és $-7x^2y$ egyneműek (és a $yx^2$ is ugyanez, hiszen a szorzás kommutatív), de $3x^2y$ és $3xy^2$ **nem** egyneműek!',
  },
  {
    type: 'figure',
    figure: <LikeTermsFigure />,
    caption: 'Összevonáskor csak az azonos változó- és kitevőrészű tagok együtthatóit adjuk össze; a betűs rész változatlan marad.',
  },
  {
    type: 'rule',
    title: 'Összevonás szabálya',
    body: 'Egynemű tagok összevonásakor **az együtthatókat összeadjuk (kivonjuk)**, a közös betűs részt pedig **változatlanul melléírjuk**:\n$$a\\cdot M + b\\cdot M = (a + b)\\cdot M$$\nKülönböző nemű tagokat (pl. $2x$ és $3x^2$) **nem szabad összevonni**!',
  },
  {
    type: 'tip',
    title: 'Előjel = a taghoz tartozik!',
    body: 'Minden taghoz hozzátartozik az **előtte álló előjel**. A $3x^2 - 5x + 4 - x^2 + 7x - 9$ kifejezésben a második tag nem $5x$, hanem $-5x$, a negyedik tag pedig $-1\\cdot x^2$. Hosszabb kifejezéseknél húzd alá különféle jelöléssel (egy vonal, két vonal, hullámvonal) az egynemű tagokat, hogy egyetlen egy se maradjon ki!',
  },

  // ═══════════════════════════════════════════════════════════
  // 3. Zárójelfelbontás és előjel-szabályok
  // ═══════════════════════════════════════════════════════════
  {
    type: 'section',
    title: 'Zárójelfelbontás és előjel-szabályok',
  },
  {
    type: 'text',
    body: 'Amikor egy zárójeles összeg vagy különbség előtt $+$ vagy $-$ jel áll, a zárójelet a következő szabályok alapján bontjuk fel. A leggyakoribb érettségi hiba a zárójel előtti mínusz elvétése — ezért erre különösen figyelj!',
  },
  {
    type: 'figure',
    figure: <BracketSignFigure />,
    caption: 'A zárójel előtti + jel nem változtat az előjeleken, a − jel viszont −1-gyel való szorzást jelent, tehát minden belső tag előjelét megfordítja.',
  },
  {
    type: 'rule',
    title: 'Zárójel felbontása előjellel',
    body: '- Ha a zárójel előtt $+$ jel áll, a zárójel elhagyható, a belső tagok előjele **nem változik**:\n$$+(a - b + c) = a - b + c$$\n- Ha a zárójel előtt $-$ jel áll, a zárójel elhagyásakor **minden belső tag előjele az ellenkezőjére fordul**:\n$$-(a - b + c) = -a + b - c$$',
  },
  {
    type: 'rule',
    title: 'Többszörös (egymásba ágyazott) zárójelek',
    body: 'Egymásba ágyazott zárójeleknél — például $2x - [3x - (x - 4)]$ — mindig **belülről kifelé** haladj! Először bontsd fel a legbelső kerek zárójelet, vond össze, amit bent lehet, majd bontsd fel a szögletes zárójelet is.',
  },

  {
    type: 'check',
    questions: [
      {
        question: 'Mennyi a $4x^2 - 3x + 5 - (2x^2 - 7x + 1)$ kifejezés egyszerűsített alakja?',
        options: ['$2x^2 + 4x + 4$', '$2x^2 - 10x + 6$', '$2x^2 - 10x + 4$'],
        correct: 0,
        feedback:
          'A zárójel előtti mínusz minden belső tag előjelét megfordítja: $4x^2 - 3x + 5 - 2x^2 + 7x - 1$. Összevonva: $(4-2)x^2 + (-3+7)x + (5-1) = 2x^2 + 4x + 4$.',
      },
      {
        question: 'Melyik két tag **egynemű** az alábbiak közül?',
        options: ['$5a^2b$ és $-2ab^2$', '$5a^2b$ és $-3ba^2$', '$5a^2b$ és $5a^2$'],
        correct: 1,
        feedback:
          'A szorzás kommutatív, így $ba^2 = a^2b$: mindkettőben $a$ a négyzeten, $b$ pedig az első hatványon szerepel. Az $a^2b$ és $ab^2$ különböző kitevőjűek!',
      },
      {
        question: 'Mi a fokszáma a $-7x^3y^2$ egytagnak?',
        options: ['$3$', '$5$', '$6$'],
        correct: 1,
        feedback:
          'Többváltozós egytag fokszáma a változók kitevőinek összege: $3 + 2 = 5$. (Az együttható, vagyis a $-7$, nem befolyásolja a fokszámot.)',
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // 4. Egytag szorzása polinommal, polinomok szorzása
  // ═══════════════════════════════════════════════════════════
  {
    type: 'section',
    title: 'Egytag szorzása polinommal, polinomok szorzása',
  },
  {
    type: 'rule',
    title: 'Egytagok szorzása (hatványozás azonos alappal)',
    body: 'Két egytag szorzásakor **az együtthatókat összeszorozzuk**, az azonos változók **kitevőit pedig összeadjuk** ($a^m \\cdot a^n = a^{m+n}$):\n$$(-3x^2y) \\cdot (4xy^3) = (-3 \\cdot 4) \\cdot x^{2+1} \\cdot y^{1+3} = -12x^3y^4$$',
  },
  {
    type: 'rule',
    title: 'Egytag szorzása polinommal (disztributivitás)',
    body: 'Egytagot úgy szorzunk polinommal, hogy a polinom **minden egyes tagját** megszorozzuk az egytaggal, ügyelve az előjelekre:\n$$a(b + c - d) = ab + ac - ad$$\nPéldául: $-2x(3x^2 - 4x + 5) = -6x^3 + 8x^2 - 10x$.',
  },
  {
    type: 'rule',
    title: 'Polinom szorzása polinommal',
    body: 'Két polinom szorzásakor az első polinom **minden tagját** megszorozzuk a második polinom **minden tagjával**, majd összevonjuk az egynemű tagokat:\n$$(a + b)(c + d) = ac + ad + bc + bd$$',
  },
  {
    type: 'figure',
    figure: <BinomialAreaFigure />,
    caption: 'A (a + b)(c + d) szorzat geometriai jelentése: a nagy téglalap területe a négy rész-téglalap területének összege (ac + ad + bc + bd).',
  },
  {
    type: 'tip',
    title: 'Tagok számának gyors ellenőrzése',
    body: 'Ha egy $m$ tagú polinomot megszorzol egy $n$ tagú polinommal, akkor az összevonás **előtt** pontosan $m \\cdot n$ darab tagot kell kapnod (pl. kéttag × háromtag = $2 \\cdot 3 = 6$ tag). Ha kevesebb lett, biztosan kimaradt egy szorzat!',
  },
  {
    type: 'tip',
    title: 'Mínusz jel szorzat előtt: tarts zárójelet!',
    body: 'Ha egy kivonás után polinomok szorzata áll — például $5x^2 - (x - 2)(x + 3)$ —, először **zárójelen belül** végezd el a szorzást: $5x^2 - (x^2 + x - 6)$, és csak a következő lépésben bontsd fel a mínuszos zárójelet: $5x^2 - x^2 - x + 6 = 4x^2 - x + 6$. Így szinte lehetetlen előjelhibát ejteni!',
  },

  // ═══════════════════════════════════════════════════════════
  // 5. Helyettesítési érték kiszámítása
  // ═══════════════════════════════════════════════════════════
  {
    type: 'section',
    title: 'Helyettesítési érték kiszámítása',
  },
  {
    type: 'text',
    body: 'Egy betűkifejezés **helyettesítési értékét** úgy kapjuk meg, hogy minden változó helyére beírjuk a megadott számértéket, majd a műveleti sorrend szerint (zárójel → hatványozás → szorzás/osztás → összeadás/kivonás) kiszámítjuk az eredményt.',
  },
  {
    type: 'figure',
    figure: <SubstitutionNegativeFigure />,
    caption: 'Negatív szám behelyettesítésekor a zárójel védi meg az előjelet; különösen fontos megkülönböztetni a −x² és a (−x)² kifejezéseket.',
  },
  {
    type: 'rule',
    title: 'Helyettesítési érték aranyszabályai',
    body: '1. **Előbb egyszerűsíts, csak utána helyettesíts!** Ha a feladat egy hosszabb kifejezés értékét kéri (pl. $(x+2)(x-3) - x^2$ az $x = -4$ helyen), az összevont alakba ($-x - 6$) sokkal gyorsabb és biztonságosabb behelyettesíteni.\n2. **Negatív számot és törtet MINDIG zárójelben írj be!** Ha $x = -3$, akkor $x^2 = (-3)^2 = 9$, viszont $-x^2 = -(-3)^2 = -9$.\n3. **Törtes kifejezésnél** ellenőrizd, hogy a nevező nem lesz-e $0$!',
  },

  {
    type: 'check',
    questions: [
      {
        question: 'Mennyi a $(2x - 3)(x + 4)$ szorzat kifejtett, összevont alakja?',
        options: ['$2x^2 + 5x - 12$', '$2x^2 + 11x - 12$', '$2x^2 - 5x - 12$'],
        correct: 0,
        feedback:
          '$(2x - 3)(x + 4) = 2x^2 + 8x - 3x - 12 = 2x^2 + 5x - 12$.',
      },
      {
        question: 'Mennyi a $-x^2 + 3x - 2$ kifejezés helyettesítési értéke, ha $x = -2$?',
        options: ['$-4$', '$-12$', '$0$'],
        correct: 1,
        feedback:
          'Behelyettesítés zárójellel: $-(-2)^2 + 3\\cdot(-2) - 2 = -4 - 6 - 2 = -12$. Vigyázat: $-(-2)^2 = -(4) = -4$, nem $+4$!',
      },
      {
        question: 'Mennyi a $3x - (x - 1)(x + 2)$ kifejezés egyszerűsített alakja?',
        options: ['$-x^2 + 2x + 2$', '$-x^2 + 4x - 2$', '$-x^2 + 2x - 2$'],
        correct: 0,
        feedback:
          'Előbb zárójelen belül szorzunk: $3x - (x^2 + x - 2) = 3x - x^2 - x + 2 = -x^2 + 2x + 2$.',
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // 6. Képletek átrendezése adott változóra
  // ═══════════════════════════════════════════════════════════
  {
    type: 'section',
    title: 'Képletek átrendezése adott változóra',
  },
  {
    type: 'text',
    body: 'A képletátrendezés (más néven **egy változó kifejezése** a képletből) pontosan ugyanazokkal a mérlegelv-lépésekkel működik, mint az egyenletmegoldás: a keresett betűt az egyik oldalon **egyedül** hagyjuk, minden más betűt pedig ismert számként kezelünk.',
  },
  {
    type: 'figure',
    figure: <TrapezoidFormulaFigure />,
    caption: 'A trapéz területképletének átrendezése az a alapra: kívülről befelé alkalmazzuk az ellentétes (inverz) műveleteket.',
  },
  {
    type: 'rule',
    title: 'Képletátrendezés 4 lépéses stratégiája',
    body: '1. **Törtek eltüntetése:** Ha a képletben tört van, szorozd meg mindkét oldalt a nevezővel (feltéve, hogy nem $0$).\n2. **Keresett tag elkülönítése:** A keresett változót tartalmazó tagokat rendezd az egyik oldalra, minden más tagot a másik oldalra.\n3. **Elválasztás az együtthatótól:** Oszd el mindkét oldalt a keresett változó szorzójával (együtthatójával).\n4. **Hatvány / gyök feloldása (ha szükséges):** Ha $x^2 = A$ (és a feladatból tudjuk, hogy $x > 0$, pl. hosszúság vagy idő), akkor $x = \\sqrt{A}$.',
  },
  {
    type: 'tip',
    title: 'Ellenőrzés próbaszámokkal!',
    body: 'Ha bizonytalan vagy egy átrendezett képletben, válassz egyszerű próbaszámokat! Például a trapéznál legyen $a = 6, c = 4, m = 3$, ekkor $T = \\frac{6+4}{2}\\cdot 3 = 15$. Helyettesítsd be az átrendezett képletbe: $a = \\frac{2\\cdot 15}{3} - 4 = 10 - 4 = 6$. Egyezik!',
  },

  // ═══════════════════════════════════════════════════════════
  // 7. Fizikai és geometriai képletek átrendezése
  // ═══════════════════════════════════════════════════════════
  {
    type: 'section',
    title: 'Fizikai és geometriai képletek átrendezése',
  },
  {
    type: 'text',
    body: 'Az érettségin a képletátrendezés szinte mindig valós geometriai vagy fizikai összefüggéshez kötődik: trapéz/háromszög/kör/henger képletekhez, hőmérséklet-átszámításhoz, gyorsuló mozgáshoz, Ohm-törvényhez vagy párhuzamos ellenállásokhoz.',
  },
  {
    type: 'figure',
    figure: <PhysicsFormulasFigure />,
    caption: 'Két tipikus érettségi fizikai képlet átrendezése: a gyorsuló mozgás útja (a-ra) és a párhuzamosan kapcsolt ellenállások eredője (R-re).',
  },
  {
    type: 'rule',
    title: 'Gyakori csapda: reciprokösszeg átrendezése',
    body: 'A $\\frac{1}{R} = \\frac{1}{R_1} + \\frac{1}{R_2}$ (vagy lencsetörvény: $\\frac{1}{f} = \\frac{1}{t} + \\frac{1}{k}$) képletben **TILOS** tagonként reciprokot venni ($R \\neq R_1 + R_2$)! Helyesen:\n1. Hozd közös nevezőre az összeget: $\\frac{1}{R} = \\frac{R_2 + R_1}{R_1 R_2}$.\n2. Most már egy-egy tört áll a két oldalon, így vehetsz reciprokot: $R = \\frac{R_1 R_2}{R_1 + R_2}$.',
  },
  {
    type: 'tip',
    title: 'Ne feledd a kikötéseket!',
    body: 'Amikor egy betűvel (vagy betűs kifejezéssel) osztasz, az nem lehet $0$. Geometriai és fizikai feladatokban az oldalak, sugarak, idők, ellenállások pozitívak, így például $m > 0$, $t > 0$, $R_1 + R_2 > 0$ automatikusan teljesül; algebrai feladatban azonban mindig írd mellé a nevező nemnullaságát!',
  },

  // ═══════════════════════════════════════════════════════════
  // 8. Kiemelés a képletátrendezésben
  // ═══════════════════════════════════════════════════════════
  {
    type: 'section',
    title: 'Kiemelés a képletátrendezésben',
  },
  {
    type: 'text',
    body: 'Mi történik, ha a keresett változó **két különböző tagban** is szerepel (például a téglatest felszínében: $A = 2ab + 2ac + 2bc$, és $a$-t kell kifejezni)? Ilyenkor az a kulcslépés, hogy a keresett betűt tartalmazó tagokat egy oldalra gyűjtjük, majd **kiemeljük** belőlük a keresett betűt!',
  },
  {
    type: 'rule',
    title: 'Kiemeléses átrendezés (ha a keresett betű többször szerepel)',
    body: 'Példa: Fejezzük ki $a$-t az $A = 2ab + 2ac + 2bc$ képletből!\n1. Az $a$-t nem tartalmazó tagot átvisszük: $A - 2bc = 2ab + 2ac$.\n2. Kiemeljük $a$-t a jobb oldalon: $A - 2bc = a(2b + 2c)$.\n3. Elosztunk a zárójeles tényezővel ($b + c \\neq 0$): $a = \\frac{A - 2bc}{2(b + c)}$.',
  },

  {
    type: 'check',
    questions: [
      {
        question: 'A $T = \\frac{a + c}{2} \\cdot m$ képletből melyik adja meg helyesen a $c$ alapot?',
        options: ['$c = \\frac{2T}{m} - a$', '$c = \\frac{2T - a}{m}$', '$c = \\frac{T}{2m} - a$'],
        correct: 0,
        feedback:
          'Szorzás $2$-vel: $2T = (a + c)m$. Osztás $m$-mel: $\\frac{2T}{m} = a + c$. Kivonás $a$-val: $c = \\frac{2T}{m} - a$.',
      },
      {
        question: 'Fejezd ki $x$-et az $ax + b = cx + d$ egyenletből ($a \\neq c$)!',
        options: ['$x = \\frac{d - b}{a - c}$', '$x = \\frac{b - d}{a - c}$', '$x = \\frac{d + b}{a + c}$'],
        correct: 0,
        feedback:
          'Az $x$-es tagokat balra, a többit jobbra visszük: $ax - cx = d - b$. Kiemelés: $x(a - c) = d - b$, innen $x = \\frac{d - b}{a - c}$.',
      },
      {
        question: 'A $C = \\frac{5}{9}(F - 32)$ hőmérséklet-képletből mennyi $F$?',
        options: ['$F = \\frac{9}{5}C + 32$', '$F = \\frac{9}{5}(C + 32)$', '$F = \\frac{5}{9}C + 32$'],
        correct: 0,
        feedback:
          'Szorozzuk mindkét oldalt $\\frac{9}{5}$-del: $\\frac{9}{5}C = F - 32$, majd adjunk hozzá $32$-t: $F = \\frac{9}{5}C + 32$.',
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // 9. EMELT: Polinomok fokszáma és együtthatók összehasonlítása
  // ═══════════════════════════════════════════════════════════
  {
    type: 'section',
    levels: EMELT,
    title: 'Polinomok fokszáma és együtthatók összehasonlítása',
  },
  {
    type: 'text',
    levels: EMELT,
    body: 'Emelt szinten fontos eszköz a **polinomok fokszámának viselkedése** műveletek közben, valamint az **együtthatók összehasonlításának elve**, amellyel ismeretlen paramétereket tudunk meghatározni egy azonosságból.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Polinomok összegének és szorzatának fokszáma',
    body: 'Legyen $P(x)$ $m$-edfokú, $Q(x)$ pedig $n$-edfokú nem nulla polinom (jelölés: $\\deg P = m$, $\\deg Q = n$).\n- **Szorzat fokszáma:** $\\deg(P \\cdot Q) = m + n$ (a főegyütthatók szorzata nem lehet $0$).\n- **Összeg fokszáma:** $\\deg(P + Q) \\le \\max(m, n)$. Egyenlőség mindig fennáll, ha $m \\neq n$; ha $m = n$, a főegyütthatók kiejthetik egymást, így a fokszám csökkenhet!',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Polinomok azonossága (együtthatók összehasonlítása)',
    body: 'Két valós együtthatós polinom akkor és csak akkor vesz fel minden $x \\in \\mathbb{R}$ helyen azonos értéket, ha a rendezett alakjukban **minden azonos fokú tag együtthatója megegyezik** (vagyis minden $k$-ra $a_k = b_k$).',
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <PolynomialEqualityFigure />,
    caption: 'Az együtthatók összehasonlításával egyetlen polinom-azonosságból azonnal lineáris egyenletrendszert kapunk a paraméterekre.',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Paraméteres fokszám-csapda',
    body: 'Ha egy polinom főegyütthatója paramétert tartalmaz — például $(m^2 - 4)x^3 + (m - 2)x^2 + 5x - 1$ —, akkor **csak akkor harmadfokú**, ha $m^2 - 4 \\neq 0$, vagyis $m \\neq \\pm 2$! Ha $m = 2$, akkor az $x^3$-ös és az $x^2$-es tag is eltűnik, és a polinom csupán elsőfokú lesz ($5x - 1$).',
  },

  // ═══════════════════════════════════════════════════════════
  // 10. EMELT: Összetett, többszörös zárójeles és paraméteres kifejezések
  // ═══════════════════════════════════════════════════════════
  {
    type: 'section',
    levels: EMELT,
    title: 'Összetett, többszörös zárójeles és paraméteres kifejezések',
  },
  {
    type: 'text',
    levels: EMELT,
    body: 'A paraméteres kifejezésekben a fő változó (általában $x$) mellett egy vagy több paraméter (pl. $a, k, m, p$) is megjelenik. Ha a kifejezést $x$ hatványai szerint rendezzük, a paraméterek az **együtthatókba** kerülnek — ez alapvető a paraméteres egyenletek és függvények vizsgálatánál.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Rendezés egy kiválasztott változó szerint',
    body: 'Példa: Rendezzük $x$ csökkenő hatványai szerint a $(x - p)(2x + 3) - p(x - p)$ kifejezést!\n1. Felbontás: $2x^2 + 3x - 2px - 3p - px + p^2$.\n2. Csoportosítás $x$ hatványai szerint: $2x^2 + (3 - 3p)x + (p^2 - 3p)$.\nÍgy azonnal leolvasható, hogy $x^2$ együtthatója $2$, $x$ együtthatója $3 - 3p$, a konstans tag pedig $p^2 - 3p$.',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Függetlenség bizonyítása',
    body: 'Gyakori emelt feladat: „Mutasd meg, hogy a kifejezés értéke független $x$-től (vagy $a$-tól)!” Ilyenkor bontsd fel a zárójeleket és vond össze az egynemű tagokat: az összes $x$-et tartalmazó tagnak **ki kell ejtenie egymást**, így a végeredmény egy $x$-et nem tartalmazó szám vagy kifejezés lesz.',
  },

  // ═══════════════════════════════════════════════════════════
  // 11. EMELT: Több helyen szereplő változó kifejezése
  // ═══════════════════════════════════════════════════════════
  {
    type: 'section',
    levels: EMELT,
    title: 'Több helyen szereplő változó kifejezése',
  },
  {
    type: 'text',
    levels: EMELT,
    body: 'A nehezebb emelt szintű képletátrendezésekben a keresett változó egyszerre szerepel **számlálóban és nevezőben**, például $y = \\frac{2x + 3}{x - 1}$ (lineáris törtfüggvény inverzének meghatározásakor pontosan ezt csinálod!).',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Számlálóban és nevezőben is szereplő változó kifejezése',
    body: 'Fejezzük ki $x$-et az $y = \\frac{ax + b}{cx + d}$ egyenletből ($cx + d \\neq 0$):\n1. **Szorzás a nevezővel:** $y(cx + d) = ax + b$.\n2. **Zárójelfelbontás:** $cxy + dy = ax + b$.\n3. **$x$-es tagok egy oldalra:** $cxy - ax = b - dy$.\n4. **Kiemelés és osztás:** $x(cy - a) = b - dy \\implies x = \\frac{b - dy}{cy - a}$ ($cy \\neq a$).',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Aranyszabály az ellenőrzéshez',
    body: 'A kész képlet jobb oldalán a keresett változó **egyetlen egyszer sem szerepelhet**! Ha például $x = \\frac{3 + xy}{2}$ maradt a végén, akkor még nem fejezted ki $x$-et — vissza kell vinni az $xy$ tagot a bal oldalra és kiemelni!',
  },

  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'Ha $(a + 2)x^2 + (b - 3)x + c = 5x^2 - x + 4$ minden valós $x$-re teljesül, mennyi $a + b + c$?',
        options: ['$9$', '$10$', '$8$'],
        correct: 0,
        feedback:
          'Az együtthatók összehasonlításából: $a + 2 = 5 \\implies a = 3$; $b - 3 = -1 \\implies b = 2$; $c = 4$. Összegük: $3 + 2 + 4 = 9$.',
      },
      {
        question: 'Fejezd ki $x$-et az $y = \\frac{x + 2}{x - 3}$ képletből ($x \\neq 3, y \\neq 1$)!',
        options: ['$x = \\frac{3y + 2}{y - 1}$', '$x = \\frac{2 - 3y}{y - 1}$', '$x = \\frac{3y - 2}{y + 1}$'],
        correct: 0,
        feedback:
          '$y(x - 3) = x + 2 \\implies xy - 3y = x + 2 \\implies xy - x = 3y + 2 \\implies x(y - 1) = 3y + 2 \\implies x = \\frac{3y + 2}{y - 1}$.',
      },
      {
        question: 'Melyik $p$ valós számra lesz a $P(x) = (p^2 - 9)x^3 + (p - 3)x^2 + 4x + 1$ polinom pontosan másodfokú?',
        options: ['$p = 3$', '$p = -3$', '$p = 3$ és $p = -3$'],
        correct: 1,
        feedback:
          'Másodfokúsághoz $p^2 - 9 = 0$ ($p = 3$ vagy $p = -3$) ÉS $p - 3 \\neq 0$ szükséges. Ha $p = 3$, az $x^2$-es tag is eltűnik; $p = -3$ esetén viszont $-6x^2 + 4x + 1$, ami pontosan másodfokú.',
      },
      {
        question: 'Ha $\\deg P = 3$ és $\\deg Q = 4$, akkor mennyi $\\deg(P \\cdot Q)$ és $\\deg(P + Q)$?',
        options: ['$\\deg(P \\cdot Q) = 7$ és $\\deg(P + Q) = 4$', '$\\deg(P \\cdot Q) = 12$ és $\\deg(P + Q) = 7$', '$\\deg(P \\cdot Q) = 7$ és $\\deg(P + Q) \\le 3$'],
        correct: 0,
        feedback:
          'Szorzáskor a fokszámok összeadódnak ($3 + 4 = 7$). Összeadáskor eltérő fokszámoknál a nagyobbik marad meg, mert a $4$-edfokú tagot semmi nem ejtheti ki ($\\max(3, 4) = 4$).',
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // Összefoglalás és átvezetés
  // ═══════════════════════════════════════════════════════════
  {
    type: 'summary',
    items: [
      '**Egynemű tagok** összevonásánál csak az együtthatókat adjuk össze, a betűs rész változatlan marad.',
      '**Zárójel előtti mínusz** minden belső tag előjelét megfordítja; szorzat előtti mínusznál előbb zárójelen belül szorozz!',
      '**Polinomok szorzása:** minden tagot minden taggal megszorzunk ($m \\cdot n$ tag), majd összevonjuk az egyneműeket.',
      '**Helyettesítési értéknél** előbb egyszerűsíts, és a negatív számot/törtet mindig **zárójelben** írd be ($-x^2 \\neq (-x)^2$)!',
      '**Képletátrendezés:** törtek eltüntetése → keresett tagok egy oldalra → kiemelés (ha többször szerepel) → osztás az együtthatóval.',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Polinomok fokszáma:** $\\deg(P \\cdot Q) = \\deg P + \\deg Q$, míg $\\deg(P + Q) \\le \\max(\\deg P, \\deg Q)$; paraméteres főegyütthatónál mindig vizsgáld a $0$ esetet!',
      '**Együtthatók összehasonlítása:** két polinom pontosan akkor azonos minden $x$-re, ha minden azonos fokú tag együtthatója egyenlő.',
      '**Számlálóban és nevezőben is szereplő változó:** szorozz a nevezővel, bontsd fel a zárójelet, gyűjtsd egy oldalra a keresett betűt, emeld ki, és ossz el (a nevező kikötésével).',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Most nézd meg a **Kidolgozott feladatok** fülön a lépésről lépésre megoldott példákat, a tipikus érettségi hibákat és a pontozott vizsgafeladatokat!',
  },
];
