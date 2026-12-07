import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  CompleteSquareDiagram,
  CubeBinomialDiagram,
  CubeSumDiffDiagram,
  DiffSquaresArea,
  FactorDecisionTree,
  GroupingFlowDiagram,
  NthPowerDiffDiagram,
  SquareSumArea,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 5.2 Nevezetes azonosságok, szorzattá alakítás – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const nevezetesAzonossagokTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `A nevezetes azonosságok és a szorzattá alakítás a középszintű érettségi **minden** algebrai feladatának alapja. Az I. részben 2–3 pontos rövid feladatként kérhetik egy kifejezés szorzattá alakítását, kibontását vagy algebrai tört egyszerűsítését. A II. részben **egyenletek megoldásakor** (nullával egyenlő szorzat), **geometriai területszámításnál** vagy **gyökös/törtes kifejezések** átalakításakor bukkan fel. A leggyakoribb pontvesztés a kétszeres szorzat elfelejtése vagy a közös tényező kiemelésének kihagyása.`,
    typicalTasks: [
      'Alakítsd szorzattá a $3x^2 - 27$ kifejezést!',
      'Bontsd fel a zárójeleket, és vond össze az egynemű tagokat: $(2x - 3)^2 - (x + 5)(x - 5)$!',
      'Egyszerűsítsd a $\\dfrac{x^2 - 16}{x^2 + 8x + 16}$ törtet ($x \\neq -4$)!',
      'Számítsd ki fejben a nevezetes azonosságok segítségével: $99^2$ és $53^2 - 47^2$!',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a nevezetes azonosságok eszköztára jelentősen bővül: a **köbös azonosságok** ($(a \\pm b)^3$, $a^3 \\pm b^3$) és az **$a^n - b^n$ általános felbontás** mellett kulcsszerepet kap a **teljes négyzetté alakítás** (szélsőérték-keresés, kör egyenlete, egyenlőtlenségek igazolása) és a **csoportosításos szorzattá alakítás**. Gyakoriak a **számelméleti oszthatósági bizonyítások**, a **paraméteres egyenletek** és a **többlépcsős** algebrai átalakítások, ahol egy kifejezésbe bele kell látni egy rejtett azonosságot.`,
    typicalTasks: [
      'Alakítsd szorzattá a $8x^3 + 27y^3$ és a $2x^3 - 2x^2 - 18x + 18$ kifejezéseket!',
      'Határozd meg a $2x^2 - 12x + 25$ kifejezés legkisebb értékét és azt az $x$-et, amelynél felveszi!',
      'Bizonyítsd be, hogy $2^{30} - 1$ osztható 7-tel és 31-gyel is!',
      'Alakítsd szorzattá az $x^4 + 4$ kifejezést két másodfokú, egész együtthatós tényező szorzatára!',
    ],
  },
  {
    type: 'text',
    body: `Amikor zárójeleket bontunk fel vagy összegből szorzatot készítünk, ugyanazok a mintázatok térnek vissza újra meg újra. Ha ezeket **nevezetes azonosságok** formájában ismerjük, nemcsak gyorsabban és kevesebb hibával számolunk, hanem **visszafelé** is tudunk lépni: egy összeget szorzattá alakíthatunk. A szorzattá alakítás pedig a kulcs az egyenletek megoldásához, a törtek egyszerűsítéséhez és a bizonyításokhoz.`,
  },

  // ── 1. Mi az azonosság, és miért hasznos? ──────────────────
  { type: 'section', title: 'Mi az azonosság, és miért hasznos?' },
  {
    type: 'definition',
    term: 'Azonosság',
    body: `Az **azonosság** két algebrai kifejezés olyan egyenlősége, amely a változók **minden** olyan értékére teljesül, amelyre mindkét oldal értelmezve van.

Például az $(a + b)^2 = a^2 + 2ab + b^2$ egyenlőség **bármely** valós $a, b$ számra igaz. Ezzel szemben az $x + 3 = 7$ **egyenlet**: csak az $x = 4$ értékre teljesül.`,
  },
  {
    type: 'definition',
    term: 'Szorzattá alakítás',
    body: `Egy algebrai összeg **szorzattá alakítása** azt jelenti, hogy a kifejezést vele **azonos értékű**, tényezők szorzataként felírt alakra hozzuk — úgy, hogy a tényezők tovább már ne legyenek egyszerűbben felbonthatók (pl. $x^2 - 9 = (x - 3)(x + 3)$).`,
  },
  {
    type: 'tip',
    title: 'A legjobb ellenőrzés: visszaszorzás vagy behelyettesítés',
    body: `Minden szorzattá alakítást **kétféleképpen** ellenőrizhetsz másodpercek alatt:
- **Visszaszorzással:** szorozd össze a kapott tényezőket — pontosan az eredeti kifejezést kell visszakapnod!
- **Gyors próbával:** ha sietsz, helyettesíts be egyszerű számokat (pl. $x = 2$, ne 0-t vagy 1-et, mert ott sok hibás képlet is véletlenül egyezik). Ha a két oldal nem egyenlő, biztosan hibáztál.`,
  },

  // ── 2. Két tag összegének és különbségének négyzete ────────
  { type: 'section', title: 'Két tag összegének és különbségének négyzete' },
  {
    type: 'text',
    body: `Ha egy $a + b$ oldalú négyzetet két részre vágunk mindkét oldala mentén ($a$ és $b$ hosszúságúra), a négyzet **négy** darabra esik szét: egy $a^2$ területű négyzetre, egy $b^2$ területű négyzetre és **két darab** $ab$ területű téglalapra. Ez a geometriai ok, amiért a képletben ott van a **kétszeres szorzat** ($2ab$).`,
  },
  {
    type: 'figure',
    figure: <SquareSumArea />,
    caption: 'Az $(a + b)^2 = a^2 + 2ab + b^2$ azonosság területmodellje: a két $ab$ téglalap együtt adja a $2ab$ tagot.',
  },
  {
    type: 'rule',
    title: 'Összeg és különbség négyzete: (a ± b)²',
    body: `Minden valós $a, b$ számra igaz:

$$
(a + b)^2 = a^2 + 2ab + b^2
$$
$$
(a - b)^2 = a^2 - 2ab + b^2
$$

Szóban: **az első tag négyzete, plusz/mínusz a két tag kétszeres szorzata, plusz a második tag négyzete.** Figyeld meg: a $b^2$ tag előjele **mindkét** képletben **plusz** ($+$)!`,
  },
  {
    type: 'text',
    body: `**Mi történik, ha az összetevők összetettek?** A képletben az $a$ és a $b$ helyére **bármilyen kifejezés** állhat. Ilyenkor a négyzetre emelés a teljes tagra (a számra **és** a betűre is) vonatkozik:
- $(3x + 5)^2 = (3x)^2 + 2 \\cdot 3x \\cdot 5 + 5^2 = 9x^2 + 30x + 25$;
- $(2a - 7b)^2 = (2a)^2 - 2 \\cdot 2a \\cdot 7b + (7b)^2 = 4a^2 - 28ab + 49b^2$;
- $(-x - 4)^2 = [-(x + 4)]^2 = (x + 4)^2 = x^2 + 8x + 16$ (hiszen $(-A)^2 = A^2$).`,
  },
  {
    type: 'tip',
    title: 'Fejszámolás négyzetre emeléssel',
    body: `Kerek számhoz közeli számok négyzetét másodpercek alatt kiszámolhatod:
- $103^2 = (100 + 3)^2 = 10\\,000 + 600 + 9 = 10\\,609$;
- $98^2 = (100 - 2)^2 = 10\\,000 - 400 + 4 = 9\\,604$.`,
  },

  // ── 3. Két négyzet különbsége ──────────────────────────────
  { type: 'section', title: 'Két négyzet különbsége' },
  {
    type: 'text',
    body: `Mi történik, ha ugyanannak a két tagnak az **összegét** megszorozzuk a **különbségével**? Bontsuk fel a zárójelet:

$$
(a + b)(a - b) = a^2 - ab + ba - b^2 = a^2 - b^2.
$$

A két középső vegyes tag ($-ab$ és $+ab$) **kiüti egymást**, így csak a két négyzet különbsége marad. Geometriailag ez azt jelenti, hogy ha egy $a$ oldalú négyzet sarkából kivágunk egy $b$ oldalú négyzetet, a megmaradó L-alakú lemez két részre vágható és áthelyezéssel egy $(a + b) \\times (a - b)$ méretű téglalappá rakható össze.`,
  },
  {
    type: 'figure',
    figure: <DiffSquaresArea />,
    caption: 'Az $a^2 - b^2 = (a - b)(a + b)$ átdarabolásos igazolása: a kivágott sarok után maradó terület pontosan egy $(a + b)$ és $(a - b)$ oldalú téglalap.',
  },
  {
    type: 'rule',
    title: 'Két négyzet különbsége: a² − b²',
    body: `Minden valós $a, b$ számra igaz:

$$
a^2 - b^2 = (a - b)(a + b).
$$

**Fontos figyelmeztetés:** két négyzet **összege**, vagyis $a^2 + b^2$, **nem** bontható fel valós együtthatós elsőfokú tényezők szorzatára! (Csak a mínuszjel működik!)`,
  },
  {
    type: 'tip',
    title: 'Szorzás és gyöktelenítés a² − b² segítségével',
    body: `- **Gyors szorzás:** $48 \\cdot 52 = (50 - 2)(50 + 2) = 2500 - 4 = 2496$.
- **Nevező gyöktelenítése:** ha a nevezőben $\\sqrt{5} - 2$ áll, bővítsd a törtet a konjugáltjával ($\\sqrt{5} + 2$):
$$
(\\sqrt{5} - 2)(\\sqrt{5} + 2) = (\\sqrt{5})^2 - 2^2 = 5 - 4 = 1.
$$`,
  },

  // ── 4. Szorzattá alakítás: kiemelés és nevezetes azonosságok ──
  { type: 'section', title: 'Szorzattá alakítás: kiemelés és nevezetes azonosságok' },
  {
    type: 'text',
    body: `A szorzattá alakításnál nem érdemes találgatni: mindig **ugyanazt a sorrendet** kövesd! A legfontosabb szabály, hogy **először mindig nézd meg, van-e közös tényező**, amelyet minden tagból ki lehet emelni. Gyakran csak a kiemelés **után** bukkan elő a zárójelben a nevezetes azonosság.`,
  },
  {
    type: 'figure',
    figure: <FactorDecisionTree />,
    caption: 'A szorzattá alakítás 4 lépéses döntési fája. Középszinten az 1–2. lépés (és a másodfokú gyöktényezős alak), emelt szinten mind a 4 lépés szükséges.',
  },
  {
    type: 'rule',
    title: '1. lépés: Közös tényező kiemelése',
    body: `Keresd meg a tagok legnagyobb közös osztóját:
1. a **számegyütthatók** legnagyobb közös osztóját,
2. minden olyan **változót**, amely **minden** tagban szerepel, a **legkisebb kitevőjével**.

Például: $12x^3y - 18x^2y^2 = 6x^2y(2x - 3y)$. Ha minden tag negatív (vagy a főtag negatív), érdemes a **mínuszjelet is kiemelni**: $-x^2 + 9 = -(x^2 - 9) = -(x - 3)(x + 3)$.`,
  },
  {
    type: 'rule',
    title: '2. lépés: Nevezetes azonosság felismerése',
    body: `A kiemelés után számold meg a zárójelben maradó **tagok számát**:
- **2 tag:** nézd meg, két négyzet **különbsége**-e ($a^2 - b^2$). Például $25x^2 - 49y^2 = (5x - 7y)(5x + 7y)$.
- **3 tag:** nézd meg, **teljes négyzet**-e ($a^2 \\pm 2ab + b^2$). Ellenőrizd:
  1. van-e két pozitív négyzettag ($a^2$ és $b^2$);
  2. a harmadik tag pontosan $\\pm 2ab$-e!
  Például $4x^2 - 12x + 9$: itt $a = 2x$, $b = 3$, és $2ab = 2 \\cdot 2x \\cdot 3 = 12x$ stimmel, tehát $(2x - 3)^2$.`,
  },
  {
    type: 'tip',
    title: 'Ne állj meg félúton!',
    body: `Szorzattá alakítás után **minden** kapott zárójelről ellenőrizd, nem bontható-e tovább! Például:
$$
x^4 - 16 = (x^2 - 4)(x^2 + 4) = (x - 2)(x + 2)(x^2 + 4).
$$
Az $x^2 - 4$ még tovább bomlik, míg az $x^2 + 4$ már nem.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Melyik azonos a $(3x - 2)^2$ kifejezéssel?`,
        options: ['$9x^2 - 4$', '$9x^2 - 6x + 4$', '$9x^2 - 12x + 4$'],
        correct: 2,
        feedback: `$(3x - 2)^2 = (3x)^2 - 2 \\cdot 3x \\cdot 2 + 2^2 = 9x^2 - 12x + 4$. Az első válaszból kimaradt a kétszeres szorzat, a másodikban csak az egyszeres szorzat ($6x$) szerepel.`,
      },
      {
        question: `Mi a $2x^2 - 50$ teljes szorzattá alakítása?`,
        options: ['$2(x - 5)(x + 5)$', '$2(x - 5)^2$', '$(2x - 10)(x + 5)$'],
        correct: 0,
        feedback: `Először kiemeljük a közös 2-t: $2(x^2 - 25)$, majd alkalmazzuk az $a^2 - b^2$ azonosságot: $2(x - 5)(x + 5)$. A harmadik alak ugyan egyenlő vele, de az első zárójelből még kiemelhető a 2.`,
      },
      {
        question: `Melyik kifejezés teljes négyzet?`,
        options: ['$x^2 + 6x + 36$', '$4x^2 - 20x + 25$', '$x^2 - 4x - 4$'],
        correct: 1,
        feedback: `$4x^2 - 20x + 25 = (2x)^2 - 2 \\cdot 2x \\cdot 5 + 5^2 = (2x - 5)^2$. Az elsőnél $2ab = 12x \\neq 6x$, a harmadiknál a konstans negatív ($-4$), holott $b^2$ mindig pozitív.`,
      },
    ],
  },

  // ── 5. Többtagú összegek négyzete és alkalmazások ──────────
  { type: 'section', title: 'Többtagú összegek négyzete és alkalmazások' },
  {
    type: 'text',
    body: `Ha **három tag** összegét kell négyzetre emelni, két tagot összefoghatunk egynek: $(a + b + c)^2 = [(a + b) + c]^2$. A végeredmény nagyon könnyen megjegyezhető: minden tag négyzete, plusz az **összes lehetséges pár** kétszeres szorzata.`,
  },
  {
    type: 'rule',
    title: 'Három tag összegének négyzete: (a + b + c)²',
    body: `Minden valós $a, b, c$ számra:

$$
(a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2ac + 2bc.
$$

Ha valamelyik tag negatív, az előjelével együtt helyettesítsd be! Például:
$$
(x - 2y + 3)^2 = x^2 + 4y^2 + 9 - 4xy + 6x - 12y.
$$`,
  },
  {
    type: 'rule',
    title: 'Összefüggés a + b, ab és a² + b² között',
    body: `Nagyon gyakori vizsgafogás, hogy nem magát $a$-t és $b$-t ismerjük, hanem csak az $a + b$ összegüket és az $ab$ szorzatukat. Az $(a + b)^2 = a^2 + 2ab + b^2$ képlet átrendezésével:

$$
a^2 + b^2 = (a + b)^2 - 2ab, \\qquad (a - b)^2 = (a + b)^2 - 4ab.
$$

Így $a$ és $b$ kiszámítása **nélkül** is megkaphatjuk $a^2 + b^2$ vagy $(a - b)^2$ értékét!`,
  },
  {
    type: 'tip',
    title: 'Mínuszjel zárójel előtt kibontáskor',
    body: `Ha két nevezetes szorzat **különbségét** kell kiszámítanod — például $(2x + 1)^2 - (x - 3)^2$ —, a második kibontást **mindig tedd zárójelbe**, és csak a következő lépésben fordítsd meg az előjeleket:
$$
(4x^2 + 4x + 1) - (x^2 - 6x + 9) = 4x^2 + 4x + 1 - x^2 + 6x - 9 = 3x^2 + 10x - 8.
$$
Vagy még okosabban: lásd bele az $A^2 - B^2 = (A - B)(A + B)$ képletet!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Ha $a + b = 7$ és $ab = 10$, mennyi $a^2 + b^2$ értéke?`,
        options: ['$29$', '$49$', '$39$'],
        correct: 0,
        feedback: `$a^2 + b^2 = (a + b)^2 - 2ab = 7^2 - 2 \\cdot 10 = 49 - 20 = 29$. (A $39$ csak $ab$-t vont le $2ab$ helyett, a $49$ pedig maga $(a + b)^2$.)`,
      },
      {
        question: `Mi a $(x + 1)^2 - (x - 1)^2$ kifejezés egyszerűsített alakja?`,
        options: ['$2$', '$4x$', '$2x^2 + 2$'],
        correct: 1,
        feedback: `Kibontva: $(x^2 + 2x + 1) - (x^2 - 2x + 1) = 4x$. Vagy $A^2 - B^2$-tel: $[(x+1)-(x-1)][(x+1)+(x-1)] = 2 \\cdot 2x = 4x$.`,
      },
      {
        question: `Mennyi az $(a - b + c)^2$ kifejezésben a $bc$ tag együtthatója?`,
        levels: EMELT,
        options: ['$+2$', '$-2$', '$-1$'],
        correct: 1,
        feedback: `A három tag $a$, $(-b)$ és $c$. A $b$ és $c$ páros kétszeres szorzata $2 \\cdot (-b) \\cdot c = -2bc$, tehát az együttható $-2$.`,
      },
    ],
  },

  // ── 6. Két tag összegének és különbségének köbe (EMELT) ────
  { type: 'section', levels: EMELT, title: 'Két tag összegének és különbségének köbe' },
  {
    type: 'text',
    levels: EMELT,
    body: `Az $(a + b)^3$ kifejezést úgy kapjuk, hogy $(a + b)^2$-et még egyszer megszorozzuk $(a + b)$-vel:
$$
(a + b)^3 = (a^2 + 2ab + b^2)(a + b) = a^3 + 3a^2b + 3ab^2 + b^3.
$$
A szerkezet teljesen szabályos: az együtthatók a Pascal-háromszög 3. sorát adják (**1, 3, 3, 1**), az $a$ kitevője 3-tól 0-ig csökken, a $b$ kitevője 0-tól 3-ig nő — így minden tag fokszáma 3.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <CubeBinomialDiagram />,
    caption: 'Az $(a \\pm b)^3$ kifejtésének szerkezete: az együtthatók 1–3–3–1, a különbségnél pedig a $b$ páratlan hatványai kapnak mínusz előjelet.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Összeg és különbség köbe: (a ± b)³',
    body: `Minden valós $a, b$ számra:

$$
(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3
$$
$$
(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3
$$

**Hasznos átírt alak (gyakori emelt trükk):**
$$
(a + b)^3 = a^3 + b^3 + 3ab(a + b), \\qquad (a - b)^3 = a^3 - b^3 - 3ab(a - b).
$$`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Előjelek (a − b)³ esetén: +  −  +  −',
    body: `A különbség köbében az előjelek **szigorúan váltakoznak**: $+, -, +, -$. Azért a második és a negyedik tag negatív, mert ezekben a $(-b)$ **páratlan** (1. és 3.) hatványon szerepel. Ha 4 tagú köbös polinomot látsz szorzattá alakításnál (pl. $8x^3 - 12x^2 + 6x - 1$), ellenőrizd az első és utolsó tag köbgyökét ($2x$ és $-1$), majd nézd meg a $3a^2b$ és $3ab^2$ tagokat!`,
  },

  // ── 7. Két köb összege és különbsége (EMELT) ───────────────
  { type: 'section', levels: EMELT, title: 'Két köb összege és különbsége' },
  {
    type: 'text',
    levels: EMELT,
    body: `Míg két négyzet **összege** ($a^2 + b^2$) nem bontható szorzattá a valós számokon, két **köb** esetében **mind a különbség, mind az összeg** szorzattá alakítható! Ennek oka, hogy a páratlan hatvány megőrzi az előjelet: $(-b)^3 = -b^3$, így $a^3 + b^3 = a^3 - (-b)^3$.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <CubeSumDiffDiagram />,
    caption: 'A SOAP-előjelszabály $a^3 + b^3$ és $a^3 - b^3$ esetén: az első zárójelben AZONOS, a másodikban ELLENTÉTES, a végén MINDIG PLUSZ előjel áll.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Két köb összege és különbsége: a³ ± b³',
    body: `Minden valós $a, b$ számra:

$$
a^3 + b^3 = (a + b)(a^2 - ab + b^2)
$$
$$
a^3 - b^3 = (a - b)(a^2 + ab + b^2)
$$

A második zárójelben álló $a^2 \\mp ab + b^2$ kifejezést **hiányos négyzetnek** is nevezik, mert a középső tagban **nincs 2-es szorzó** ($ab$, nem $2ab$). Ha $a, b$ nem egyszerre nulla, ez a második tényező **mindig szigorúan pozitív**, ezért a valós számokon tovább nem bontható.`,
  },
  {
    type: 'text',
    levels: EMELT,
    body: `**Miért szigorúan pozitív az $a^2 - ab + b^2$ kifejezés?** Teljes négyzetté alakítva:
$$
a^2 - ab + b^2 = \\left(a - \\frac{b}{2}\\right)^2 + \\frac{3}{4}b^2 \\ge 0,
$$
és csak akkor $0$, ha $a = b = 0$. Emiatt az $x^3 - 8 = 0$ egyenletnek a valós számok halmazán csak egyetlen megoldása van ($x = 2$), hiszen az $x^2 + 2x + 4 = 0$ egyenlet diszkriminánsa negatív ($D = 4 - 16 = -12 < 0$).`,
  },

  // ── 8. Az aⁿ − bⁿ általános felbontása (EMELT) ─────────────
  { type: 'section', levels: EMELT, title: 'Az aⁿ − bⁿ általános felbontása' },
  {
    type: 'text',
    levels: EMELT,
    body: `Az $a^2 - b^2$ és az $a^3 - b^3$ ugyanannak az általános törvénynek a két első esete: bármely $n \\ge 1$ pozitív egész kitevőre $a^n - b^n$ mindig osztható $(a - b)$-vel. A másik tényezőben az $a$ kitevője $(n-1)$-től $0$-ig csökken, a $b$ kitevője $0$-tól $(n-1)$-ig nő, minden együttható $+1$, és a tagok száma pontosan $n$.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <NthPowerDiffDiagram />,
    caption: 'Az $a^n - b^n$ felbontása $n = 2, 3, 4$ és általános $n$ esetén. Visszaszorzáskor a középső tagok teleszkopikusan kiejtik egymást.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Általános hatványkülönbség és páratlan hatványösszeg',
    body: `Minden $n \\ge 1$ pozitív egészre:

$$
a^n - b^n = (a - b)(a^{n-1} + a^{n-2}b + a^{n-3}b^2 + \\dots + ab^{n-2} + b^{n-1}).
$$

**Páratlan** $n$ esetén ($n = 3, 5, 7, \\dots$) az $a^n + b^n$ összeg is szorzattá alakítható váltakozó előjelekkel:

$$
a^n + b^n = (a + b)(a^{n-1} - a^{n-2}b + a^{n-3}b^2 - \\dots - ab^{n-2} + b^{n-1}).
$$

Különösen fontos speciális eset $b = 1$-re:
$$
a^n - 1 = (a - 1)(a^{n-1} + a^{n-2} + \\dots + a + 1),
$$
amelyből közvetlenül következik a **mértani sorozat összegképlete** is!`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Oszthatósági feladatok kedvenc fegyvere',
    body: `Ha azt kell bizonyítani, hogy $a^n - b^n$ osztható egy számmal (egész $a, b$ esetén), az azonosság azonnal megmutatja: **$a^n - b^n$ mindig osztható $(a - b)$-vel**! Ha a kitevő összetett szám, például $2^{30} - 1$, többféleképpen is átírhatod:
- $(2^3)^{10} - 1^{10} = 8^{10} - 1$ osztható $8 - 1 = 7$-tel;
- $(2^5)^6 - 1^6 = 32^6 - 1$ osztható $32 - 1 = 31$-gyel.`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Mi a $27x^3 - 8$ kifejezés szorzattá alakítása?`,
        options: [
          '$(3x - 2)(9x^2 + 6x + 4)$',
          '$(3x - 2)(9x^2 + 12x + 4)$',
          '$(3x - 2)(9x^2 - 6x + 4)$',
        ],
        correct: 0,
        feedback: `$27x^3 - 8 = (3x)^3 - 2^3 = (3x - 2)((3x)^2 + 3x \\cdot 2 + 2^2) = (3x - 2)(9x^2 + 6x + 4)$. A második válasz tévesen $2ab$-t írt, a harmadik előjele hibás.`,
      },
      {
        question: `Melyik szám osztja biztosan a $7^{20} - 1$ számot az $a^n - b^n$ azonosság alapján?`,
        options: ['$5$', '$48$', '$11$'],
        correct: 1,
        feedback: `$7^{20} - 1 = (7^2)^{10} - 1^{10} = 49^{10} - 1$, amely osztható $49 - 1 = 48$-cal. (Emellett $7 - 1 = 6$-tal is osztható, de az nem szerepel az opciók között.)`,
      },
      {
        question: `Mi az $(x - 2)^3$ kifejtése?`,
        options: [
          '$x^3 - 6x^2 + 12x - 8$',
          '$x^3 - 6x^2 - 12x - 8$',
          '$x^3 - 2x^2 + 4x - 8$',
        ],
        correct: 0,
        feedback: `$(x - 2)^3 = x^3 - 3 \\cdot x^2 \\cdot 2 + 3 \\cdot x \\cdot 2^2 - 2^3 = x^3 - 6x^2 + 12x - 8$. Az előjelek váltakoznak: $+, -, +, -$.`,
      },
    ],
  },

  // ── 9. Teljes négyzetté alakítás és szélsőérték (EMELT) ────
  { type: 'section', levels: EMELT, title: 'Teljes négyzetté alakítás és szélsőérték' },
  {
    type: 'text',
    levels: EMELT,
    body: `A **teljes négyzetté alakítás** az egyik legsokoldalúbb algebrai eljárás emelt szinten. Segítségével bármely másodfokú kifejezésből azonnal leolvasható a **minimuma vagy maximuma**, felírható a parabola **tengelypontja**, megtalálható egy kör **középpontja és sugara**, sőt egyenlőtlenségeket is bizonyíthatunk vele (mivel minden valós szám négyzete $\\ge 0$).`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <CompleteSquareDiagram />,
    caption: 'Az $x^2 + bx$ kifejezést az $x$-es tag együtthatójának felének négyzetével, $(b/2)^2$-tel egészítjük ki teljes négyzetté, majd ugyanazt le is vonjuk.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Teljes négyzetté alakítás menete (főegyüttható = 1 és a ≠ 1)',
    body: `**1. Ha $x^2$ együtthatója $1$:**
$$
x^2 + bx + c = \\left(x + \\frac{b}{2}\\right)^2 - \\left(\\frac{b}{2}\\right)^2 + c.
$$

**2. Ha $x^2$ együtthatója $a \\neq 1$:** először emeld ki $a$-t legalább az első két tagból!
$$
ax^2 + bx + c = a\\left(x^2 + \\frac{b}{a}x\\right) + c = a\\left[\\left(x + \\frac{b}{2a}\\right)^2 - \\frac{b^2}{4a^2}\\right] + c = a\\left(x + \\frac{b}{2a}\\right)^2 + c - \\frac{b^2}{4a}.
$$

**Szélsőérték leolvasása:** mivel $\\left(x + \\frac{b}{2a}\\right)^2 \\ge 0$ minden valós $x$-re (és $0$ pontosan $x = -\\frac{b}{2a}$ esetén):
- ha $a > 0$, a kifejezésnek **minimuma** van $x = -\\frac{b}{2a}$ helyen;
- ha $a < 0$, a kifejezésnek **maximuma** van $x = -\\frac{b}{2a}$ helyen.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Soha ne felejtsd ki a kiemelt főegyütthatóval való visszaszorzást!',
    body: `Ha $a$-t kiemeltél, a szögletes zárójelben levont $(b/(2a))^2$ tagot a zárójel felbontásakor **meg kell szorozni $a$-val**! Például:
$$
2x^2 - 12x + 25 = 2(x^2 - 6x) + 25 = 2\\left[(x - 3)^2 - 9\\right] + 25 = 2(x - 3)^2 - 18 + 25 = 2(x - 3)^2 + 7.
$$
Innen azonnal látszik: a legkisebb érték $7$, és ezt $x = 3$-nál veszi fel.`,
  },

  // ── 10. Csoportosításos szorzattá alakítás (EMELT) ─────────
  { type: 'section', levels: EMELT, title: 'Csoportosításos szorzattá alakítás' },
  {
    type: 'text',
    levels: EMELT,
    body: `Ha egy 4 (vagy több) tagú kifejezésben **nincs** az összes tagnak közös tényezője, mégsem reménytelen a szorzattá alakítás: rendezzük a tagokat **csoportokba** úgy, hogy az egyes csoportokból való kiemelés után **ugyanaz a zárójeles kifejezés** jelenjen meg.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <GroupingFlowDiagram />,
    caption: 'A 2 × 2 csoportosítás folyamata: a két párból kiemelve közös $(x + y)$ tényező keletkezik.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Két fő csoportosítási minta: 2 + 2 és 3 + 1',
    body: `- **2 + 2 csoportosítás:** két-két tagot párba állítunk, kiemelünk mindkettőből, majd a közös zárójelet kiemeljük.
  *Példa:* $x^3 - 3x^2 - 4x + 12 = x^2(x - 3) - 4(x - 3) = (x - 3)(x^2 - 4) = (x - 3)(x - 2)(x + 2)$.
- **3 + 1 csoportosítás:** három tag **teljes négyzetet** alkot, a negyedik pedig egy másik négyzet (mínuszjellel), így $A^2 - B^2$-et kapunk!
  *Példa:* $a^2 + 2ab + b^2 - c^2 = (a + b)^2 - c^2 = (a + b - c)(a + b + c)$.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Ha az egyik zárójel pontosan a másik ellentettje',
    body: `Gyakran kapsz olyat, hogy $a(x - y) + b(y - x)$. Ne ijedj meg: mivel $y - x = -(x - y)$, egyszerűen emelj ki $-1$-et a második tagból:
$$
a(x - y) + b(y - x) = a(x - y) - b(x - y) = (x - y)(a - b).
$$`,
  },

  // ── 11. Többlépcsős és kiegészítéses szorzattá alakítás (EMELT) ──
  { type: 'section', levels: EMELT, title: 'Többlépcsős és kiegészítéses szorzattá alakítás' },
  {
    type: 'text',
    levels: EMELT,
    body: `Az emelt szintű feladatokban sokszor nem elég egyetlen képlet: **több módszert** kell egymás után alkalmazni, vagy **hozzáadással és kivonással** (kiegészítéssel) kell láthatóvá tenni egy rejtett négyzetkülönbséget.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Gyöktényezős alak és szétbontás másodfokú kifejezéseknél',
    body: `Ha az $ax^2 + bx + c$ ($a \\neq 0$) másodfokú kifejezésnek léteznek $x_1, x_2$ valós gyökei ($D = b^2 - 4ac \\ge 0$), akkor:

$$
ax^2 + bx + c = a(x - x_1)(x - x_2).
$$

**Viète-féle gyors módszer ($a = 1$ esetén):** keresd meg azt a két $p, q$ számot, amelyre $p + q = b$ és $p \\cdot q = c$, ekkor $x^2 + bx + c = (x + p)(x + q)$.
*Példa:* $x^2 - 7x + 12$: mivel $(-3) + (-4) = -7$ és $(-3)(-4) = 12$, ezért $(x - 3)(x - 4)$.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Kiegészítés teljes négyzethez (Sophie Germain-trükk)',
    body: `Egyes négyzetösszegek, mint az $x^4 + 4$ vagy az $x^4 + x^2 + 1$, **hozzáadással és levonással** $A^2 - B^2$ alakra hozhatók:

$$
x^4 + 4 = (x^4 + 4x^2 + 4) - 4x^2 = (x^2 + 2)^2 - (2x)^2 = (x^2 - 2x + 2)(x^2 + 2x + 2).
$$

Ugyanígy:
$$
x^4 + x^2 + 1 = (x^4 + 2x^2 + 1) - x^2 = (x^2 + 1)^2 - x^2 = (x^2 - x + 1)(x^2 + x + 1).
$$`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Mennyi az $x^2 - 8x + 21$ kifejezés legkisebb értéke a valós számok halmazán?`,
        options: ['$5$', '$21$', '$4$'],
        correct: 0,
        feedback: `Teljes négyzetté alakítva: $x^2 - 8x + 21 = (x - 4)^2 - 16 + 21 = (x - 4)^2 + 5 \\ge 5$. A legkisebb érték $5$, amelyet $x = 4$-nél vesz fel.`,
      },
      {
        question: `Mi az $x^2 - y^2 + 6y - 9$ kifejezés szorzattá alakított alakja?`,
        options: [
          '$(x - y - 3)(x + y + 3)$',
          '$(x - y + 3)(x + y - 3)$',
          '$(x - y - 3)(x + y - 3)$',
        ],
        correct: 1,
        feedback: `3 + 1 csoportosítással: $x^2 - (y^2 - 6y + 9) = x^2 - (y - 3)^2 = [x - (y - 3)][x + (y - 3)] = (x - y + 3)(x + y - 3)$.`,
      },
      {
        question: `Mi a $2x^2 - 5x - 3$ kifejezés szorzattá alakítása?`,
        options: [
          '$(2x + 1)(x - 3)$',
          '$(2x - 1)(x + 3)$',
          '$(x + 1)(2x - 3)$',
        ],
        correct: 0,
        feedback: `A gyökök $x_1 = 3$ és $x_2 = -\\frac{1}{2}$, így $2(x - 3)\\left(x + \\frac{1}{2}\\right) = (x - 3)(2x + 1)$. Visszaszorozva: $2x^2 - 6x + x - 3 = 2x^2 - 5x - 3$.`,
      },
      {
        question: `Hogyan bontható szorzattá az $a^3 + 2a^2 - 9a - 18$ kifejezés?`,
        options: [
          '$(a + 2)(a - 3)(a + 3)$',
          '$(a - 2)(a - 3)(a + 3)$',
          '$(a + 2)(a^2 + 9)$',
        ],
        correct: 0,
        feedback: `2 + 2 csoportosítással: $a^2(a + 2) - 9(a + 2) = (a + 2)(a^2 - 9) = (a + 2)(a - 3)(a + 3)$.`,
      },
    ],
  },

  // ── Összefoglalók ──────────────────────────────────────────
  {
    type: 'summary',
    items: [
      '**Összeg és különbség négyzete:** $(a \\pm b)^2 = a^2 \\pm 2ab + b^2$ — soha ne felejtsd el a kétszeres szorzatot, és a $b^2$ mindig $+$!',
      '**Két négyzet különbsége:** $a^2 - b^2 = (a - b)(a + b)$ (két négyzet összege, $a^2 + b^2$, valós számokon nem bontható fel).',
      '**Szorzattá alakítás sorrendje:** először **mindig közös tényező kiemelése**, utána **nevezetes azonosság** felismerése, és ne állj meg, amíg valamelyik tényező tovább bontható!',
      '**Három tag négyzete és összefüggések:** $(a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2ac + 2bc$, valamint $a^2 + b^2 = (a + b)^2 - 2ab$.',
      '**Ellenőrzés:** visszaszorzással vagy egyszerű számok behelyettesítésével pillanatok alatt kiszűrhető minden előjel- vagy együtthatóhiba.',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Köbös azonosságok:** $(a \\pm b)^3 = a^3 \\pm 3a^2b + 3ab^2 \\pm b^3$, valamint $a^3 \\pm b^3 = (a \\pm b)(a^2 \\mp ab + b^2)$ (SOAP-előjelszabály, a második zárójelben nincs 2-es!).',
      '**Általános felbontás:** $a^n - b^n = (a - b)(a^{n-1} + a^{n-2}b + \\dots + b^{n-1})$; páratlan $n$-re $a^n + b^n$ is felbontható váltakozó előjelekkel — kiváló oszthatósági bizonyításokhoz.',
      '**Teljes négyzetté alakítás:** $ax^2 + bx + c = a\\left(x + \\frac{b}{2a}\\right)^2 + c - \\frac{b^2}{4a}$ — azonnal adja a szélsőértéket és az egyenlőtlenségek igazolását.',
      '**Csoportosítás és kiegészítés:** 2 + 2 párosítás, 3 + 1 (teljes négyzet mínusz négyzet), gyöktényezős alak ($a(x - x_1)(x - x_2)$) és kiegészítés $A^2 - B^2$ alakra (pl. $x^4 + 4$).',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Most nézd meg a **Kidolgozott feladatok** fülön a 11 lépésenként megoldott mintapéldát, az 5 leggyakoribb érettségi hibát és a 4 pontozott érettségi feladatot!`,
  },
];
