import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  BrokenDomino,
  DirectVsIndirect,
  DominoChain,
  ExampleVsCounterexample,
  MathPyramid,
  PigeonholeBoxes,
  PigeonholeSquare,
  TheoremStructure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 1.4 Tételek és bizonyítási módszerek – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const bizonyitasTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `**2024 óta középszinten is** megjelentek az egyszerű bizonyítási és indoklási feladatok! Az I. részben 2–4 pontos rövid kérdésként kérhetnek **ellenpéldát** egy hamis állítás cáfolatára, vagy egy egyszerű állítás igazságértékének indoklását. A II. részben gyakori részfeladat (3–6 pont) egy **algebrai azonosság**, egy **oszthatósági állítás** (pl. páros/páratlan számok, egymást követő egészek) vagy egy **geometriai tulajdonság** direkt bizonyítása. A javítási útmutató szigorú: néhány konkrét számpélda kipróbálása **nem ér teljes pontot** általános állítás bizonyításakor!`,
    typicalTasks: [
      'Cáfold egyetlen ellenpéldával, hogy minden $n$ pozitív egészre $n^2 + n + 11$ prímszám!',
      'Bizonyítsd be, hogy bármely két egymást követő páratlan szám összege osztható 4-gyel!',
      'Igazold, hogy minden valós $x$-re $x^2 - 6x + 11 > 0$!',
      'Döntsd el, hogy az alábbi állítás megfordítása igaz-e, és válaszodat indokold!',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a bizonyítás **alapkövetelmény** mind az írásbelin, mind a szóbelin. Az írásbeli II. részében rendszeresen szerepel **teljes indukció** (összegképlet, oszthatóság, egyenlőtlenség), **skatulyaelv** (számelméleti, kombinatorikai vagy geometriai köntösben), illetve **indirekt bizonyítás** (irracionalitás, oszthatóság, egyenlőtlenség). A **szóbeli érettségin** minden tételcsoportban vannak kötelezően bizonyítandó tételek (pl. $\\sqrt{2}$ irracionalitása, Pitagorasz-tétel, számtani és mértani sorozat képletei, logaritmus-azonosságok, kerületi szögek tétele).`,
    typicalTasks: [
      'Bizonyítsd be teljes indukcióval, hogy minden $n \\ge 1$ egészre $6 \\mid n^3 + 5n$!',
      'Bizonyítsd be indirekt módon, hogy $\\sqrt{3}$ irracionális szám!',
      'Igazold a skatulyaelv segítségével, hogy 7 tetszőleges egész szám között mindig van kettő, amelynek a különbsége osztható 6-tal!',
      'Egy 2 egység oldalú négyzetbe 5 pontot helyezünk. Bizonyítsd be, hogy van köztük kettő, amelyek távolsága legfeljebb $\\sqrt{2}$!',
    ],
  },
  {
    type: 'text',
    body: `A matematikában nem elég „érezni” vagy pár példán kipróbálni, hogy egy állítás igaz: **bizonyítani** kell, vagy egyetlen **ellenpéldával** megcáfolni. Ebben a leckében megnézzük, hogyan épül fel a matematika axiómákból, definíciókból és tételekből, hogyan működnek a középszintű **direkt bizonyítások**, majd emelt szinten végigvesszük a három klasszikus bizonyítási eszközt: az **indirekt bizonyítást**, a **skatulyaelvet** és a **teljes indukciót**.`,
  },

  // ── 1. A matematika építménye: axióma, definíció, tétel ────
  { type: 'section', title: 'A matematika építménye: axióma, definíció, tétel' },
  {
    type: 'text',
    body: `A matematika olyan, mint egy szigorú szabályok szerint felhúzott épület. Nem magyarázhatunk meg minden fogalmat egy másik fogalommal a végtelenségig, és nem bizonyíthatunk minden állítást egy korábbi állításra hivatkozva a végtelenségig – valahol **el kell kezdeni**. Ezért van szükség alapfogalmakra és axiómákra.`,
  },
  {
    type: 'figure',
    figure: <MathPyramid />,
    caption: 'A matematika axiomatikus felépítése: az alapfogalmakra és axiómákra épülnek a definíciók, azokra pedig a bizonyított tételek.',
  },
  {
    type: 'definition',
    term: 'Axióma, definíció, tétel, sejtés',
    body: `- **Alapfogalom:** olyan kiinduló fogalom, amelyet más fogalmakkal nem definiálunk (pl. *pont*, *egyenes*, *halmaz*).
- **Axióma (alapigazság):** bizonyítás nélkül igaznak elfogadott kiinduló állítás (pl. *bármely két különböző pontra pontosan egy egyenes illeszkedik*).
- **Definíció (meghatározás):** új fogalom pontos, egyértelmű leírása korábban már ismert fogalmak segítségével (pl. *egy egész szám páros, ha osztható 2-vel*). A definíciót **nem kell bizonyítani**, az megállapodás.
- **Tétel:** olyan igaz állítás, amelyet axiómákból, definíciókból és korábban már igazolt tételekből logikai lépésekkel **bebizonyítottunk**.
- **Sejtés:** olyan állítás, amelyről sok példa alapján azt gyanítjuk, hogy igaz, de még **nincs bebizonyítva** (és nem is cáfolták meg), pl. a Goldbach-sejtés.`,
  },
  {
    type: 'tip',
    title: 'Definíció vagy tétel? A gyors próba',
    body: `Tedd fel a kérdést: *„Miért?”* Ha a válasz az, hogy *„mert így neveztük el”*, akkor **definícióról** van szó (pl. a deltoid definíciója: olyan négyszög, amelynek két-két szomszédos oldala egyenlő). Ha a válaszhoz **érvelés, levezetés** kell, akkor **tétel** (pl. a deltoid átlói merőlegesek egymásra).`,
  },

  // ── 2. A tétel szerkezete: feltétel és állítás ─────────────
  { type: 'section', title: 'A tétel szerkezete: feltétel és állítás' },
  {
    type: 'text',
    body: `A legtöbb matematikai tétel **„Ha $A$, akkor $B$”** alakba írható át (jele: $A \\Rightarrow B$). Itt $A$ a tétel **feltétele**, $B$ pedig a tétel **állítása** (következménye). Akkor is érdemes ezt a két részt tisztán szétválasztani, ha a tétel szövege nem „Ha…, akkor…” szavakkal kezdődik.

*Példa:* „Minden 6-tal osztható egész szám osztható 3-mal.”
- **Feltétel ($A$):** $n$ osztható 6-tal.
- **Állítás ($B$):** $n$ osztható 3-mal.`,
  },
  {
    type: 'figure',
    figure: <TheoremStructure />,
    caption: 'Egy tétel (A ⇒ B) igazságából nem következik automatikusan a megfordítása (B ⇒ A).',
  },
  {
    type: 'rule',
    title: 'Megfordítás és ekvivalencia',
    body: `- Az $A \\Rightarrow B$ tétel **megfordítása** a $B \\Rightarrow A$ állítás. Egy igaz tétel megfordítása lehet **igaz** is (pl. Pitagorasz-tétel és megfordítása), de lehet **hamis** is (pl. „ha $n$ osztható 3-mal, akkor 6-tal is” – hamis, mert $n = 9$ cáfolja).
- Ha **mindkét irány igaz** ($A \\Rightarrow B$ és $B \\Rightarrow A$), akkor **ekvivalenciáról** beszélünk: $A \\Leftrightarrow B$ (*„akkor és csak akkor”*). Ilyenkor a bizonyításnak **két irányt** kell igazolnia!
- Az $A \\Rightarrow B$ állítással logikailag egyenértékű a **kontrapozíciója**: $\\neg B \\Rightarrow \\neg A$ (*„ha $B$ nem teljesül, akkor $A$ sem teljesülhet”*).`,
  },
  {
    type: 'tip',
    title: 'Szükséges és elégséges feltétel',
    body: `Az $A \\Rightarrow B$ tételben $A$ **elégséges feltétele** $B$-nek (elég, ha $n$ osztható 6-tal, már biztosan osztható 3-mal), $B$ pedig **szükséges feltétele** $A$-nak (ahhoz, hogy 6-tal osztható legyen, mindenképp oszthatónak kell lennie 3-mal). Az $A \\Leftrightarrow B$ esetben $A$ **szükséges és elégséges** feltétele $B$-nek.`,
  },

  // ── 3. Példa és ellenpélda ─────────────────────────────────
  { type: 'section', title: 'Példa és ellenpélda' },
  {
    type: 'text',
    body: `Az érettségin az egyik legfontosabb logikai különbség az **általános** (*„minden”*, *„bármely”*, $\\forall$) és a **létezési** (*„létezik”*, *„van olyan”*, $\\exists$) állítások igazolása és cáfolata között van.`,
  },
  {
    type: 'figure',
    figure: <ExampleVsCounterexample />,
    caption: 'Általános állítást egyetlen ellenpélda megdönt, létezési állítást egyetlen jó példa bebizonyít.',
  },
  {
    type: 'rule',
    title: 'Mit igazol egyetlen példa vagy ellenpélda?',
    body: `1. **„Minden $x$-re igaz $P(x)$”** (általános állítás):
   - **Cáfolat:** elég **egyetlen ellenpélda**, amely teljesíti a feltételt, de az állítást nem.
   - **Bizonyítás:** akármennyi konkrét példa **kevés** (kivéve, ha az összes lehetséges esetet végignézzük, mert csak véges sok van); általános betűs érvelés kell!
2. **„Létezik olyan $x$, amelyre igaz $P(x)$”** (egzisztenciális állítás):
   - **Bizonyítás:** elég **egyetlen megfelelő példa** megadása és ellenőrzése.
   - **Cáfolat:** általánosan kell belátni, hogy **egyetlen** $x$-re sem teljesül.`,
  },
  {
    type: 'text',
    body: `**Híres figyelmeztető példa:** tekintsük az $f(n) = n^2 + n + 41$ kifejezést pozitív egész $n$-ekre!
- $n = 1 \\Rightarrow 43$ (prím),
- $n = 2 \\Rightarrow 47$ (prím),
- $n = 3 \\Rightarrow 53$ (prím), …,
- egészen $n = 39$-ig mind prímszámot ad!

Mégis hamis az az állítás, hogy *„minden pozitív egész $n$-re $n^2 + n + 41$ prímszám”*, mert $n = 40$-re $40^2 + 40 + 41 = 40 \\cdot 41 + 41 = 41^2$ (és $n = 41$-re $41(41 + 1 + 1) = 41 \\cdot 43$), ami **összetett szám**. Még 39 helyes példa sem bizonyít egy általános állítást!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Melyik állítás **definíció**, és nem bizonyítandó tétel?`,
        options: [
          'A háromszög belső szögeinek összege $180^\\circ$.',
          'Egy pozitív egész szám prímszám, ha pontosan két pozitív osztója van.',
          'Minden 4-gyel osztható szám páros.',
        ],
        correct: 1,
        feedback: `A prímszám fogalmának meghatározása **definíció** (megállapodás). A másik kettő korábbi fogalmakból/axiómákból levezethető **tétel**.`,
      },
      {
        question: `Mi a cáfolata annak az állításnak, hogy „minden páratlan szám osztható 3-mal vagy 5-tel”?`,
        options: [
          'Például a 15, mert 3-mal is és 5-tel is osztható.',
          'Például a 4, mert nem osztható sem 3-mal, sem 5-tel.',
          'Például a 7, mert páratlan, mégsem osztható sem 3-mal, sem 5-tel.',
        ],
        correct: 2,
        feedback: `Az ellenpéldának **teljesítenie kell a feltételt** (páratlan), de **nem teljesítheti az állítást** (nem osztható sem 3-mal, sem 5-tel). A 4 nem páratlan, így nem ellenpélda; a 15 pedig teljesíti az állítást.`,
      },
      {
        question: `Igaz-e, hogy az „$n$ osztható 4-gyel $\\Rightarrow n$ páros” tétel **megfordítása** is igaz?`,
        options: [
          'Nem, mert $n = 6$ páros, mégsem osztható 4-gyel.',
          'Igen, mert minden páros szám osztható 4-gyel.',
          'Igen, mert a 4 páros szám.',
        ],
        correct: 0,
        feedback: `A megfordítás: „ha $n$ páros, akkor $n$ osztható 4-gyel”. Ez hamis, ellenpélda pl. $n = 2$ vagy $n = 6$.`,
      },
    ],
  },

  // ── 4. Egyszerű direkt bizonyítások ────────────────────────
  { type: 'section', title: 'Egyszerű direkt bizonyítások' },
  {
    type: 'text',
    body: `A **direkt (közvetlen) bizonyítás** a legtermészetesebb út: kiindulunk a feltételből ($A$), felírjuk a megfelelő definíciókat vagy jelöléseket, és érvényes algebrai/logikai lépésekkel közvetlenül eljutunk az állításig ($B$). A 2024-es érettségitől középszinten is három tipikus direkt bizonyítási típus fordul elő:`,
  },
  {
    type: 'rule',
    title: 'Három középszintű direkt bizonyítási séma',
    body: `1. **Oszthatósági és paritásos bizonyítások:**
   - Páros egész szám: $2k$ ($k \\in \\mathbb{Z}$).
   - Páratlan egész szám: $2k + 1$ (vagy $2k - 1$).
   - Három egymást követő egész: $n - 1,\\; n,\\; n + 1$ (vagy $n,\\; n + 1,\\; n + 2$).
   - $m$-mel osztva $r$ maradékot adó szám: $mk + r$.
   - *Cél:* az eredményből emeljük ki a keresett osztót (pl. $4 \\cdot (k + 1)$).
2. **Algebrai egyenlőtlenségek és azonosságok:**
   - Rendezzük az egyenlőtlenséget egy oldalra, és alakítsuk **teljes négyzetté** (vagy négyzetek összegévé), mert minden valós $t$-re $t^2 \\ge 0$!
   - Azonosságnál induljunk az egyik oldalból, és ekvivalens átalakításokkal jussunk el a másik oldalra.
3. **Geometriai direkt bizonyítások:**
   - Használjuk a szögek összegét, váltó- és egyállású szögeket, egybevágósági eseteket (pl. két oldal és a közbezárt szög) vagy Pitagorasz-tételt.`,
  },
  {
    type: 'text',
    body: `**Mintabizonyítás (oszthatóság):** *Bizonyítsd be, hogy bármely két páratlan szám négyzetének különbsége osztható 8-cal!*
- Legyen a két páratlan szám $2a + 1$ és $2b + 1$ ($a, b \\in \\mathbb{Z}$).
- Különbségük:
$$
(2a + 1)^2 - (2b + 1)^2 = (4a^2 + 4a + 1) - (4b^2 + 4b + 1) = 4a(a + 1) - 4b(b + 1).
$$
- Két egymást követő egész szám ($a$ és $a + 1$, illetve $b$ és $b + 1$) közül az egyik biztosan **páros**, így $a(a + 1)$ és $b(b + 1)$ is osztható 2-vel.
- Ezért $4a(a + 1)$ és $4b(b + 1)$ is osztható $4 \\cdot 2 = 8$-cal, tehát a különbségük is osztható 8-cal. $\\blacksquare$`,
  },
  {
    type: 'tip',
    title: 'Különböző betűk különböző számoknak!',
    body: `Ha a feladat „bármely két páratlan számról” szól, **ne** írd mindkettőt $2k + 1$-nek! Akkor csak két *egyenlő* számra bizonyítanál. Használj két különböző egész változót: $2a + 1$ és $2b + 1$ (ahol $a, b \\in \\mathbb{Z}$). Egyetlen betű csak akkor elég, ha a két szám kapcsolódik egymáshoz (pl. *egymást követő* páratlan számok: $2k - 1$ és $2k + 1$).`,
  },

  // ── 5. Bizonyítási csapdák és álbizonyítások ───────────────
  { type: 'section', title: 'Bizonyítási csapdák és álbizonyítások' },
  {
    type: 'text',
    body: `Egy bizonyítás akkor érvényes, ha **minden egyes lépése** logikailag jogos. Egyetlen rejtett hiba (nullával osztás, gyökvonás előjele, körkörös érvelés) olyan „álbizonyításhoz” vezethet, amely látszólag $2 = 1$-et „bizonyít”. Nézzük meg a klasszikus csapdát!

Legyen $a = b$ ($a, b \\ne 0$).
1. Szorozzuk meg mindkét oldalt $a$-val: $a^2 = ab$.
2. Vonjunk ki mindkét oldalból $b^2$-et: $a^2 - b^2 = ab - b^2$.
3. Alakítsuk szorzattá: $(a - b)(a + b) = b(a - b)$.
4. Osszuk el mindkét oldalt $(a - b)$-vel: $a + b = b$.
5. Mivel $a = b$, kapjuk: $2b = b$, amiből $2 = 1$?!

**Hol a hiba?** A **4. lépésben!** Mivel $a = b$, ezért $a - b = 0$, tehát **nullával osztottunk**, ami tilos.`,
  },
  {
    type: 'rule',
    title: 'A négy leggyakoribb bizonyítási hiba',
    body: `1. **Példázgatás általános állítás helyett:** 3–4 szám kipróbálása csak ellenőrzés, nem bizonyítás.
2. **Körkörös érvelés:** a bizonyítandó állításból indulunk ki, és egy igaz állításra (pl. $0 = 0$) jutunk – ez csak akkor bizonyítás, ha **minden lépés visszafelé is igaz (ekvivalens)**, és ezt ki is mondjuk!
3. **Rejtett nullával osztás vagy előjelváltás:** betűs kifejezéssel való osztás előtt mindig meg kell vizsgálni, lehet-e nulla (egyenlőtlenségnél pedig az előjelét!).
4. **Gyökvonásnál az abszolút érték elfelejtése:** $\\sqrt{x^2} = |x|$, nem feltétlenül $x$!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Bizonyítani akarjuk, hogy minden valós $a, b$-re $a^2 + b^2 \\ge 2ab$. Melyik levezetés **hibátlan**?`,
        options: [
          'Kipróbáljuk $a = 1, b = 2$-re ($5 \\ge 4$) és $a = -3, b = 1$-re ($10 \\ge -6$), mindkettő igaz, tehát kész.',
          'Kiindulunk belőle: $a^2 + b^2 \\ge 2ab \\Leftrightarrow a^2 - 2ab + b^2 \\ge 0 \\Leftrightarrow (a - b)^2 \\ge 0$, ami minden valós $a, b$-re igaz, és minden lépés ekvivalens.',
          'Mivel $a^2 + b^2 \\ge 2ab$, szorozzuk meg 0-val: $0 \\ge 0$, ami igaz, tehát az állítás igaz.',
        ],
        correct: 1,
        feedback: `Az ekvivalens átalakítások lánca (vagy még tisztábban: indulás a $(a - b)^2 \\ge 0$ ismert igazságból) hibátlan bizonyítás. A 0-val való szorzás nem ekvivalens lépés (bármilyen hamis állításból $0 \\ge 0$-t csinál!), a példák pedig nem bizonyítanak.`,
      },
      {
        question: `Hol a hiba az alábbi „bizonyításban”? $(-2)^2 = 2^2 \\Rightarrow \\sqrt{(-2)^2} = \\sqrt{2^2} \\Rightarrow -2 = 2$.`,
        options: [
          'Már az első lépés hamis, mert $(-2)^2 \\ne 2^2$.',
          'A második lépésben nem szabad gyököt vonni.',
          'A harmadik lépés hibás, mert $\\sqrt{(-2)^2} = |-2| = 2$, nem $-2$.',
        ],
        correct: 2,
        feedback: `A négyzetgyök mindig **nemnegatív**: $\\sqrt{x^2} = |x|$. Tehát $\\sqrt{(-2)^2} = |-2| = 2$, így $2 = 2$ adódik, nincs ellentmondás.`,
      },
      {
        question: `Hogyan jelölnéd „bármely két egész számot, amelyek közül az egyik páros, a másik páratlan”?`,
        options: [
          '$2k$ és $2k + 1$ ($k \\in \\mathbb{Z}$)',
          '$2k$ és $2m + 1$ ($k, m \\in \\mathbb{Z}$)',
          '$2k$ és $3k$ ($k \\in \\mathbb{Z}$)',
        ],
        correct: 1,
        feedback: `A $2k$ és $2k + 1$ csak **szomszédos** egészeket jelöl! Két tetszőleges (nem feltétlenül egymást követő) páros és páratlan számhoz **két különböző** egész változó kell: $2k$ és $2m + 1$.`,
      },
    ],
  },

  // ── 6. Indirekt bizonyítás (EMELT) ─────────────────────────
  { type: 'section', title: 'Indirekt bizonyítás', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Gyakran előfordul, hogy a feltételből ($A$) nehéz közvetlenül eljutni az állításig ($B$) – különösen akkor, ha valaminek a **nemlétét** (*„nincs ilyen szám”*, *„irracionális”*, *„végtelen sok”*, *„legfeljebb egy”*) kell bizonyítani. Ilyenkor az **indirekt bizonyítás** segít.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <DirectVsIndirect />,
    caption: 'Direkt bizonyításnál A-ból B-be jutunk; indirekt bizonyításnál A-t és ¬B-t feltéve ellentmondásra jutunk.',
  },
  {
    type: 'definition',
    levels: EMELT,
    term: 'Indirekt bizonyítás (reductio ad absurdum)',
    body: `Az $A \\Rightarrow B$ állítás **indirekt bizonyítása** során feltesszük, hogy a feltétel ($A$) igaz, de az állítás **tagadása** ($\\neg B$) is igaz (**indirekt feltevés**). Ebből érvényes logikai lépésekkel **ellentmondásra** jutunk (egy olyan állításra, amely ütközik a feltétellel, az indirekt feltevéssel vagy egy ismert igazsággal). Mivel az ellentmondás lehetetlen, az indirekt feltevés nem lehet igaz – tehát $B$-nek igaznak kell lennie.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Az indirekt bizonyítás 4 kötelező lépése',
    body: `1. **Indirekt feltevés:** mondd ki pontosan a bizonyítandó állítás **tagadását** ($\\neg B$)! (Vigyázz a kvantorokra: „minden $x$-re $P(x)$” tagadása „létezik $x$, amelyre $\\neg P(x)$”; „legalább 2” tagadása „legfeljebb 1”.)
2. **Következtetés:** használd fel a feltételeket és az indirekt feltevést.
3. **Ellentmondás kimondása:** jelöld meg egyértelműen, **mi mivel** került ellentmondásba!
4. **Következtetés levonása:** „Mivel ellentmondásra jutottunk, az indirekt feltevés hamis, tehát az eredeti állítás igaz. $\\blacksquare$”`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Mikor gyanakodj indirekt bizonyításra?',
    body: `Három árulkodó kulcsszó szinte mindig indirekt bizonyítást kiált:
- **„irracionális”** (tagadása: racionális, azaz felírható $\\frac{p}{q}$ egyszerűsített törtként);
- **„végtelen sok”** (tagadása: véges sok, így felsorolhatók $p_1, p_2, \\dots, p_n$);
- **„legfeljebb egy / nincs olyan / nem létezik”** (tagadása: legalább kettő / létezik olyan).`,
  },

  // ── 7. Klasszikus indirekt bizonyítások (EMELT) ────────────
  { type: 'section', title: 'Klasszikus indirekt bizonyítások', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Az alábbi két tétel a matematika legismertebb indirekt bizonyításai – és **mindkettő rendszeres szereplő az emelt szóbeli és írásbeli érettségin**.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: '1. Tétel: √2 irracionális szám',
    body: `**Bizonyítás (indirekt):**
Tegyük fel indirekt, hogy $\\sqrt{2}$ racionális! Ekkor felírható két pozitív, **relatív prím** egész szám hányadosaként:
$$
\\sqrt{2} = \\frac{p}{q}, \\quad p, q \\in \\mathbb{Z}^+, \\; (p; q) = 1.
$$
Négyzetre emelve és $q^2$-tel szorozva:
$$
2q^2 = p^2.
$$
A bal oldal páros, így $p^2$ is páros. Mivel páratlan szám négyzete páratlan, ezért **$p$ is páros**, azaz $p = 2k$ ($k \\in \\mathbb{Z}^+$). Visszahelyettesítve:
$$
2q^2 = (2k)^2 = 4k^2 \\;\\Rightarrow\\; q^2 = 2k^2.
$$
Így $q^2$ is páros, tehát **$q$ is páros**. Ekkor azonban $p$ és $q$ egyaránt osztható 2-vel, ami **ellentmond** annak, hogy $(p; q) = 1$ (relatív prímek). Tehát az indirekt feltevés hamis: $\\sqrt{2}$ irracionális. $\\blacksquare$`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: '2. Tétel: Végtelen sok prímszám létezik (Eukleidész)',
    body: `**Bizonyítás (indirekt):**
Tegyük fel indirekt, hogy csak **véges sok** prímszám létezik: legyenek ezek $p_1, p_2, \\dots, p_n$. Képezzük az összes prímszám szorzatánál 1-gyel nagyobb számot:
$$
N = p_1 \\cdot p_2 \\cdots p_n + 1.
$$
Mivel $N > 1$, a számelmélet alaptétele szerint $N$-nek van legalább egy prímosztója, jelöljük $p$-vel. Mivel feltettük, hogy $p_1, \\dots, p_n$ az *összes* prímszám, $p$ megegyezik valamelyik $p_i$-vel, ezért $p \\mid p_1 p_2 \\cdots p_n$.

Ugyanakkor $p \\mid N$, így $p$ osztja a különbségüket is:
$$
p \\mid (N - p_1 p_2 \\cdots p_n) = 1.
$$
Ez **ellentmondás**, mert egyetlen prímszám sem osztója az 1-nek ($p \\ge 2$). Tehát az indirekt feltevés hamis: végtelen sok prímszám létezik. $\\blacksquare$`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Gyakori félreértés Eukleidész bizonyításában!',
    body: `Sokan azt írják, hogy *$N = p_1 p_2 \\cdots p_n + 1$ maga is prímszám*. Ez **nem feltétlenül igaz**! Például $2 \\cdot 3 \\cdot 5 \\cdot 7 \\cdot 11 \\cdot 13 + 1 = 30\\,031 = 59 \\cdot 509$ összetett szám! A bizonyítás lényege nem az, hogy $N$ prím, hanem az, hogy $N$-nek **van olyan prímosztója**, amely nem szerepel a $p_1, \\dots, p_n$ listában.`,
  },

  // ── 8. A skatulyaelv (EMELT) ───────────────────────────────
  { type: 'section', title: 'A skatulyaelv', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `A **skatulyaelv** (Dirichlet-elv) egy meglepően egyszerű, mégis rendkívül erős egzisztenciális bizonyítási módszer: azt igazolja, hogy *létezik* olyan csoport, amelybe sok elem jut – anélkül, hogy megmondaná, pontosan melyik az.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <PigeonholeBoxes />,
    caption: 'A skatulyaelv alapformája: ha 5 golyót 4 skatulyába teszünk, legalább egy skatulyába legalább 2 golyó kerül.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A skatulyaelv (alap és általánosított alak)',
    body: `- **Alapalak:** Ha $n + 1$ tárgyat (golyót) helyezünk el $n$ skatulyában, akkor **legalább egy** skatulyában **legalább 2** tárgy van.
- **Általánosított alak:** Ha $k \\cdot n + 1$ tárgyat helyezünk el $n$ skatulyában ($k, n \\in \\mathbb{Z}^+$), akkor **legalább egy** skatulyában **legalább $k + 1$** tárgy van.
- **Plafonfüggvénnyel:** ha $m$ tárgyat teszünk $n$ skatulyába, akkor legalább egy skatulyában legalább $\\left\\lceil \\frac{m}{n} \\right\\rceil$ tárgy van (felfelé kerekítve).

*Bizonyítása indirekt:* ha minden skatulyában legfeljebb $k$ tárgy lenne, akkor az $n$ skatulyában összesen legfeljebb $k \\cdot n$ tárgy lehetne, ami ellentmond annak, hogy $k \\cdot n + 1$ tárgyunk van. $\\blacksquare$`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'A „legrosszabb eset” gondolkodásmód',
    body: `Amikor a feladat azt kérdezi: *„Legalább hány … kell ahhoz, hogy **biztosan** legyen $k + 1$ azonos tulajdonságú?”*, gondold végig a **legrosszabb (legpechesebb) esetet**: minden skatulyába tegyél pontosan $k$ darabot ($k \\cdot n$ tárgy), ekkor még épp nem teljesül a feltétel. A **következő** (+1) tárgy már garantáltan teljesíti! Pl. 3 színű zokniból legalább $3 \\cdot 2 + 1 = 7$ kell ahhoz, hogy biztosan legyen 3 egyszínű.`,
  },

  // ── 9. Geometriai és számelméleti skatulyaelv (EMELT) ──────
  { type: 'section', title: 'Geometriai és számelméleti skatulyaelv', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `A skatulyaelv igazi művészete nem a képlet, hanem a **skatulyák ügyes megválasztása**. Két kedvelt emelt érettségi terület:
1. **Számelmélet – maradékosztályok:** ha $d$-vel való oszthatóságot akarunk a különbségre ($d \\mid a - b$), akkor a skatulyák a $d$-vel való osztás **lehetséges maradékai** ($0, 1, \\dots, d - 1$: összesen $d$ skatulya). Így $d + 1$ tetszőleges egész közül kettő biztosan ugyanabba a maradékosztályba esik, tehát különbségük osztható $d$-vel!
2. **Geometria – terület feldarabolása:** a síkidomot (négyzetet, háromszöget, kört) felosztjuk $n$ egybevágó, kis átmérőjű részre (skatulyára). Ha $n + 1$ pontot teszünk bele, kettő ugyanabba a részbe esik, így távolságuk legfeljebb a rész átmérője.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <PigeonholeSquare />,
    caption: 'Geometriai skatulyaelv: a 2×2-es négyzet 4 darab 1×1-es negyedében 5 pont közül kettő biztosan egy negyedbe esik, így távolságuk ≤ √2.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Skatulyaelv-választási receptek',
    body: `- **Különbség osztható $d$-vel:** $d$ darab skatulya = a $d$-vel való osztási maradékok ($0, 1, \\dots, d - 1$).
- **Pontok távolsága négyzetben:** oszd a 2 oldalú négyzetet 4 darab 1 oldalú kis négyzetre (átmérő: $\\sqrt{2}$).
- **Pontok távolsága szabályos háromszögben:** oszd a 2 oldalú szabályos háromszöget a középvonalakkal 4 darab 1 oldalú szabályos háromszögre (átmérő: $1$).
- **Ismeretségi gráf ($n$ fő, $n \\ge 2$):** az ismerősök száma $0, 1, \\dots, n - 1$ lehet, de $0$ és $n - 1$ egyszerre nem fordulhat elő! Így valójában csak $n - 1$ lehetséges érték (skatulya) van $n$ emberre → mindig van két ember, akinek ugyanannyi ismerőse van.`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Legalább hány embert kell kiválasztani ahhoz, hogy **biztosan** legyen köztük legalább **4**, aki ugyanabban a hónapban született?`,
        levels: EMELT,
        options: ['$36$', '$37$', '$48$'],
        correct: 1,
        feedback: `12 hónap (skatulya) van. A legrosszabb esetben minden hónapra legfeljebb 3 ember jut: $12 \\cdot 3 = 36$. A 37. ember garantáltan 4-re emel legalább egy hónapot ($12 \\cdot 3 + 1 = 37$).`,
      },
      {
        question: `Mi a helyes **indirekt feltevés** ahhoz az állításhoz, hogy „ha $a + b > 10$, akkor $a > 5$ vagy $b > 5$”?`,
        levels: EMELT,
        options: [
          '$a + b > 10$, és $a \\le 5$ **vagy** $b \\le 5$.',
          '$a + b > 10$, és $a \\le 5$ **és** $b \\le 5$.',
          '$a + b \\le 10$, és $a \\le 5$ és $b \\le 5$.',
        ],
        correct: 1,
        feedback: `A feltétel ($a + b > 10$) marad igaz, az állítás ($a > 5 \\lor b > 5$) tagadása pedig a De Morgan-szabály szerint: $a \\le 5 \\land b \\le 5$ (és ekkor $a + b \\le 10$, ellentmondás!).`,
      },
      {
        question: `Egy 2 cm oldalú szabályos háromszögbe 5 pontot helyezünk. Legfeljebb mekkora távolság garantálható két pont között?`,
        levels: EMELT,
        options: ['$1\\text{ cm}$', '$\\sqrt{2}\\text{ cm}$', '$\\frac{\\sqrt{3}}{2}\\text{ cm}$'],
        correct: 0,
        feedback: `A középvonalak 4 darab 1 cm oldalú szabályos háromszögre osztják a nagy háromszöget. 5 pontból kettő ugyanabba a kis háromszögbe esik, amelyben bármely két pont távolsága legfeljebb az oldalhossz, vagyis $1\\text{ cm}$.`,
      },
      {
        question: `Legalább hány egész számot kell felírni ahhoz, hogy biztosan legyen köztük kettő, amelynek a különbsége osztható 7-tel?`,
        levels: EMELT,
        options: ['$7$', '$8$', '$14$'],
        correct: 1,
        feedback: `7-tel osztva 7-féle maradék ($0, 1, 2, 3, 4, 5, 6$) lehetséges, ez 7 skatulya. Tehát $7 + 1 = 8$ szám már garantálja, hogy kettőnek azonos a maradéka, így a különbségük osztható 7-tel.`,
      },
    ],
  },

  // ── 10. Teljes indukció (EMELT) ────────────────────────────
  { type: 'section', title: 'Teljes indukció', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Ha egy $A(n)$ állítást **minden** $n \\ge n_0$ egész számra (leggyakrabban $n = 1, 2, 3, \\dots$) kell bebizonyítani, a leghatékonyabb módszer a **teljes indukció**. Gondolj egy végtelen dominósorra: mikor dől el *minden* dominó? Akkor, ha:
1. feldöntjük az **első** dominót (**bázislépés**), és
2. a dominók olyan közel állnak, hogy **bármelyik** dominó eldőlése magával rántja a rákövetkezőt (**indukciós lépés**).`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <DominoChain />,
    caption: 'A teljes indukció dominó-analógiája: a bázislépés (n = 1) és az öröklődés (k ⇒ k + 1) együtt minden n ≥ 1-re igazolja az állítást.',
  },
  {
    type: 'definition',
    levels: EMELT,
    term: 'A teljes indukció elve',
    body: `Legyen $A(n)$ egy $n \\in \\mathbb{Z},\\; n \\ge n_0$ számoktól függő állítás. Ha:
1. **Bázislépés (kezdőlépés):** $A(n_0)$ igaz (leggyakrabban $n_0 = 1$);
2. **Indukciós lépés:** tetszőleges $k \\ge n_0$ egészre, ha feltesszük, hogy $A(k)$ igaz (**indukciós feltevés**), akkor ebből következik, hogy $A(k + 1)$ is igaz;

akkor $A(n)$ **minden $n \\ge n_0$ egész számra igaz**.`,
  },
  {
    type: 'text',
    levels: EMELT,
    body: `**Mintabizonyítás (összegképlet):** *Bizonyítsd be, hogy minden $n \\ge 1$ egészre:*
$$
1 + 3 + 5 + \\dots + (2n - 1) = n^2.
$$
- **1. Bázislépés ($n = 1$):** bal oldal $= 1$, jobb oldal $= 1^2 = 1$. Igaz! ✓
- **2. Indukciós feltevés:** tegyük fel, hogy egy $k \\ge 1$ egészre igaz:
$$
1 + 3 + 5 + \\dots + (2k - 1) = k^2.
$$
- **3. Indukciós lépés ($k \\Rightarrow k + 1$):** a $k + 1$-re vonatkozó bal oldalhoz adjuk hozzá a következő páratlan számot, $2(k + 1) - 1 = 2k + 1$-et, majd használjuk az indukciós feltevést:
$$
\\underbrace{1 + 3 + \\dots + (2k - 1)}_{=\\, k^2 \\text{ (ind. felt.)}} + (2k + 1) = k^2 + 2k + 1 = (k + 1)^2.
$$
Ez pontosan az $n = k + 1$-re vonatkozó jobb oldal! A teljes indukció elve szerint az állítás minden $n \\ge 1$-re igaz. $\\blacksquare$`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <BrokenDomino />,
    caption: 'A bázislépés nem puszta formalitás! Nélküle hamis állításokra (pl. 2 + 4 + … + 2n = n² + n + 5) is működik az indukciós lépés.',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Mindkét lépés elengedhetetlen!',
    body: `Az „$n = 1 + 2 + \\dots + n = \\frac{n(n+1)}{2} + 10$” nyilvánvalóan **hamis** állításra az indukciós lépés hibátlanul lefutna (hiszen mindkét oldalhoz $(k + 1)$-et adva ugyanaz a $+10$ marad meg), de a **bázislépés elbukik** ($1 \\ne 11$). Az érettségin a bázislépés kihagyása komoly pontlevonást (vagy 0 pontot) érhet!`,
  },

  // ── 11. Teljes indukció oszthatóságra és egyenlőtlenségre (EMELT) ──
  { type: 'section', title: 'Teljes indukció oszthatóságra és egyenlőtlenségre', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Összegképletek mellett az emelt érettségin két másik típus a leggyakoribb: **oszthatósági állítások** és **egyenlőtlenségek** (gyakran $n_0 > 1$ kezdőértékkel!).`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Indukciós technikák: oszthatóság és egyenlőtlenség',
    body: `1. **Oszthatóság ($d \\mid f(n)$):**
   - Írd fel $f(k + 1)$-et úgy, hogy **kényszerítetten megjelenjen benne $f(k)$** (vagy a különbségüket vizsgáld: $f(k + 1) - f(k)$, illetve hatványoknál $f(k + 1) - c \\cdot f(k)$).
   - Ha $d \\mid f(k)$ (indukciós feltevés) és $d \\mid \\big(f(k + 1) - c \\cdot f(k)\\big)$, akkor $d \\mid f(k + 1)$!
2. **Egyenlőtlenség ($L(n) > R(n)$ vagy $L(n) \\ge R(n)$):**
   - Figyelj a kezdőértékre ($n_0$ lehet $4$, $5$ stb. is)!
   - A $k + 1$-es bal oldalt az indukciós feltevéssel **alulról becsüld**, majd igazold, hogy az így kapott köztes kifejezés már $\\ge R(k + 1)$ (ehhez használd ki, hogy $k \\ge n_0$!).`,
  },
  {
    type: 'text',
    levels: EMELT,
    body: `**Példa (oszthatóság – hatványos trükk):** *Igazold, hogy minden $n \\ge 1$-re $3 \\mid 4^n - 1$!*
- **Bázis ($n = 1$):** $4^1 - 1 = 3$, osztható 3-mal. ✓
- **Indukciós feltevés:** $3 \\mid 4^k - 1$ valamely $k \\ge 1$-re.
- **Indukciós lépés:** írjuk át $4^{k+1} - 1$-et úgy, hogy megjelenjen benne $4^k - 1$:
$$
4^{k+1} - 1 = 4 \\cdot 4^k - 1 = 4 \\cdot (4^k - 1) + 4 - 1 = 4(4^k - 1) + 3.
$$
Az első tag az indukciós feltevés miatt osztható 3-mal, a második tag 3, tehát az összeg is osztható 3-mal. $\\blacksquare$`,
  },

  // ── 12. A szóbeli érettségi bizonyításai (EMELT) ───────────
  { type: 'section', title: 'A szóbeli érettségi bizonyításai', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Az emelt szintű **szóbeli érettségin** (25 pont) minden tétel tartalmaz egy elméleti részt, amelyben egy vagy két klasszikus tétel **pontos kimondását és bizonyítását** kérik. A sikeres felelethez nem szóról szóra kell bemagolni a bizonyítást, hanem a **szerkezetét és a kulcsötletét** kell látni.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Szóbeli érettségi kulcsbizonyítások módszer szerint',
    body: `- **Direkt algebrai / geometriai:** másodfokú egyenlet megoldóképlete (teljes négyzetté kiegészítés), Viète-formulák, logaritmus-azonosságok (definícióra visszavezetés), számtani és mértani sorozat összegképlete, Pitagorasz-tétel, koszinusztétel, kerületi szögek tétele (esetszétválasztással).
- **Indirekt bizonyítás:** $\\sqrt{2}$ irracionalitása, végtelen sok prímszám létezése, a háromszögben nagyobb oldallal szemben nagyobb szög van (megfordítása).
- **Teljes indukció:** számtani sorozat $n$-edik tagja ($a_n = a_1 + (n-1)d$), mértani sorozat $n$-edik tagja ($a_n = a_1 q^{n-1}$), első $n$ pozitív egész összege, binomiális tétel, Bernoulli-egyenlőtlenség: $(1 + x)^n \\ge 1 + nx$ ($x > -1$).`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Hogyan szerezz maximális pontot szóbelin egy bizonyításra?',
    body: `1. **Először mondd ki pontosan a tételt** (feltételekkel együtt! Pl. a logaritmusnál $a > 0, a \\ne 1, x > 0$).
2. **Nevezd meg a módszert** („Indirekt bizonyítást alkalmazok…” / „Teljes indukcióval bizonyítom $n$-re…”).
3. **Készíts vázlatos ábrát** geometriai tételeknél, és jelöld be az összes betűt, amire hivatkozol.
4. **Zárd le a bizonyítást** egy egyértelmű mondattal, miért jutottál el az állításhoz.`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `A $2^n > n^2$ egyenlőtlenséget szeretnénk teljes indukcióval igazolni. Melyik a **legkisebb** $n_0$ pozitív egész, amelytől kezdve minden $n \\ge n_0$-ra igaz az állítás?`,
        levels: EMELT,
        options: ['$n_0 = 3$', '$n_0 = 4$', '$n_0 = 5$'],
        correct: 2,
        feedback: `Ellenőrzés: $n = 1$: $2 > 1$ (igaz), $n = 2$: $4 > 4$ (hamis), $n = 3$: $8 > 9$ (hamis), $n = 4$: $16 > 16$ (hamis), $n = 5$: $32 > 25$ (igaz), és innentől minden $n \\ge 5$-re igaz. Tehát $n_0 = 5$.`,
      },
      {
        question: `Az $1 + 2 + \\dots + n = \\frac{n(n+1)}{2}$ bizonyításánál mi az **indukciós feltevés**?`,
        levels: EMELT,
        options: [
          'Az állítás igaz minden $n \\ge 1$ egészre.',
          'Az állítás igaz valamely $k \\ge 1$ egészre: $1 + 2 + \\dots + k = \\frac{k(k+1)}{2}$.',
          'Az állítás igaz $n = 1$-re: $1 = \\frac{1 \\cdot 2}{2}$.',
        ],
        correct: 1,
        feedback: `Ha „minden $n$-re” tennénk fel, az körkörös érvelés lenne! Az indukciós feltevés egy rögzített $k \\ge 1$-re szól; az $n = 1$ pedig a bázislépés.`,
      },
      {
        question: `Teljes indukcióval igazoljuk, hogy $5 \\mid 6^n - 1$. Hogyan érdemes átírni $6^{k+1} - 1$-et az indukciós lépésben?`,
        levels: EMELT,
        options: [
          '$6(6^k - 1) + 5$',
          '$6(6^k - 1) + 1$',
          '$6^k + 6 - 1$',
        ],
        correct: 0,
        feedback: `$6^{k+1} - 1 = 6 \\cdot 6^k - 1 = 6(6^k - 1) + 6 - 1 = 6(6^k - 1) + 5$. Mindkét tag osztható 5-tel! A $6(6^k - 1) + 1 = 6^{k+1} - 5$, ami nem egyenlő $6^{k+1} - 1$-gyel.`,
      },
      {
        question: `Melyik állítás **igaz** a teljes indukcióra?`,
        levels: EMELT,
        options: [
          'Ha a bázislépés igaz $n = 1$-re és $n = 2$-re is, az indukciós lépés elhagyható.',
          'Ha az indukciós lépés hibátlan, a bázislépés már nem szükséges.',
          'Mind a bázislépés ($n = n_0$), mind az indukciós lépés ($k \\Rightarrow k + 1$) kötelező.',
        ],
        correct: 2,
        feedback: `Véges sok eset kipróbálása sosem helyettesíti az indukciós lépést, a bázislépés elhagyása pedig hamis állításoknál is engedné lefutni az indukciós lépést.`,
      },
    ],
  },

  // ── Összefoglaló ───────────────────────────────────────────
  {
    type: 'summary',
    items: [
      `**Építmény:** alapfogalmak + axiómák (nem bizonyítjuk) → definíciók (megállapodások) → tételek (bizonyított állítások). A **sejtés** még nincs bizonyítva.`,
      `**Tétel szerkezete:** $A \\Rightarrow B$ (feltétel $\\Rightarrow$ állítás). A megfordítás ($B \\Rightarrow A$) nem automatikusan igaz; az ekvivalenciához ($A \\Leftrightarrow B$) mindkét irányt bizonyítani kell.`,
      `**Példa és ellenpélda:** általános állítást („minden…”) **egyetlen ellenpélda** cáfol, de véges sok példa nem bizonyít; létezési állítást („van olyan…”) **egyetlen példa** bizonyít.`,
      `**Direkt bizonyítás:** a feltételből általános betűs alakkal (páros: $2k$, páratlan: $2k + 1$, teljes négyzet: $t^2 \\ge 0$) jutunk az állításig. Két független számhoz két különböző betűt használj!`,
      `**Csapdák:** ne ossz nullával (vizsgáld a $0$ esetet!), ne felejtsd el, hogy $\\sqrt{x^2} = |x|$, és ne használj körkörös érvelést.`,
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      `**Indirekt bizonyítás:** feltesszük $A$-t és $\\neg B$-t, majd ellentmondásra jutunk. Klasszikusok: $\\sqrt{2}$ irracionalitása, végtelen sok prímszám.`,
      `**Skatulyaelv:** $k \\cdot n + 1$ tárgy $n$ skatulyában $\\Rightarrow$ legalább egy skatulyában legalább $k + 1$ tárgy. Kulcs a skatulyák választása (maradékosztályok, síkidom-felosztás).`,
      `**Teljes indukció:** 1. bázislépés ($n = n_0$), 2. indukciós feltevés ($n = k$), 3. indukciós lépés ($k \\Rightarrow k + 1$). Mindkét lépés kötelező!`,
      `**Szóbeli bizonyítások:** pontos tételkimondás (feltételekkel!), módszer megnevezése, tiszta jelölés és lezárás.`,
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Kidolgozott bizonyítási példák középszinttől emelt szintig, 5 klasszikus bizonyítási hiba és a javítási útmutató szerint pontozott érettségi feladatok.`,
  },
];
