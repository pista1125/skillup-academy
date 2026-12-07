import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  CancelWarningCard,
  CommonDenominatorLcm,
  CompoundFractionMethods,
  DivisionReciprocalDomain,
  DomainNumberLine,
  MinusBeforeFractionTrap,
  OppositeFactorsTrick,
  SimplifyThreeSteps,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 5.3 Algebrai törtek – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const algebraiTortekTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `Középszinten az algebrai törtek az **I. részben 2–4 pontos** feladatként, illetve a **II. részben egyenletek, függvények és szöveges feladatok** részeként jelennek meg. A két legfontosabb elvárás: tudd pontosan megadni az **értelmezési tartományt** (mely számokra lesz a nevező $0$), és tudd **egyszerűsíteni** a törtet szorzattá alakítással (kiemelés, nevezetes azonosságok). Az érettségi javítási útmutatóban a kikötés hiánya vagy az összeg tagjával való tiltott egyszerűsítés **azonnal pontvesztéssel** jár.`,
    typicalTasks: [
      'Adja meg a $\\dfrac{x + 5}{x^2 - 9}$ algebrai tört értelmezési tartományát a valós számok halmazán!',
      'Egyszerűsítse a $\\dfrac{x^2 - 16}{x^2 + 4x}$ törtet! Adja meg a kikötést is!',
      'Egyszerűsítse a $\\dfrac{2x - 6}{9 - x^2}$ kifejezést ($x \\ne 3, x \\ne -3$)!',
      'Számítsa ki a $\\dfrac{x^2 - 4x + 4}{x^2 - 4}$ kifejezés értékét, ha $x = 2026$!',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten az algebrai törtek önálló, **összetett átalakítási feladatként** (gyakran 4–6 pontos részkérdésként vagy 12–16 pontos feladat részeként) és **törtes egyenletek, egyenlőtlenségek, függvényvizsgálat** alapjaként szerepelnek. Biztosan kell kezelned a **közös nevezőre hozást** tényezőkre bontással, a **kivonásnál a törtvonal előtti mínuszjelet**, az **osztás extra kikötését**, az **emeletes törteket**, valamint a **paraméteres** és feltételes átalakításokat (például mikor vesz fel egy tört egész értéket, vagy hogyan fejezhető ki $x^2 + \\frac{1}{x^2}$ az $x + \\frac{1}{x}$ segítségével).`,
    typicalTasks: [
      'Végezze el a kijelölt műveleteket és egyszerűsítsen: $\\dfrac{x}{x - 2} - \\dfrac{x + 4}{x^2 - 2x}$! Adja meg az értelmezési tartományt!',
      'Egyszerűsítse a $\\dfrac{x^2 - 9}{x^2 - 4x + 4} : \\dfrac{x + 3}{x - 2}$ kifejezést az értelmezési tartomány megadásával!',
      'Alakítsa egyszerűbb alakra a $\\dfrac{1 - \\frac{1}{a^2}}{1 + \\frac{1}{a}}$ emeletes törtet!',
      'Mely $n$ egész számokra lesz a $\\dfrac{2n + 7}{n + 1}$ tört értéke egész szám?',
    ],
  },
  {
    type: 'text',
    body: `Az algebrai törtek ugyanazokkal a szabályokkal működnek, mint a közönséges törtek, csak itt számok helyett **betűkifejezések (polinomok)** állnak a számlálóban és a nevezőben. Egyetlen, de annál fontosabb újdonság van: a nevező értéke a változó értékétől függ, ezért **mielőtt bármit számolnál**, ki kell zárnod azokat a számokat, amelyekre a nevező $0$ lenne.`,
  },

  // ── 1. Mi az algebrai tört, és mi az értelmezési tartománya? ──
  { type: 'section', title: 'Mi az algebrai tört, és mi az értelmezési tartománya?' },
  {
    type: 'definition',
    term: 'Algebrai tört és értelmezési tartomány',
    body: `**Algebrai törtnek** nevezzük két algebrai kifejezés (jellemzően két polinom) hányadosát:

$$
\\frac{A(x)}{B(x)}
$$

A tört **értelmezési tartománya** ($D$) azon valós számok halmaza, amelyekre a kifejezésnek van értelme, vagyis amelyekre a **nevező nem egyenlő nullával**:

$$
B(x) \\ne 0.
$$

A nevező zérushelyeit **kizárt értékeknek** nevezzük, a $B(x) \\ne 0$ feltételt pedig **kikötésnek**.`,
  },
  {
    type: 'text',
    body: `Nullával nem tudunk osztani, ezért minden algebrai tört vizsgálata a **nevező nullává válásának megkeresésével** kezdődik. A számláló nyugodtan lehet $0$ — ha a számláló $0$, a nevező pedig nem $0$, akkor a tört értéke egyszerűen $0$.`,
  },
  {
    type: 'rule',
    title: 'Hogyan keressük meg az értelmezési tartományt?',
    body: `1. Írd fel a nevezőt egyenlőnek nullával: $B(x) = 0$.
2. Oldd meg az egyenletet (elsőfokú egyenlet, kiemelés, nevezetes azonosság vagy másodfokú megoldóképlet segítségével).
3. A kapott gyököket **zárd ki** a valós számok halmazából: pl. $x \\in \\mathbb{R} \\setminus \\{-2;\\ 3\\}$, röviden $x \\ne -2$ és $x \\ne 3$.

Ha a nevezőnek **nincs valós gyöke** (például $x^2 + 1$ vagy $x^2 + 4$, hiszen $x^2 \\ge 0$ miatt ezek mindig pozitívak), akkor **minden valós számra** értelmezett a tört: $D = \\mathbb{R}$.`,
  },
  {
    type: 'figure',
    figure: (
      <DomainNumberLine
        from={-4}
        to={5}
        excluded={[
          { value: -2, label: '−2' },
          { value: 3, label: '3' },
        ]}
        title="A (x + 1) / ((x + 2)(x − 3)) tört értelmezési tartománya"
      />
    ),
    caption: 'A nevező $(x + 2)(x - 3) = 0$, ha $x = -2$ vagy $x = 3$. Ezt a két pontot **üres karikával** kizárjuk, a számegyenes összes többi pontján a tört értelmezett: $D = \\mathbb{R} \\setminus \\{-2;\\ 3\\}$.',
  },
  {
    type: 'tip',
    title: 'Kikötést MINDIG a kiinduló alakból írj!',
    body: `Soha ne várj a kikötéssel az egyszerűsítés végéig! A $\\dfrac{x^2 - 9}{x - 3}$ tört egyszerűsítve $x + 3$, amelybe az $x = 3$ már behelyettesíthető lenne — csakhogy az **eredeti tört** nevezője $x = 3$ esetén $0$! A két kifejezés csak $x \\ne 3$ esetén egyenlő.`,
  },

  // ── 2. Egyszerűsítés: csak szorzattal, összeggel SOHA! ───────
  { type: 'section', title: 'Egyszerűsítés: csak szorzattal, összeggel SOHA!' },
  {
    type: 'text',
    body: `Az algebrai törtek témakörének **leggyakoribb és legsúlyosabb hibája**, amikor valaki a számlálóban és a nevezőben álló **összeadandó tagokat** húz ki egymással. Törtet egyszerűsíteni azt jelenti, hogy a számlálót és a nevezőt **ugyanazzal a nem nulla kifejezéssel osztjuk**. Ez pontosan akkor működik, ha az a kifejezés mindkét helyen **szorzótényező**.`,
  },
  {
    type: 'figure',
    figure: <CancelWarningCard />,
    caption: 'Csak **szorzótényezővel** szabad egyszerűsíteni! Összeg vagy különbség egyetlen tagját kihúzni szigorúan tilos — egyetlen próbabehelyettesítés (pl. $x = 1$) azonnal lebuktatja a hibát.',
  },
  {
    type: 'rule',
    title: 'Az egyszerűsítés alaptörvénye',
    body: `Ha $C \\ne 0$ és $B \\ne 0$, akkor:

$$
\\frac{A \\cdot C}{B \\cdot C} = \\frac{A}{B}.
$$

Összegnél ez **NEM** igaz: $\\dfrac{A + C}{B + C} \\ne \\dfrac{A}{B}$ és $\\dfrac{A + C}{C} \\ne A$!
Ha összeg van a számlálóban, akkor csak **külön-külön osztva** bonthatod szét: $\\dfrac{x + 2}{x} = \\dfrac{x}{x} + \\dfrac{2}{x} = 1 + \\dfrac{2}{x}$ ($x \\ne 0$).`,
  },
  {
    type: 'tip',
    title: 'A „húzd ki a fejedben” teszt',
    body: `Mielőtt áthúzol egy tényezőt a számlálóban és a nevezőben, kérdezd meg magadtól: **„A törtvonal fölött és alatt is szorzás a legkülső művelet?”** Ha bárhol $+$ vagy $-$ van zárójelen kívül, még NEM egyszerűsíthetsz — előbb szorzattá kell alakítani!`,
  },

  // ── 3. Az egyszerűsítés három lépése ─────────────────────────
  { type: 'section', title: 'Az egyszerűsítés három lépése' },
  {
    type: 'text',
    body: `Minden egyszerűsítési feladat ugyanarra a biztos, háromlépéses koreográfiára épül. Ha ezt a sorrendet betartod, egyetlen kikötést sem felejtesz le, és biztosan a legegyszerűbb alakra jutsz.`,
  },
  {
    type: 'figure',
    figure: <SimplifyThreeSteps />,
    caption: 'A biztos sorrend: **1. Kikötés** a kiinduló nevezőre → **2. Szorzattá alakítás** felül és alul → **3. Egyszerűsítés** a közös tényezővel. Figyeld meg, hogy az $x \\ne 3$ kikötés a végén is megmarad!',
  },
  {
    type: 'rule',
    title: 'Az egyszerűsítés receptje (3 lépés)',
    body: `1. **Kikötés:** Állapítsd meg, mikor $0$ a kiinduló nevező (gyakran célszerű előbb a nevezőt szorzattá alakítani, hogy leolvashasd a gyököket, és **még az egyszerűsítés előtt** felírni a kikötést!).
2. **Szorzattá alakítás:** Alakítsd szorzattá a számlálót és a nevezőt is.
3. **Egyszerűsítés:** Oszd el a számlálót és a nevezőt a közös nem nulla tényezőkkel. Ha a számlálóban minden tényező kiesik, **1 marad** (nem 0!).`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Mi a $\\dfrac{x - 4}{x^2 - 16}$ algebrai tört értelmezési tartománya?',
        options: ['$x \\ne 4$', '$x \\ne 4$ és $x \\ne -4$', '$x \\ne 16$'],
        correct: 1,
        feedback: 'A nevező $x^2 - 16 = (x - 4)(x + 4) = 0$, amelynek két gyöke van: $x = 4$ és $x = -4$. Mindkettőt ki kell zárni, akkor is, ha $(x - 4)$-gyel később egyszerűsítünk!',
      },
      {
        question: 'Mi a $\\dfrac{3x + 6}{3}$ tört egyszerűsített alakja?',
        options: ['$x + 6$', '$x + 2$', '$3x + 2$'],
        correct: 1,
        feedback: 'Előbb kiemelünk a számlálóból: $\\dfrac{3(x + 2)}{3} = x + 2$. Ha csak a $3x$-ből húztuk volna ki a 3-ast ($x + 6$), a 6-ot nem osztottuk volna el!',
      },
      {
        question: 'Mi lesz a $\\dfrac{x + 5}{x^2 + 5x}$ tört egyszerűsített alakja ($x \\ne 0, x \\ne -5$)?',
        options: ['$\\dfrac{1}{x}$', '$x$', '$\\dfrac{0}{x}$'],
        correct: 0,
        feedback: 'A nevező $x(x + 5)$. Az $(x + 5)$ tényezővel osztva felül **1** marad, alul $x$, tehát az eredmény $\\dfrac{1}{x}$. (Nem $x$ és főleg nem $0$!)',
      },
    ],
  },

  // ── 4. Szorzattá alakítás az egyszerűsítésben ────────────────
  { type: 'section', title: 'Szorzattá alakítás az egyszerűsítésben' },
  {
    type: 'text',
    body: `Az algebrai törtek egyszerűsítéséhez pontosan a **5.2-es altéma (Nevezetes azonosságok, szorzattá alakítás)** eszköztárát használjuk. Érdemes mindig ugyanabban a sorrendben végignézni a négy módszert, mert a kiemelés sokszor „felszínre hozza” a rejtett nevezetes azonosságot.`,
  },
  {
    type: 'rule',
    title: 'A szorzattá alakítás 4 lépcsős sorrendje',
    body: `1. **Kiemelés** (mindig ezzel kezdj!): pl. $2x^2 - 8 = 2(x^2 - 4)$, vagy $3x^2 - 6x = 3x(x - 2)$.
2. **Nevezetes azonosságok:**
   - Négyzetek különbsége: $a^2 - b^2 = (a - b)(a + b)$
   - Teljes négyzet: $a^2 \\pm 2ab + b^2 = (a \\pm b)^2$
   - (Emelten) Köbök összege/különbsége: $a^3 \\pm b^3 = (a \\pm b)(a^2 \\mp ab + b^2)$
3. **Másodfokú kifejezés gyöktényezős alakja:** $ax^2 + bx + c = a(x - x_1)(x - x_2)$, ahol $x_1, x_2$ a gyökök (Viète-formulákkal gyakran fejben is megy: $x^2 - 5x + 6 = (x - 2)(x - 3)$).
4. **Csoportosítás** (4 tagnál): pl. $ax + ay + bx + by = a(x + y) + b(x + y) = (a + b)(x + y)$.`,
  },
  {
    type: 'tip',
    title: 'A nevező sokszor megsúgja a számláló egyik tényezőjét!',
    body: `Ha egy érettségi feladatban a $\\dfrac{x^2 - 7x + 12}{x - 3}$ törtet kell egyszerűsítened, gyanakodj, hogy a számláló egyik tényezője éppen $(x - 3)$! Ellenőrizd behelyettesítéssel: $3^2 - 7\\cdot 3 + 12 = 9 - 21 + 12 = 0$ — valóban gyöke! Így a másik tényező már ránézésre $(x - 4)$.`,
  },

  // ── 5. Ellentett tényezők trükkje ────────────────────────────
  { type: 'section', title: 'Ellentett tényezők trükkje' },
  {
    type: 'text',
    body: `Nagyon gyakori, hogy szorzattá alakítás után a számlálóban $(x - 3)$, a nevezőben pedig $(3 - x)$ jelenik meg. Ezek **nem egyenlők**, hanem egymás **ellentettjei** — ha az egyikből kiemelsz egy $(-1)$-et, pontosan a másikat kapod.`,
  },
  {
    type: 'figure',
    figure: <OppositeFactorsTrick />,
    caption: 'Két ellentett különbség hányadosa mindig **$-1$** (feltéve, hogy nem $0$). A mínuszjelet kiteheted a tört elé, a számlálóba vagy a nevezőbe — de csak **egy** helyre!',
  },
  {
    type: 'rule',
    title: 'Ellentett tényezők szabálya',
    body: `Bármely $a \\ne b$ valós számokra:

$$
a - b = -(b - a), \\qquad \\text{ezért} \\qquad \\frac{a - b}{b - a} = -1.
$$

Összegnél viszont a sorrend mindegy: $a + b = b + a$, ezért $\\dfrac{a + b}{b + a} = +1$ ($a \\ne -b$).
Négyzetre emelésnél is eltűnik a mínusz: $(a - b)^2 = (b - a)^2$, ezért $\\dfrac{(a - b)^2}{(b - a)^2} = +1$ ($a \\ne b$).`,
  },
  {
    type: 'tip',
    title: 'Rendezd csökkenő hatványok szerint!',
    body: `Ha a kifejezésben keveredik a $9 - x^2$ és az $x^2 - 3x$, emelj ki $(-1)$-et a $9 - x^2$-ből: $9 - x^2 = -(x^2 - 9) = -(x - 3)(x + 3)$. Így minden tényező $x$-szel kezdődik, és sokkal kevesebb az előjelhiba.`,
  },

  // ── 6. Helyettesítési érték és gyors ellenőrzés ──────────────
  { type: 'section', title: 'Helyettesítési érték és gyors ellenőrzés' },
  {
    type: 'text',
    body: `Az érettségin sokszor egy látszólag hatalmas számmal (pl. $x = 2026$ vagy $x = \\sqrt{5} - 1$) kell kiszámítani egy tört értékét. Ilyenkor **SOHA ne helyettesíts be rögtön** — előbb egyszerűsítsd a törtet, és csak a legegyszerűbb alakba helyettesíts! (Persze ellenőrizd, hogy az adott szám benne van-e az értelmezési tartományban.)`,
  },
  {
    type: 'rule',
    title: 'Próbabehelyettesítés: 15 másodperces hibavadászat',
    body: `Bármely algebrai törtes átalakításodat leellenőrizheted egy **okosan választott számmal** (olyan számmal, amelyre egyik nevező sem $0$, és kerüld a $0$-t, $1$-et, $-1$-et, mert azoknál véletlenül is egyezhet két különböző kifejezés — a **$x = 2$** vagy **$x = 5$** általában remek!).

1. Helyettesítsd be a választott számot a **kiinduló kifejezésbe**.
2. Helyettesítsd be ugyanazt a számot a **végeredményedbe**.
3. Ha a két szám **nem egyezik**, 100%, hogy hibáztál valahol (gyakran előjelhiba!).`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Mennyi a $\\dfrac{x - 5}{5 - x}$ tört értéke, ha $x = 2026$?',
        options: ['$1$', '$-1$', '$2021$'],
        correct: 1,
        feedback: 'Mivel $x = 2026 \\ne 5$, az ellentett tényezők szabálya szerint $\\dfrac{x - 5}{5 - x} = -1$ minden $x \\ne 5$ esetén.',
      },
      {
        question: 'Egyszerűsítve mit kapunk a $\\dfrac{(x - 2)^2}{(2 - x)^2}$ törtből ($x \\ne 2$)?',
        options: ['$-1$', '$1$', '$x - 2$'],
        correct: 1,
        feedback: 'Mivel $(2 - x) = -(x - 2)$, négyzetre emeléskor $(-1)^2 = +1$, tehát $(2 - x)^2 = (x - 2)^2$. A hányadosuk $+1$.',
      },
      {
        question: 'Mennyi a $\\dfrac{x^2 - 1}{x - 1}$ kifejezés értéke, ha $x = 999$?',
        options: ['$1000$', '$998$', '$999$'],
        correct: 0,
        feedback: 'Egyszerűsítve ($x \\ne 1$): $\\dfrac{(x - 1)(x + 1)}{x - 1} = x + 1$. Behelyettesítve $x = 999$-et: $999 + 1 = 1000$.',
      },
    ],
  },

  // ── 7. Algebrai törtek szorzása és osztása (EMELT) ───────────
  { type: 'section', title: 'Algebrai törtek szorzása és osztása', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Algebrai törtek **szorzásánál** számlálót a számlálóval, nevezőt a nevezővel szorzunk — de a gyakorlatban **SOHA ne szorozd be előre a polinomokat**! Ehelyett minden számlálót és nevezőt **alakíts szorzattá**, írd egyetlen közös törtvonalra, és egyszerűsíts keresztben és függőlegesen is.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Szorzás és osztás szabálya + a rejtett 3. kikötés',
    body: `**Szorzás:** ($B \\ne 0$ és $D \\ne 0$)
$$
\\frac{A}{B} \\cdot \\frac{C}{D} = \\frac{A \\cdot C}{B \\cdot D}.
$$

**Osztás:** Törttel úgy osztunk, hogy a **reciprokával szorzunk**:
$$
\\frac{A}{B} : \\frac{C}{D} = \\frac{A}{B} \\cdot \\frac{D}{C} = \\frac{A \\cdot D}{B \\cdot C}.
$$

**FONTOS (emelt érettségi kedvenc csapdája!):** Osztásnál **HÁROM** kikötés kell:
1. $B \\ne 0$ (az első tört nevezője),
2. $D \\ne 0$ (a második tört eredeti nevezője),
3. **$C \\ne 0$** (a második tört számlálója — mert a reciprokban nevezővé válik, és különben nullával osztanánk!).`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <DivisionReciprocalDomain />,
    caption: 'Osztásnál az osztó tört **számlálója ($C$) is** tiltott zérushelyeket ad! Mindhárom kifejezést ($B, D, C$) meg kell vizsgálni az egyszerűsítés előtt.',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Mindig előbb tényezőkre bonts, csak utána szorozz!',
    body: `Ha például $\\dfrac{x^2 - 4}{x + 3} \\cdot \\dfrac{x^2 + 3x}{x - 2}$ a feladat, ne szorozd be az $(x^2 - 4)(x^2 + 3x)$ polinomot negyedfokúvá! Bontsd fel: $\\dfrac{(x - 2)(x + 2)}{x + 3} \\cdot \\dfrac{x(x + 3)}{x - 2}$, egyszerűsíts $(x - 2)$-vel és $(x + 3)$-mal, és azonnal kész: $x(x + 2)$ (kikötés: $x \\ne -3, x \\ne 2$).`,
  },

  // ── 8. Közös nevező (LKKT) megtalálása (EMELT) ───────────────
  { type: 'section', title: 'Közös nevező (LKKT) megtalálása', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Összeadásnál és kivonásnál a nevezőknek egyformának kell lenniük. Ha nem azok, **közös nevezőre kell hozni** a törteket. A két nevező puszta összeszorzása is ad közös nevezőt, de feleslegesen magas fokszámú, nehezen kezelhető kifejezést eredményez. Ehelyett mindig a **legkisebb közös többszöröst (LKKT)** keressük tényezőkre bontással.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <CommonDenominatorLcm />,
    caption: 'Mindkét nevezőt szorzattá bontjuk. A közös tényezőt ($(x - 2)$) **csak egyszer** (a nagyobb kitevővel) vesszük bele az LKKT-ba, mellé pedig az összes többi tényezőt.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A legkisebb közös nevező (LKKT) 3 lépése',
    body: `1. **Bontsd szorzattá** az összes nevezőt! (Ha két nevező egymás ellentettje, pl. $x - 2$ és $2 - x$, emelj ki $(-1)$-et az egyikből — így máris megegyeznek!)
2. **Állítsd össze az LKKT-t:** minden előforduló különböző tényezőt írj le a **legnagyobb előforduló hatványán** (pl. ha az egyikben $(x - 1)$, a másikban $(x - 1)^2$ van, akkor $(x - 1)^2$ kell).
3. **Bővíts:** minden tört számlálóját és nevezőjét szorozd meg azokkal a tényezőkkel, amelyek az adott tört nevezőjéből **hiányoznak** a közös nevezőhöz.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'A nevezőt hagyd szorzat alakban!',
    body: `Közös nevezőre hozás után **ne szorozd be a közös nevezőt**! Hagyd tényezőkre bontott alakban, pl. $x(x - 2)(x + 2)$, mert a feladat végén így látod meg azonnal, hogy a számlálóval lehet-e még egyszerűsíteni.`,
  },

  // ── 9. Algebrai törtek összeadása és kivonása (EMELT) ────────
  { type: 'section', title: 'Algebrai törtek összeadása és kivonása', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Miután a törtek közös nevezőn vannak, a számlálókat összeadjuk vagy kivonjuk, a közös nevezőt pedig változatlanul hagyjuk. A művelet során két dologra kell különösen vigyázni: a **törtvonal előtti mínuszjelre** és a **végeredmény utólagos egyszerűsítésére**.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <MinusBeforeFractionTrap />,
    caption: 'Kivonásnál a második tört számlálóját **mindig tedd zárójelbe**, mielőtt egy törtvonalra írod őket! A mínuszjel a zárójelben lévő **összes tag** előjelét megfordítja.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Összeadás és kivonás teljes menete',
    body: `1. **Kikötés** az összes nevezőre.
2. **Közös nevező (LKKT)** meghatározása szorzattá alakítással.
3. **Bővítés**, majd egy törtvonalra írás: a kivont tört számlálója elé **zárójel** kerül!
4. A **számlálóban** bontsd fel a zárójeleket és vonj össze; a **nevezőt** hagyd szorzat alakban.
5. **Végső ellenőrzés:** nézd meg, szorzattá alakítható-e az új számláló, és lehet-e még **egyszerűsíteni** a nevező valamelyik tényezőjével!`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'Mi a $\\dfrac{x + 1}{x - 2} : \\dfrac{x - 3}{x + 4}$ kifejezés teljes értelmezési tartománya?',
        options: [
          '$x \\ne 2$ és $x \\ne -4$',
          '$x \\ne 2,\\ x \\ne -4$ és $x \\ne 3$',
          '$x \\ne 2,\\ x \\ne -4,\\ x \\ne 3$ és $x \\ne -1$',
        ],
        correct: 1,
        feedback: 'Osztásnál 3 kikötés kell: az 1. nevező $x - 2 \\ne 0 \\Rightarrow x \\ne 2$, a 2. nevező $x + 4 \\ne 0 \\Rightarrow x \\ne -4$, ÉS az osztó számlálója $x - 3 \\ne 0 \\Rightarrow x \\ne 3$. Az első tört számlálója ($x + 1$) lehet $0$!',
      },
      {
        question: 'Mennyi a $\\dfrac{2x + 3}{x - 1} - \\dfrac{x - 5}{x - 1}$ különbség ($x \\ne 1$)?',
        options: ['$\\dfrac{x - 2}{x - 1}$', '$\\dfrac{x + 8}{x - 1}$', '$\\dfrac{x - 8}{x - 1}$'],
        correct: 1,
        feedback: 'Egy törtvonalra írva zárójellel: $\\dfrac{(2x + 3) - (x - 5)}{x - 1} = \\dfrac{2x + 3 - x + 5}{x - 1} = \\dfrac{x + 8}{x - 1}$. A $-(-5) = +5$ miatt $3 + 5 = 8$!',
      },
      {
        question: 'Mi a legkisebb közös nevezője a $\\dfrac{1}{x^2 - 9}$ és $\\dfrac{1}{x^2 + 3x}$ törteknek?',
        options: ['$x(x - 3)(x + 3)$', '$(x^2 - 9)(x^2 + 3x)$', '$x(x + 3)$'],
        correct: 0,
        feedback: 'Az 1. nevező $(x - 3)(x + 3)$, a 2. nevező $x(x + 3)$. A közös $(x + 3)$ tényezőt egyszer vesszük, mellé az $x$-et és az $(x - 3)$-at: $x(x - 3)(x + 3)$.',
      },
    ],
  },

  // ── 10. Összetett (emeletes) törtek egyszerűsítése (EMELT) ───
  { type: 'section', title: 'Összetett (emeletes) törtek egyszerűsítése', levels: EMELT },
  {
    type: 'definition',
    levels: EMELT,
    term: 'Összetett (emeletes) tört',
    body: `**Emeletes törtnek** nevezzük az olyan algebrai törtet, amelynek a számlálójában és/vagy a nevezőjében is szerepelnek algebrai törtek. A legnagyobb (leghosszabb) törtvonal a **főtörtvonal**, amely osztást jelöl.

**Kikötés:** nemcsak a belső törtek nevezői nem lehetnek $0$-k, hanem a **főtörtvonal alatti teljes nevező** sem lehet $0$!`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <CompoundFractionMethods />,
    caption: 'Mindkét módszer ugyanarra az eredményre vezet. A **B) módszer** (bővítés a belső nevezők LKKT-jával) gyakran feleannyi írással, egyetlen lépésben „eltünteti az emeleteket”.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Két bevált módszer emeletes törtekre',
    body: `**A) Közös nevező → Osztás:**
1. Hozd külön-külön egyetlen törtre a főtörtvonal fölötti (számláló) és alatti (nevező) részt.
2. Írd át a főtörtvonalat osztásra, majd szorozz a reciprokkal és egyszerűsíts.

**B) Bővítés a belső nevezők LKKT-jával (gyorsabb!):**
1. Keresd meg a kis (belső) törtek nevezőinek legkisebb közös többszörösét ($L$).
2. Szorozd meg a főtörtvonal fölötti **minden tagot** és alatti **minden tagot** is $L$-lel!
3. Ezzel minden belső nevező kiesik, és egyetlen sima algebrai tört marad, amit már csak szorzattá alakítasz és egyszerűsítesz.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Főtörtvonal = hosszabb vonal az egyenlőségjel magasságában',
    body: `Ha kézzel írsz emeletes törtet a dolgozatban, a **főtörtvonalat mindig rajzold hosszabbra**, pontosan az $=$ jel vonalába! Így nem kevered össze a $\\dfrac{\\frac{a}{b}}{c} = \\dfrac{a}{bc}$ és a $\\dfrac{a}{\\frac{b}{c}} = \\dfrac{ac}{b}$ kifejezéseket.`,
  },

  // ── 11. Paraméteres és feltételes törtes feladatok (EMELT) ───
  { type: 'section', title: 'Paraméteres és feltételes törtes feladatok', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Az emelt szintű érettségin két klasszikus típusfeladat gyakran épít az algebrai törtek ügyes átalakítására: amikor egy tört **egész értéket** vesz fel, illetve amikor **reciprokos összegek** ($x + \\frac{1}{x}$) hatványait kell kiszámítani.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Egész rész leválasztása (mikor egész a tört?)',
    body: `Ha meg kell keresned, mely $n$ egész számokra egész a $\\dfrac{an + b}{cn + d}$ tört, **válaszd le az egész részt** (polinomosztással vagy a számláló ügyes szétszedésével), úgy hogy a számlálóban már csak **állandó szám** maradjon!

Például:
$$
\\frac{2n + 7}{n + 1} = \\frac{2(n + 1) + 5}{n + 1} = 2 + \\frac{5}{n + 1}.
$$

Ez pontosan akkor egész, ha $n + 1$ **osztója** az $5$-nek (a negatív osztókat se felejtsd el!): $n + 1 \\in \\{-5;\\ -1;\\ 1;\\ 5\\}$, ahonnan $n \\in \\{-6;\\ -2;\\ 0;\\ 4\\}$.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Reciprokos azonosságok (x + 1/x trükk)',
    body: `Ha ismert $x + \\dfrac{1}{x} = k$ (vagy $x - \\dfrac{1}{x} = k$), a négyzetek és köbök összegét **az $x$ kiszámítása nélkül** megkaphatod:

$$
x^2 + \\frac{1}{x^2} = \\left(x + \\frac{1}{x}\\right)^2 - 2 = k^2 - 2
$$

$$
x^3 + \\frac{1}{x^3} = \\left(x + \\frac{1}{x}\\right)^3 - 3\\left(x + \\frac{1}{x}\\right) = k^3 - 3k.
$$

Ugyanez mínusszal: $\\left(x - \\dfrac{1}{x}\\right)^2 = x^2 - 2 + \\dfrac{1}{x^2}$, tehát $x^2 + \\dfrac{1}{x^2} = \\left(x - \\dfrac{1}{x}\\right)^2 + 2$.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Negatív osztókat ne felejts el!',
    body: `Az egész rész leválasztásánál az $5$ egész osztói nem csak az $1$ és az $5$, hanem a **$-1$ és a $-5$** is! Ha a feladat „egész számokat” kér (nem „pozitív egészeket”), mindig vedd bele a negatív osztókat is.`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'Mivel egyenlő a $\\dfrac{1 - \\frac{1}{x}}{1 + \\frac{1}{x}}$ emeletes tört ($x \\ne 0, x \\ne -1$)?',
        options: ['$\\dfrac{x - 1}{x + 1}$', '$-1$', '$\\dfrac{1 - x}{1 + x}$'],
        correct: 0,
        feedback: 'Bővítsük a számlálót és a nevezőt is $x$-szel: $\\dfrac{x \\cdot 1 - x \\cdot \\frac{1}{x}}{x \\cdot 1 + x \\cdot \\frac{1}{x}} = \\dfrac{x - 1}{x + 1}$.',
      },
      {
        question: 'Ha $x + \\dfrac{1}{x} = 5$, mennyi $x^2 + \\dfrac{1}{x^2}$?',
        options: ['$25$', '$23$', '$27$'],
        correct: 1,
        feedback: 'Emeljük négyzetre: $\\left(x + \\frac{1}{x}\\right)^2 = x^2 + 2 + \\frac{1}{x^2} = 25$, innen $x^2 + \\frac{1}{x^2} = 25 - 2 = 23$.',
      },
      {
        question: 'Hány olyan $n$ egész szám van, amelyre $\\dfrac{n + 5}{n + 2}$ egész szám?',
        options: ['$2$', '$4$', '$3$'],
        correct: 1,
        feedback: '$\\dfrac{n + 5}{n + 2} = 1 + \\dfrac{3}{n + 2}$. Ez akkor egész, ha $n + 2 \\mid 3$, tehát $n + 2 \\in \\{-3;\\ -1;\\ 1;\\ 3\\}$, ami **4** darab egész $n$ értéket ad ($n \\in \\{-5;\\ -3;\\ -1;\\ 1\\}$).',
      },
      {
        question: 'Mely $a$ paraméter esetén egyszerűsíthető a $\\dfrac{x^2 + ax - 6}{x - 2}$ tört ($x - 2$ tényezővel)?',
        options: ['$a = 1$', '$a = -1$', '$a = 5$'],
        correct: 0,
        feedback: 'Akkor osztható a számláló $(x - 2)$-vel, ha $x = 2$ gyöke a számlálónak: $2^2 + 2a - 6 = 0 \\Rightarrow 2a = 2 \\Rightarrow a = 1$. Ellenőrzés: $x^2 + x - 6 = (x - 2)(x + 3)$.',
      },
    ],
  },

  // ── Összefoglalás ────────────────────────────────────────────
  {
    type: 'summary',
    items: [
      '**Értelmezési tartomány:** a kiinduló nevező nem lehet $0$ ($B(x) \\ne 0$). A kikötést mindig az egyszerűsítés **előtt** add meg!',
      '**Csak szorzattal egyszerűsítünk:** összeg vagy különbség tagjával soha ($\\frac{x + 2}{x} \\ne 2$).',
      '**3 lépés:** 1. Kikötés → 2. Szorzattá alakítás (kiemelés, nevezetes azonosságok, gyöktényezős alak) → 3. Egyszerűsítés.',
      '**Ellentett tényezők:** $\\dfrac{a - b}{b - a} = -1$ ($a \\ne b$), viszont $\\dfrac{(a - b)^2}{(b - a)^2} = +1$.',
      '**Ellenőrzés:** válassz egy kényelmes számot (pl. $x = 2$ vagy $5$) az értelmezési tartományból, és vesd össze a kiinduló és a végső alak értékét!',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Szorzás, osztás:** előbb bonts tényezőkre, utána egyszerűsíts! Osztásnál **három** kikötés kell: az osztó számlálója sem lehet $0$.',
      '**Összeadás, kivonás:** bontsd szorzattá a nevezőket, állítsd össze az LKKT-t, a nevezőt hagyd szorzat alakban, kivonásnál tegyél **zárójelet** a második számláló köré!',
      '**Emeletes tört:** bővíts a belső nevezők LKKT-jával (vagy írd át osztásra), és ne felejtsd ki a főnevező $\\ne 0$ kikötést!',
      '**Egész érték és reciprokos trükk:** válaszd le az egész részt ($\\text{egész} + \\frac{c}{n+d}$), és használd az $x^2 + \\frac{1}{x^2} = (x + \\frac{1}{x})^2 - 2$ azonosságot.',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Most nézd át a **Kidolgozott feladatok** fülön a lépésenkénti példákat, a tipikus hibákat és a pontozott érettségi feladatokat!',
  },
];
