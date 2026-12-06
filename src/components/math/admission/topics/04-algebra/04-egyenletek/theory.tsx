import type { ExamType, LessonBlock } from '../../../types';
import { TrialTable } from '../../01-gondolkodasi-modszerek/06-szoveges-strategiak/figures';
import {
  BalanceScaleEquation,
  BalanceSequence,
  EquationStepsFlow,
  FractionLcmCancelDiagram,
  SpecialCasesComparison,
  TwoColumnCompare,
  WrappingLayers,
  ZeroOperationTrap,
} from './figures';

// Szintek (ez az altéma a 6. és a 8. osztályos felvételin szerepel)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_HATODIK = [
  `**Egyenlet és gyök:** az egyenlet két kifejezés egyenlősége; a megoldás (gyök) az a szám, amelyet az ismeretlen helyére írva a bal oldal (**B.o.**) és a jobb oldal (**J.o.**) egyenlő lesz.`,
  `**Lebontogatás:** az utoljára elvégzett művelettől visszafelé haladva „csomagoljuk ki” az ismeretlent. Kivonandó ($a - x = b$) és osztó ($a : x = b$) esetén vigyázz: itt $x = a - b$, illetve $x = a : b$!`,
  `**Mérlegelv:** az egyenlet mindkét oldalával **ugyanazt** a műveletet végezzük el (hozzáadjuk/kivonjuk ugyanazt, vagy megszorozzuk/elosztjuk ugyanazzal a nem nulla számmal).`,
  `**Kétoldali egyenlet:** előbb az egyik oldalról tüntessük el az ismeretlent (pl. $/ - 2x$), majd a számokat vigyük a másik oldalra, végül osszunk az $x$ együtthatójával!`,
  `**Zárójel:** ha az ismeretlen csak egyszer szerepel, a zárójelet egészben is „kicsomagolhatod” ($4(x + 3) = 36 \\implies x + 3 = 9$); ha nem, bontsd fel ($4x + 12$).`,
  `**Miért szabad?** Két egyenlő mennyiség egyenlő marad, ha mindkettővel ugyanazt tesszük, és minden lépés visszacsinálható, ezért a megoldás nem változik. **Nullával soha** ne szorozz és ne ossz!`,
  `**Ellenőrzés:** a kapott számot mindig helyettesítsük vissza az **eredeti egyenlet** mindkét oldalába külön-külön ($\\text{B.o.} = \\text{J.o.}$)!`,
];

const SUMMARY_NYOLCADIK = [
  ...SUMMARY_HATODIK,
  `**Zárójeles egyenlet:** először bontsd fel a zárójeleket (mínusz előjel előtt minden belső tag előjele megfordul!), vond össze az egynemű tagokat mindkét oldalon, és csak ezután alkalmazd a mérlegelvet.`,
  `**Törtes egyenlet:** szorozd meg **az egyenlet minden tagját** (az egész számokat is!) a nevezők legkisebb közös többszörösével (**LKKT**). Ha törtvonal előtt **mínusz** áll, tegyél zárójelet a számláló köré!`,
  `**Különleges esetek:** ha az egyenlet $0 \\cdot x = 0$ (azaz $0 = 0$) alakra jut, **minden valós szám** megoldás (azonosság); ha $0 \\cdot x = c$ ($c \\neq 0$, pl. $0 = 5$), akkor **nincs megoldás** ($\\emptyset$, ellentmondás).`,
];

/**
 * 4.4 Elsőfokú egyenletek – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const egyenletekTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: HATODIK,
    body: `A 6. osztályos felvételin az **egyenletek** segítségével olyan rejtett számokat találunk meg gyorsan és biztosan, amelyeket próbálgatással nehéz lenne kitalálni. Megismerkedsz két biztos módszerrel: a **lebontogatással** és a **mérlegelvvel**, és megtanulod, hogyan ellenőrizd egyetlen percen belül, hogy biztosan jól számoltál-e.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin az **elsőfokú egyenletek** egyszerre tesztelik a biztos algebrai technikát (zárójelfelbontás, nevezők eltüntetése LKKT-val, negatív előjel a törtvonal előtt) és a fogalmi megértést (mikor van egy megoldás, mikor **végtelen sok**, és mikor **nincs megoldás**). Emellett ez adja az alapot a 4.7-es és 4.8-as szöveges feladatok hibamentes megoldásához is.`,
  },

  // ── 1. Az egyenlet és a megoldás (gyök) jelentése ─────────────
  { type: 'section', title: 'Az egyenlet és a megoldás (gyök) jelentése' },
  {
    type: 'definition',
    term: 'Egyenlet, bal oldal, jobb oldal, megoldás (gyök)',
    body: `Az **egyenlet** két kifejezés egyenlőségét kimondó nyitott mondat, amelyben legalább egy ismeretlen (legtöbbször $x$) szerepel.
- Az egyenlőségjel előtti kifejezés az egyenlet **bal oldala** (röviden **B.o.**).
- Az egyenlőségjel utáni kifejezés az egyenlet **jobb oldala** (röviden **J.o.**).
- Az egyenlet **megoldása** (más néven **gyöke**) az a szám, amelyet az ismeretlen helyére behelyettesítve a bal oldal és a jobb oldal értéke **egyenlő** lesz (igaz állítást kapunk).

*Példa:* a $3x + 2 = 14$ egyenlet megoldása $x = 4$, mert behelyettesítve:
- $\\text{B.o.} = 3 \\cdot 4 + 2 = 12 + 2 = 14$
- $\\text{J.o.} = 14$
- Mivel $\\text{B.o.} = \\text{J.o.}$, a $4$ valóban megoldás!`,
  },
  {
    type: 'rule',
    title: 'Mit jelent, hogy egyenletet „megoldunk”?',
    body: `Egyenletet megoldani azt jelenti, hogy **megkeressük az összes** olyan számot az alaphalmazból, amely igazzá teszi az egyenlőséget. Egy elsőfokú egyenletben az ismeretlen csak az első hatványon szerepel (nincs benne $x^2$, $x^3$, vagy nevezőben $x$).`,
  },
  {
    type: 'text',
    body: `Elvben **próbálgatással** is kereshetnénk a gyököt: beírunk egy számot, kiszámoljuk a bal és a jobb oldalt, és megnézzük, egyenlők-e. Kis egész számoknál ez működik, de ha a megoldás $37$ vagy $2{,}8$, nagyon sokáig tartana. Ezért tanuljuk meg a **lebontogatást** és a **mérlegelvet**: ezek egyenesen a megoldáshoz vezetnek. A behelyettesítés viszont megmarad, mint a legbiztosabb **ellenőrzés**.`,
  },
  {
    type: 'figure',
    figure: (
      <TrialTable
        headers={['x', 'B.o. = 3x + 2', 'J.o.', 'egyenlő?']}
        rows={[
          ['2', '8', '14', '✗'],
          ['3', '11', '14', '✗'],
          ['4', '14', '14', '✓'],
          ['5', '17', '14', '✗'],
        ]}
        highlightRow={2}
        colWidth={104}
      />
    ),
    caption: 'A $3x + 2 = 14$ egyenlet: csak az $x = 4$ teszi egyenlővé a két oldalt, ez a gyök. A többi szám nem megoldás.',
  },

  // ── 2. Egyszerű egyenletek megoldása lebontogatással ──────────
  { type: 'section', title: 'Egyszerű egyenletek megoldása lebontogatással' },
  {
    type: 'text',
    body: `Ha az ismeretlen csak **egyszer** szerepel az egyenletben (például $3x - 5 = 16$ vagy $2 \\cdot (x + 4) = 18$), akkor gondolhatunk rá úgy, mint egy becsomagolt ajándékra: a műveletek sorrendjében nézve az **utolsó** művelet van legkívül, ezért **fordított sorrendben** csomagoljuk ki az ellentétes műveletekkel.`,
  },
  {
    type: 'figure',
    figure: (
      <WrappingLayers
        layers={['· 3', '− 5']}
        result="16"
        unwrap={[
          { op: '+ 5', value: '21' },
          { op: ': 3', value: '7' },
        ]}
      />
    ),
    caption: 'A $3x - 5 = 16$ egyenletben az $x$-et előbb megszoroztuk $3$-mal, aztán kivontunk $5$-öt. Kicsomagolni a külső réteggel kezdjük: $16 + 5 = 21$, majd $21 : 3 = 7$.',
  },
  {
    type: 'rule',
    title: 'Lebontogatás lépései (visszafelé fejtés)',
    body: `Nézzük meg, mi történik az $x$-szel a $3x - 5 = 16$ egyenletben:
1. Először megszorozzuk $3$-mal ($3x$), aztán kivonunk belőle $5$-öt ($3x - 5$).
2. Az **utolsó** művelet a $-5$ volt, ezért először ezt bontjuk le az ellentettjével ($+5$): $3x = 16 + 5 = 21$.
3. Ezután a $\\cdot 3$-at bontjuk le osztással ($: 3$): $x = 21 : 3 = 7$.

*Ellenőrzés:* $3 \\cdot 7 - 5 = 21 - 5 = 16$. ✓`,
  },
  {
    type: 'text',
    body: `**Miért működik a lebontogatás?** Minden műveletnek van **ellentétes** párja, amely visszacsinálja: a $+5$-öt a $-5$, a $\\cdot 3$-at a $: 3$. Ha egy számhoz hozzáadsz $5$-öt, majd elveszel $5$-öt, ugyanoda jutsz vissza. A $3x - 5 = 16$ azt mondja: „ha az $x$-et megszorzom $3$-mal és elveszek $5$-öt, $16$-ot kapok”. Visszafelé haladva tehát $16$-ból **előbb** a $-5$-öt kell visszacsinálni (ez történt utoljára), és csak **utána** a $\\cdot 3$-at. Pont úgy, mint egy ajándéknál: előbb a külső csomagolópapírt bontod ki, és csak utána nyitod ki a dobozt.`,
  },
  {
    type: 'mistake',
    levels: HATODIK,
    title: 'Rossz sorrendben bontogat',
    wrong: `„$2x + 6 = 20$. Először osztok $2$-vel: $x + 6 = 10$, tehát $x = 4$.”`,
    why: `A $2$-vel az **egész** bal oldalt kellene osztani: $(2x + 6) : 2 = x + 3$, nem $x + 6$. A legkülső művelet a $+6$, ezt kell először eltüntetni. Ellenőrizve is kiderül a hiba: $2 \\cdot 4 + 6 = 14 \\neq 20$.`,
    right: `$2x + 6 = 20 \\quad / - 6 \\implies 2x = 14 \\quad / : 2 \\implies x = 7$. Ellenőrzés: $2 \\cdot 7 + 6 = 20$ ✓.`,
  },
  {
    type: 'mistake',
    title: 'Kivonandó és osztó keresésekor elrontott fordítás',
    wrong: `„$24 - x = 9$, tehát $x = 24 + 9 = 33$.” Vagy: „$36 : x = 4$, tehát $x = 36 \\cdot 4 = 144$.”`,
    why: `A kivonás és az osztás **nem felcserélhető**! Ha a kivonandót vagy az osztót keressük ($a - x = b$ vagy $a : x = b$), a művelet továbbra is kivonás, illetve osztás marad. Kipróbálva: $24 - 33 = -9 \\neq 9$ és $36 : 144 \\neq 4$!`,
    right: `$24 - x = 9 \\implies x = 24 - 9 = 15$; és $36 : x = 4 \\implies x = 36 : 4 = 9$.`,
  },

  // ── 2/b. Zárójel az egyenletben (6. osztály) ─────────────────
  { type: 'section', levels: HATODIK, title: 'Zárójel az egyenletben: kétféle út' },
  {
    type: 'text',
    levels: HATODIK,
    body: `A $4 \\cdot (x + 3) = 36$ egyenletben az $x$-hez előbb hozzáadunk $3$-at, és az **egész összeget** szorozzuk $4$-gyel. A zárójel egyetlen „csomag”: ezt kétféleképpen is kibonthatod.
- **Lebontogatással:** a legkülső művelet a $\\cdot 4$, ezért előbb osztunk $4$-gyel, és a zárójel tartalmát kapjuk meg.
- **Zárójelfelbontással:** a $4$-gyel a zárójel **mindkét tagját** megszorozzuk, és utána a szokásos módon rendezünk.`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: (
      <TwoColumnCompare
        title="4 · (x + 3) = 36"
        left={{ title: 'Lebontogatás', lines: ['x + 3 = 36 : 4', 'x + 3 = 9', 'x = 9 − 3 = 6'] }}
        right={{ title: 'Zárójelfelbontás', lines: ['4x + 12 = 36', '4x = 24', 'x = 24 : 4 = 6'] }}
        result="Mindkét úton x = 6 ✓"
        ariaLabel="Zárójeles egyenlet megoldása kétféle úton"
      />
    ),
    caption: 'Két út, ugyanaz a gyök. Ellenőrzés: $4 \\cdot (6 + 3) = 4 \\cdot 9 = 36$.',
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `**Miért ugyanaz a két út?** A $4 \\cdot (x + 3)$ azt jelenti, hogy négyszer vesszük az $(x + 3)$-at: $(x + 3) + (x + 3) + (x + 3) + (x + 3)$. Ebben négy $x$ és négy darab $3$ van, vagyis $4x + 12$. Ezért kell a zárójel előtti szorzóval **mindkét** tagot megszorozni.`,
  },
  {
    type: 'tip',
    levels: HATODIK,
    title: 'Melyik utat válaszd?',
    body: `Ha az $x$ **csak egyszer** szerepel, és a szorzó szépen megy az osztásnál (pl. $36 : 4$), a lebontogatás a gyorsabb. Ha az $x$ **a másik oldalon is** ott van, például $3 \\cdot (x + 4) = 5x - 2$, akkor bontsd fel a zárójelet, és a mérlegelvvel folytasd.`,
  },

  // ── 3. A mérlegelv és a kétoldali egyenletek ─────────────────
  { type: 'section', title: 'A mérlegelv és a kétoldali egyenletek' },
  {
    type: 'text',
    body: `Amikor az ismeretlen **az egyenlet mindkét oldalán** szerepel (például $2x + 3 = x + 7$), a sima lebontogatás már nem elég. Ekkor használjuk az algebra legfontosabb eszközét, a **mérlegelvet**. Képzelj el egy kétkarú mérleget, amely egyensúlyban van: ha mindkét serpenyőből ugyanannyit veszel le, vagy mindkettőre ugyanannyit teszel rá, az egyensúly megmarad!`,
  },
  {
    type: 'figure',
    figure: (
      <BalanceScaleEquation
        leftUnknownCount={2}
        leftConstant={3}
        rightUnknownCount={1}
        rightConstant={7}
        operationHint="Mindkét oldalról: − x, majd − 3"
        footerText="2x + 3 = x + 7  →  x + 3 = 7  →  x = 4"
      />
    ),
    caption: 'A mérlegelv: ha mindkét serpenyőből elveszünk egy x-et és 3 egységet, az egyensúly megmarad, és leolvashatjuk, hogy x = 4.',
  },
  {
    type: 'rule',
    title: 'A mérlegelv szabályai (ekvivalens átalakítások)',
    body: `Az egyenlet megoldása **nem változik** (ekvivalens egyenletet kapunk), ha:
1. Mindkét oldalhoz **ugyanazt a számot vagy kifejezést** hozzáadjuk, vagy mindkét oldalból kivonjuk ($/ + a$, $/ - a$, $/ - 2x$).
2. Mindkét oldalt **ugyanazzal a nullától különböző számmal** megszorozzuk vagy elosztjuk ($/ \\cdot a$, $/ : a$, ahol $a \\neq 0$).

*Fontos:* a jobb oldalon egy ferde vonal mögött (**$/ - 2x$**, **$/ + 5$**, **$/ : 3$**) mindig jelöljük, milyen műveletet hajtunk végre mindkét oldalon!`,
  },
  {
    type: 'figure',
    figure: (
      <EquationStepsFlow
        title="Mérlegelv lépésről lépésre: 5x − 4 = 2x + 11"
        steps={[
          { equation: '5x − 4 = 2x + 11', op: '− 2x' },
          { equation: '3x − 4 = 11', op: '+ 4' },
          { equation: '3x = 15', op: ': 3' },
          { equation: 'x = 5', note: 'Ellenőrzés: 21 = 21 ✓', highlight: 'result' },
        ]}
      />
    ),
    caption: 'A kétoldali egyenlet rendezése: előbb az ismeretleneket gyűjtjük egy oldalra, majd a számokat a másik oldalra, végül osztunk az x együtthatójával.',
  },
  {
    type: 'tip',
    title: 'Melyik oldalra érdemes rendezni az ismeretlent?',
    body: `Mindig **oda gyűjtsd az $x$-eket, ahol nagyobb az együttható** (vagyis a kisebbet vond ki mindkét oldalból)! Így elkerülöd a negatív együtthatót és az előjelhibákat.
- Például $2x + 9 = 5x - 3$ esetén vonj ki $2x$-et: $9 = 3x - 3 \\implies 12 = 3x \\implies x = 4$. (A $12 = 3x$ ugyanazt mondja, mint a $3x = 12$: az egyenlet két oldala felcserélhető.)`,
  },
  {
    type: 'mistake',
    levels: HATODIK,
    title: 'Átviszi a tagot, de nem fordítja meg az előjelét',
    wrong: `„$5x + 4 = 3x + 10 \\implies 5x + 3x = 10 + 4 \\implies 8x = 14$.”`,
    why: `Az „átvitel” valójában mérlegelv: a $3x$-et mindkét oldalból **kivonjuk**, a $4$-et mindkét oldalból **kivonjuk**. Így a bal oldalon $5x - 3x$, a jobb oldalon $10 - 4$ marad, nem összeg.`,
    right: `$5x + 4 = 3x + 10 \\quad / - 3x \\implies 2x + 4 = 10 \\quad / - 4 \\implies 2x = 6 \\implies x = 3$. Ellenőrzés: $19 = 19$ ✓.`,
  },

  // ── 3/b. Miért szabad mindkét oldallal ugyanazt tenni? ─────────
  { type: 'section', title: 'Miért szabad mindkét oldallal ugyanazt csinálni?' },
  {
    type: 'text',
    body: `Az egyenlet egy **állítás**: a bal oldal ugyanannyit ér, mint a jobb oldal. Ha két egyenlő mennyiséghez ugyanazt hozzáadod, vagy mindkettőből ugyanannyit elveszel, a két eredmény is egyenlő marad. Ugyanez igaz, ha mindkettőt ugyanannyiszorosára veszed, vagy ugyanannyi egyenlő részre osztod. A mérlegen ez látszik: ha mindkét serpenyőből levesz egy $x$-et, majd $3$ egységet, a mérleg végig vízszintes marad.`,
  },
  {
    type: 'figure',
    figure: (
      <BalanceSequence
        steps={[
          { left: [2, 3], right: [1, 7], equation: '2x + 3 = x + 7', op: '− x' },
          { left: [1, 3], right: [0, 7], equation: 'x + 3 = 7', op: '− 3' },
          { left: [1, 0], right: [0, 4], equation: 'x = 4' },
        ]}
      />
    ),
    caption: 'Minden sorban egyensúly van. Az utolsó mérlegről leolvasható: egy $x$ ugyanannyit nyom, mint $4$ egység.',
  },
  {
    type: 'text',
    body: `**Miért nem változik közben a megoldás?** Mert minden lépés **visszacsinálható**. Ha a $2x + 3 = x + 7$-ből kivontunk $x$-et, az $x + 3 = 7$-hez $x$-et hozzáadva visszakapjuk az eredetit. Ami az egyik egyenletnek megoldása, az a másiknak is, és fordítva. Ezért mondjuk, hogy a két egyenlet **ekvivalens** (egyenértékű).

Ami viszont **nem** szabályos:
- csak az egyik oldalhoz hozzáadni valamit, a másikhoz nem;
- az egyik oldalnak csak az egyik tagját osztani vagy szorozni (pl. $4x + 8 = 20 \\; / : 4$ után nem $x + 8 = 5$, hanem $x + 2 = 5$);
- nullával szorozni vagy osztani (erről szól a következő rész).`,
  },

  // ── 3/c. Miért nem szabad 0-val szorozni vagy osztani? ─────────
  { type: 'section', title: 'Miért nem szabad 0-val szorozni vagy osztani?' },
  {
    type: 'text',
    body: `A mérlegelv szabályában szerepel egy apró, de fontos feltétel: szorozni és osztani csak **nullától különböző** számmal szabad. Nézzük meg, mi romlana el!`,
  },
  {
    type: 'figure',
    figure: <ZeroOperationTrap />,
    caption: 'Bal: a $0$-val szorzás minden egyenletből $0 = 0$-t csinál, még a hamisból is. Jobb: $0$-val osztani nem lehet, mert nincs olyan szám, amelyet $0$-val szorozva $12$-t kapnánk.',
  },
  {
    type: 'text',
    body: `**Miért baj a 0-val szorzás?** Mert **nem csinálható vissza**. Az $x = 4$ egyenletnek egy megoldása van, de $/ \\cdot 0$ után $0 = 0$ lesz belőle, amely minden számra igaz. Visszafelé pedig $0$-val kellene osztani, az pedig nem megy: elveszett az információ, a megoldás „szétfolyt”.

**Miért nem lehet 0-val osztani?** Az osztás a szorzás megfordítása: $12 : 3 = 4$, mert $4 \\cdot 3 = 12$. A $12 : 0$ eredménye olyan szám lenne, amelyet $0$-val szorozva $12$-t kapunk. Ilyen szám nincs, hiszen bármit szorzunk $0$-val, $0$ lesz. Ezért a $0$-val osztás **nincs értelmezve**.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Rejtett nullával osztás:** a $3x = 5x$ egyenletnél csábító $x$-szel osztani, ekkor $3 = 5$ jön ki, mintha nem lenne megoldás. Csakhogy az $x$ lehet $0$ is, és $0$-val nem szabad osztani! Helyesen: $/ - 3x$, így $0 = 2x$, tehát $x = 0$. Ellenőrzés: $3 \\cdot 0 = 5 \\cdot 0$ ✓. Ismeretlent tartalmazó kifejezéssel **ne ossz**, inkább vond ki.`,
  },

  // ── 4. Zárójeles elsőfokú egyenletek (8. osztály) ──────────
  { type: 'section', levels: NYOLCADIK, title: 'Zárójeles elsőfokú egyenletek' },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Zárójeles egyenletek megoldási menete',
    body: `Ha az egyenlet zárójeleket tartalmaz, a mérlegelv alkalmazása előtt **egyszerűsítsd mindkét oldalt**:
1. **Bontsd fel a zárójeleket!** Szorzásnál a külső tényezővel **minden belső tagot** szorozz meg.
   - Ha a zárójel előtt **mínusz** áll (pl. $-(2x - 5)$ vagy $-4(x + 2)$), akkor **minden belső tag előjele megfordul**!
2. **Vond össze az egynemű tagokat** külön-külön a bal oldalon és a jobb oldalon!
3. **Alkalmazd a mérlegelvet** (rendezés $x$-re, osztás), majd ellenőrizz!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <EquationStepsFlow
        title="Zárójeles egyenlet: 3(2x − 1) − 4(x + 2) = 5"
        steps={[
          { equation: '3(2x − 1) − 4(x + 2) = 5', op: 'zárójelbontás', opKind: 'rewrite' },
          { equation: '6x − 3 − 4x − 8 = 5', op: 'összevonás', opKind: 'rewrite' },
          { equation: '2x − 11 = 5', op: '+ 11' },
          { equation: '2x = 16', op: ': 2' },
          { equation: 'x = 8', note: 'Ellenőrzés: 45 − 40 = 5 ✓', highlight: 'result' },
        ]}
      />
    ),
    caption: 'Előbb átírjuk a bal oldalt (borostyán: zárójelbontás, összevonás), és csak utána jönnek a mérlegelv lépései (kék).',
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Miért fordul meg minden előjel a mínusz után?** A $-4(x + 2)$ azt jelenti, hogy az $(x + 2)$ négyszeresét **elvesszük**. Ha az egész összeget vesszük el, akkor az $x$-ek négyszeresét **és** a $2$ négyszeresét is el kell venni: $-4x - 8$. Hasonlóan a $-(5x - 7)$: ha egy különbséget veszünk el, a kivonandót „visszakapjuk”, ezért lesz belőle $-5x + 7$. Röviden: $(-4) \\cdot x = -4x$ és $(-4) \\cdot (+2) = -8$, a szorzás minden tagra külön vonatkozik.`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Mínusz előjelű szorzó a zárójel előtt',
    wrong: `„$3(2x - 1) - 4(x + 2) = 5 \\implies 6x - 3 - 4x + 8 = 5$.”`,
    why: `A $-4$-gyel a $+2$-t is meg kell szorozni: $(-4) \\cdot (+2) = -8$, nem pedig $+8$! Sok diák csak az első tagnál veszi figyelembe a mínuszt.`,
    right: `$6x - 3 - 4x - 8 = 5 \\implies 2x - 11 = 5 \\implies 2x = 16 \\implies x = 8$.`,
  },

  // ── 5. Törtes egyenletek és a mínusz előjel csapdája (8. osztály) ─
  { type: 'section', levels: NYOLCADIK, title: 'Törtes egyenletek és a mínusz előjel csapdája' },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `Ha az egyenletben számok vannak a nevezőben (például $\\frac{x + 2}{3} - \\frac{x - 1}{2} = 1$), a leggyorsabb út, ha **eltüntetjük a nevezőket**: megszorozzuk az **egyenlet minden egyes tagját** a nevezők legkisebb közös többszörösével (**LKKT**).`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <FractionLcmCancelDiagram lcm={6} />,
    caption: 'Mindegyik tagot megszorozzuk a nevezők LKKT-jával (6-tal). A törtvonal előtti mínusz jel miatt a (x − 1) számláló zárójelben marad!',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'A törtes egyenletek két aranyszabálya',
    body: `1. **Minden tagot szorozz meg az LKKT-val**, azokat a tagokat is (például az $= 1$-et vagy a $+ 2x$-et), amelyekben nincs tört!
2. **A törtvonal zárójelként működik!** Ha a tört előtt mínusz van, például $-\\frac{x - 1}{2}$, és $6$-tal szorzol, akkor a maradék $3$-ast **zárójellel** írd: $-3(x - 1) = -3x + 3$, különben elrontod a második tag előjelét!`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Miért kell minden tagot szorozni?** A mérlegelv szerint a **teljes** bal oldalt és a **teljes** jobb oldalt szorozzuk $6$-tal. Egy összeg vagy különbség $6$-szorosa úgy kapható, hogy minden tagját megszorozzuk $6$-tal, ezért egyetlen tag sem maradhat ki. **Miért éppen az LKKT?** Bármelyik közös többszörössel (pl. $12$-vel) eltűnnének a nevezők, de a legkisebbel a legkisebbek maradnak a számok, így kevesebb a számolási hiba.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <EquationStepsFlow
        title="Törtes egyenlet lépésről lépésre"
        steps={[
          { equation: '(x + 2)/3 − (x − 1)/2 = 1', op: '· 6' },
          { equation: '2(x + 2) − 3(x − 1) = 6', op: 'zárójelbontás', opKind: 'rewrite' },
          { equation: '2x + 4 − 3x + 3 = 6', op: 'összevonás', opKind: 'rewrite' },
          { equation: '−x + 7 = 6', op: '− 7' },
          { equation: '−x = −1', op: '· (−1)' },
          { equation: 'x = 1', note: 'Ellenőrzés: 1 − 0 = 1 ✓', highlight: 'result' },
        ]}
      />
    ),
    caption: 'A nevezők eltüntetése után a törtes egyenlet zárójeles egyenletté válik, és onnan ugyanúgy folytatjuk.',
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Elfelejtett egész tag és elmaradt zárójel a számláló körül',
    wrong: `„$\\frac{x + 2}{3} - \\frac{x - 1}{2} = 1 \\quad / \\cdot 6 \\implies 2x + 4 - 3x - 3 = 1$.”`,
    why: `Két klasszikus hiba egyszerre: (1) a jobb oldalon lévő $1$-et elfelejtette megszorozni $6$-tal; (2) $-3(x - 1) = -3x + 3$, nem $-3x - 3$!`,
    right: `$2(x + 2) - 3(x - 1) = 6 \\cdot 1 \\implies 2x + 4 - 3x + 3 = 6 \\implies -x + 7 = 6 \\implies x = 1$.`,
  },

  // ── 6. Különleges esetek: azonosság és ellentmondás (8. osztály) ─
  { type: 'section', levels: NYOLCADIK, title: 'Különleges esetek: azonosság és ellentmondás' },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `Előfordul, hogy a mérlegelv során az $x$-ek **mindkét oldalról teljesen kiesnek** (azaz $0 \\cdot x$ marad). Ilyenkor két teljesen eltérő eset lehetséges attól függően, hogy mi marad a számok oldalán:`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <SpecialCasesComparison />,
    caption: 'Egyetlen megoldás (x = 4), azonosság (0 = 0, minden szám megoldás) és ellentmondás (0 = −5, nincs megoldás).',
  },
  {
    type: 'definition',
    levels: NYOLCADIK,
    term: 'Azonosság és ellentmondás',
    body: `Miután összevontuk és egy oldalra rendeztük az $x$-eket:

| Végeredmény | Matematikai alak | Jelentés | Megoldáshalmaz |
|---|---|---|---|
| $a \\cdot x = b$ ($a \\neq 0$) | Egyetlen érték | Egyértelmű megoldás | $x = \\frac{b}{a}$ |
| $0 = 0$ (igaz állítás) | $0 \\cdot x = 0$ | **Azonosság:** bármely $x$-re teljesül | Végtelen sok megoldás ($\\mathbb{R}$) |
| $0 = c$ ($c \\neq 0$, hamis állítás) | $0 \\cdot x = c$ | **Ellentmondás:** semelyik $x$-re nem igaz | Nincs megoldás ($\\emptyset$) |`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Miért jelent a $0 = 0$ végtelen sok megoldást?** Nézzük a két oldal **különbségét**! A $2(x + 3) = 2x + 1$ egyenletben a bal oldal $2x + 6$, a jobb oldal $2x + 1$, a különbségük $(2x + 6) - (2x + 1) = 5$, bármi is az $x$. A két oldal tehát **mindig** pontosan $5$-tel tér el, soha nem lesz egyenlő: ellentmondás. Ha a különbség $0$ lenne (pl. $2(x + 3) = 2x + 6$), akkor minden $x$-re egyenlők: azonosság. A mérlegelv lépései csak ezt a különbséget teszik láthatóvá.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <TrialTable
        headers={['x', 'B.o. = 2(x + 3)', 'J.o. = 2x + 1', 'B.o. − J.o.']}
        rows={[
          ['0', '6', '1', '5'],
          ['1', '8', '3', '5'],
          ['2', '10', '5', '5'],
          ['5', '16', '11', '5'],
        ]}
        colWidth={112}
      />
    ),
    caption: 'Ellentmondásnál a két oldal különbsége minden $x$-re ugyanaz (itt $5$), sosem $0$, ezért nincs megoldás.',
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Gyorsteszt két számmal',
    body: `Elsőfokú egyenletnél a $\\text{B.o.} - \\text{J.o.}$ különbség vagy minden $x$-nél más, vagy mindig ugyanannyi. Helyettesíts be két különböző számot (pl. $x = 0$ és $x = 1$):
- ha **mindkettőre** igaz az egyenlőség, akkor biztosan **azonosság**;
- ha a különbség mindkettőnél **ugyanaz a nem nulla szám**, akkor **ellentmondás**;
- ha a különbség változik, akkor **pontosan egy** megoldás van.`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'A 0 = 0 és az x = 0 összekeverése',
    wrong: `„Ha a végén $0 = 0$ jön ki, akkor az egyenlet megoldása $x = 0$.”`,
    why: `A $0 = 0$ állításban már nincs benne az $x$, és $x$ bármilyen értéke mellett igaz (pl. $x = 5$-re is $2(5+3) = 2 \\cdot 5 + 6$). Ha viszont $3x = 0$ jön ki, annak valóban az egyetlen megoldása $x = 0$!`,
    right: `$3x = 0 \\implies x = 0$ (1 megoldás); $0 \\cdot x = 0$ (vagy $0 = 0$) $\\implies$ **minden valós szám** megoldás (végtelen sok megoldás).`,
  },

  // ── 6/b. Egyenlet felírása (6. osztály) ──────────────────────
  { type: 'section', levels: HATODIK, title: 'Egyenlet felírása mérlegről és gondolt számból' },
  {
    type: 'text',
    levels: HATODIK,
    body: `A felvételin az egyenletet gyakran **neked kell felírnod**: egy mérlegrajzról vagy egy „gondoltam egy számra” típusú mondatból. A szöveg minden darabjának megvan a párja az egyenletben, ezt mutatja a táblázat a következő mondatra: *„Egy szám háromszorosánál $5$-tel nagyobb szám ugyanannyi, mint a szám kétszeresénél $17$-tel nagyobb szám.”*`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: (
      <TrialTable
        headers={['A szövegben', 'Az egyenletben']}
        rows={[
          ['egy szám', 'x'],
          ['a szám háromszorosa', '3x'],
          ['annál 5-tel nagyobb', '3x + 5'],
          ['ugyanannyi, mint', '='],
          ['a szám kétszerese', '2x'],
          ['annál 17-tel nagyobb', '2x + 17'],
        ]}
        colWidth={190}
      />
    ),
    caption: 'A mondatból darabonként épül fel az egyenlet: $3x + 5 = 2x + 17$. Megoldva ($/ - 2x$, majd $/ - 5$): $x = 12$.',
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'Egyenletírás lépései',
    body: `1. Döntsd el, mi az ismeretlen, és **nevezd el** $x$-nek (egy doboz tömege, a gondolt szám).
2. Mérlegnél: a **bal serpenyő** tartalma lesz a bal oldal, a **jobb serpenyőé** a jobb oldal, az egyensúly az egyenlőségjel. Szövegnél: a „ugyanannyi, mint”, „egyenlő”, „kapjuk” szavak helyére kerül az egyenlőségjel.
3. Oldd meg az egyenletet lebontogatással vagy a mérlegelvvel.
4. Az eredményt a **szövegbe** (vagy a mérlegre) helyettesítsd vissza: $3 \\cdot 12 + 5 = 41$ és $2 \\cdot 12 + 17 = 41$ ✓.`,
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `**Miért érdemes egyenletet írni?** Mert a szöveg összes feltétele egyetlen sorba kerül, és onnan már a megszokott, biztos lépésekkel jutsz el a megoldásig. Próbálgatással is kijönne a $12$, de ha a gondolt szám $37$ vagy $125$ lenne, az egyenlet ugyanilyen gyors, a próbálgatás viszont nagyon lassú.`,
  },

  // ── 7. Ellenőrzés lépései ────────────────────────────────────
  { type: 'section', title: 'Ellenőrzés: hogyan szerezz biztos pontokat?' },
  {
    type: 'rule',
    title: 'A hibamentes ellenőrzés aranyszabálya',
    body: `Az ellenőrzésnél a kapott gyököt **mindig az eredeti, legelső sorban álló egyenletbe** helyettesítsd vissza, ne egy közbülső sorba, mert ha ott rontottál, az ellenőrzés is becsap!
- Számítsd ki külön a bal oldalt (**B.o.**) és külön a jobb oldalt (**J.o.**).
- Ha $\\text{B.o.} = \\text{J.o.}$, biztos lehetsz benne, hogy a válaszod $100\\%$ helyes.`,
  },
  {
    type: 'figure',
    figure: (
      <TwoColumnCompare
        title="Ellenőrzés: 5x − 4 = 2x + 11, ha x = 5"
        left={{ title: 'B.o. = 5x − 4', lines: ['5 · 5 − 4', '= 25 − 4', '= 21'] }}
        right={{ title: 'J.o. = 2x + 11', lines: ['2 · 5 + 11', '= 10 + 11', '= 21'] }}
        result="B.o. = J.o. = 21 ✓"
        ariaLabel="Ellenőrzés behelyettesítéssel: bal oldal és jobb oldal külön kiszámolva"
      />
    ),
    caption: 'A két oldalt külön-külön számoljuk ki. Mivel mindkettő $21$, az $x = 5$ valóban megoldás.',
  },
  {
    type: 'text',
    body: `**Miért biztos az ellenőrzés?** A megoldás definíciója éppen az, hogy behelyettesítve a két oldal egyenlő lesz. Ha az eredeti egyenletben $\\text{B.o.} = \\text{J.o.}$, akkor a szám **definíció szerint** megoldás, akárhogy jutottál is hozzá. Ha pedig nem egyenlő, akkor biztosan hiba van valahol, akkor is, ha minden lépés jónak tűnt.`,
  },

  // ── Összefoglalás ──────────────────────────────────────────
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés ───────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Melyik egyenletnek megoldása (gyöke) az $x = 4$?`,
        options: ['$2x + 3 = 11$', '$3x - 2 = 14$', '$20 - x = 24$'],
        correct: 0,
        feedback: `Behelyettesítve: $2 \\cdot 4 + 3 = 8 + 3 = 11$ ($\\text{B.o.} = \\text{J.o.}$). A másik kettőnél $3 \\cdot 4 - 2 = 10 \\neq 14$ és $20 - 4 = 16 \\neq 24$.`,
      },
      {
        question: `Mi a $42 - x = 15$ egyenlet megoldása?`,
        options: ['$x = 57$', '$x = 27$', '$x = -27$'],
        correct: 1,
        feedback: `A kivonandót keressük: $x = 42 - 15 = \\mathbf{27}$. Ellenőrzés: $42 - 27 = 15$. ✓`,
      },
      {
        question: `Oldd meg a mérlegelvvel: $5x - 4 = 2x + 11$!`,
        options: ['$x = 3$', '$x = 5$', '$x = 7$'],
        correct: 1,
        feedback: `Kivonunk $2x$-et: $3x - 4 = 11$, hozzáadunk $4$-et: $3x = 15$, osztunk $3$-mal: $x = \\mathbf{5}$.`,
      },
      {
        question: `Ha egy egyenlet ellenőrzésekor $\\text{B.o.} = 17$ és $\\text{J.o.} = 19$ jön ki, mit jelent ez?`,
        options: [
          'A kapott szám majdnem jó megoldás',
          'A kapott szám nem megoldása az egyenletnek, újra kell számolni',
          'Az egyenletnek végtelen sok megoldása van',
        ],
        correct: 1,
        feedback: `Megoldás csak akkor jó, ha $\\text{B.o.} = \\text{J.o.}$ pontosan teljesül. Ha eltér, valahol számolási vagy előjelhiba történt.`,
      },
      {
        question: `Mi legyen az **első** lépés a $4x + 9 = 33$ egyenlet lebontogatásánál?`,
        levels: HATODIK,
        options: ['Kivonunk $9$-et mindkét oldalból', 'Elosztjuk mindkét oldalt $4$-gyel', 'Hozzáadunk $9$-et mindkét oldalhoz'],
        correct: 0,
        feedback: `Az utolsó művelet a $+9$ volt, ezt bontjuk le először: $4x = 24$, majd $: 4$ után $x = \\mathbf{6}$. Ellenőrzés: $4 \\cdot 6 + 9 = 33$ ✓.`,
      },
      {
        question: `Mi a $3 \\cdot (x - 2) = 21$ egyenlet megoldása?`,
        levels: HATODIK,
        options: ['$x = 9$', '$x = 5$', '$x = 7$'],
        correct: 0,
        feedback: `Lebontogatva: $x - 2 = 21 : 3 = 7$, így $x = 7 + 2 = \\mathbf{9}$. Ellenőrzés: $3 \\cdot (9 - 2) = 3 \\cdot 7 = 21$ ✓. (A $7$ csak a zárójel értéke!)`,
      },
      {
        question: `Melyik átalakítás **nem** szabályos egy egyenletnél?`,
        options: [
          'Mindkét oldalhoz hozzáadunk $7$-et',
          'Mindkét oldalt megszorozzuk $0$-val',
          'Mindkét oldalt megszorozzuk $(-2)$-vel',
        ],
        correct: 1,
        feedback: `A $0$-val szorzás után minden egyenletből $0 = 0$ lesz, és ez nem csinálható vissza, ezért megváltozna a megoldások halmaza. Negatív számmal szorozni szabad, csak nullával nem.`,
      },
      {
        question: `Mi történik, ha a $\\frac{x + 1}{2} - \\frac{x - 3}{4} = 2$ egyenletet megszorzod $4$-gyel?`,
        levels: NYOLCADIK,
        options: [
          '$2(x + 1) - (x - 3) = 8$',
          '$2(x + 1) - x - 3 = 2$',
          '$2x + 1 - x + 3 = 8$',
        ],
        correct: 0,
        feedback: `Minden tagot megszorzunk $4$-gyel ($2 \\cdot 4 = 8$), és a második tört számlálója körül zárójel marad: $2(x + 1) - (x - 3) = 8$.`,
      },
      {
        question: `Hány megoldása van a $3(x + 2) = 3x + 1$ egyenletnek a valós számok halmazán?`,
        levels: NYOLCADIK,
        options: ['Egy megoldása van ($x = 0$)', 'Végtelen sok megoldása van', 'Nincs megoldása ($\\emptyset$)'],
        correct: 2,
        feedback: `Felbontva: $3x + 6 = 3x + 1 \\implies 6 = 1$ (ellentmondás, $0 \\cdot x = -5$). Semelyik $x$ nem teszi igazzá, tehát **nincs megoldás**.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Lépésről lépésre kidolgozott feladatok mérleggel, zárójelekkel, törtekkel, különleges esetekkel és pontozott felvételi mintafeladatokkal.`,
  },
];
