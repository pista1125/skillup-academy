import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  BasicConnectivesTable,
  DeMorganParallelDiagram,
  ImplicationEquivalenceTable,
  ImplicationPromiseCard,
  ImplicationSquare,
  NecessarySufficientVenn,
  QuantifierFlipDiagram,
  XorCompareTable,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 1.3 Matematikai logika – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const logikaTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `A matematikai logika a középszintű érettségi **I. részének visszatérő 2–4 pontos feladata**, és számos más témakör (számelmélet, geometria, függvények) igaz–hamis állításainak hátterét is adja. A leggyakoribb kérdések: egy **„minden”** vagy **„van olyan”** kezdetű állítás pontos tagadása, három-négy matematikai állítás **igazságértékének eldöntése** (sokszor ellenpéldával cáfolva), illetve egy egyszerű **„és”, „vagy”, „ha…, akkor”** kapcsolat igazságértékének meghatározása. A 2024-től érvényes vizsgaleírás szerint az állítás megfordítása és a szükséges–elégséges feltétel **már nem középszintű** anyag.`,
    typicalTasks: [
      'Tagadd az alábbi állítást: „Minden 3-mal osztható szám páratlan.”',
      'Döntsd el az alábbi négy állításról, hogy igaz vagy hamis! (pl. számelméleti, geometriai állítások)',
      'Ha $A$ hamis és $B$ igaz, milyen igazságértékű az $A \\Rightarrow B$ és az $A \\land B$ állítás?',
      'Adj ellenpéldát a következő hamis állítás cáfolatára: „Ha egy négyszög átlói egyenlők, akkor téglalap.”',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a középszintű műveletek és kvantorok mellett kiemelt szerepet kap az **állítás megfordítása és kontrapozíciója**, a **szükséges és elégséges feltétel** eldöntése (2024 óta kizárólag emelt szintű követelmény), a **kizáró „vagy” (XOR)**, valamint a **logikai azonosságok** (De Morgan-törvények, implikáció átírása és tagadása). Az II. részben gyakoriak a **logikai következtetési feladatok** (igazmondók és hazudósok, együttes feltételek elemzése), és sok bizonyításnál az indirekt vagy kontrapozíciós érvelés a kulcs.`,
    typicalTasks: [
      'Írd fel a „Ha $n^2$ páros, akkor $n$ páros” állítás megfordítását és kontrapozícióját, és vizsgáld meg az igazságértéküket!',
      'Szükséges vagy elégséges feltétele-e az $x > 3$ az $x^2 > 9$ egyenlőtlenségnek?',
      'Igazold igazságtáblázattal, hogy $\\neg(A \\Rightarrow B) \\equiv A \\land \\neg B$!',
      'Három testvér közül pontosan egy mond igazat. Ki törte el a vázát az állításaik alapján?',
    ],
  },
  {
    type: 'text',
    body: `A matematika nyelve precíz: nem elég „nagyjából” érteni, mit jelent a „vagy”, a „ha…, akkor” vagy a „minden” tagadása — pontos szabályok döntik el, mikor **igaz** és mikor **hamis** egy kijelentés. Ebben a leckében sorra vesszük az **állításokat**, a **logikai műveleteket**, az **igazságtáblázatokat** és a **kvantorokat**, hogy magabiztosan dönthess bármilyen érettségi igaz–hamis vagy tagadási kérdésben.`,
  },

  // ── 1. Állítás és logikai érték ────────────────────────────
  { type: 'section', title: 'Állítás és logikai érték' },
  {
    type: 'definition',
    term: 'Matematikai állítás (kijelentés)',
    body: `**Állításnak** nevezünk minden olyan kijelentő mondatot, amelyről egyértelműen eldönthető, hogy **igaz (I)** vagy **hamis (H)**. Ezt nevezzük az állítás **igazságértékének** (logikai értékének). Harmadik lehetőség nincs (kizárt harmadik elve).`,
  },
  {
    type: 'text',
    body: `**Mi állítás, és mi nem?**
- **Állítás:** „A 17 prímszám.” (I) · „$2 + 2 = 5$.” (H) · „Minden négyzet téglalap.” (I) · „Van olyan páros szám, amely 5-tel osztható.” (I).
- **Nem állítás:** „Hány óra van?” (kérdés) · „Oldd meg az egyenletet!” (felszólítás) · „$x + 3 = 7$” (változót tartalmazó **nyitott mondat** — amíg nem tudjuk, mi $x$, nem dönthető el, igaz-e).

Ha egy nyitott mondatba konkrét értéket helyettesítünk ($x = 4$), vagy **kvantorral** látjuk el („Van olyan valós $x$, amelyre $x + 3 = 7$”), máris valódi állítást kapunk.`,
  },
  {
    type: 'rule',
    title: 'Az állítás tagadása (negáció)',
    body: `Egy $A$ állítás **tagadása** (jele $\\neg A$, olvasd: „nem $A$”) az az állítás, amely pontosan akkor **igaz**, ha $A$ **hamis**, és akkor **hamis**, ha $A$ **igaz**.
- Ha $A$ igaz (I), akkor $\\neg A$ hamis (H).
- Ha $A$ hamis (H), akkor $\\neg A$ igaz (I).
- **Kettős tagadás:** $\\neg(\\neg A) \\equiv A$ — kétszer tagadva visszakapjuk az eredeti igazságértéket.`,
  },
  {
    type: 'tip',
    title: 'Összehasonlító jelek pontos tagadása',
    body: `A számegyenesen a tagadás **pontosan a maradék részt** jelenti — az egyenlőségjelre nagyon figyelj!
- $x = 5$ tagadása: $x \\ne 5$.
- $x < 5$ tagadása: $x \\ge 5$ (nem csak $x > 5$, mert az $5$ is a maradékba tartozik!).
- $x \\le 5$ tagadása: $x > 5$.
- „Legalább 3” ($n \\ge 3$) tagadása: „Legfeljebb 2” ($n < 3$, egészeknél $n \\le 2$).`,
  },

  // ── 2. Összetett állítások: „és” és „vagy” ────────────────
  { type: 'section', title: 'Összetett állítások: „és” és „vagy”' },
  {
    type: 'text',
    body: `Egyszerű állításokból logikai kötőszavakkal **összetett állításokat** építhetünk. Az összetett állítás igazságértéke kizárólag a benne szereplő alapállítások igazságértékétől függ — ezt mutatja az **igazságtáblázat**.`,
  },
  {
    type: 'rule',
    title: 'Konjunkció („és”, jele ∧)',
    body: `Az $A \\land B$ („$A$ és $B$”) állítás **csak akkor igaz**, ha **mindkét** tagja ($A$ is és $B$ is) igaz. Ha legalább az egyik hamis, a konjunkció hamis.
- Példa: „$12$ páros **és** osztható $3$-mal.” → I $\\land$ I = **I**.
- Példa: „$10$ páros **és** osztható $3$-mal.” → I $\\land$ H = **H**.
- Halmazos párhuzam: **metszet** ($A \\cap B$).`,
  },
  {
    type: 'rule',
    title: 'Diszjunkció (megengedő „vagy”, jele ∨)',
    body: `Az $A \\lor B$ („$A$ vagy $B$”) állítás **akkor igaz**, ha **legalább az egyik** tagja igaz — tehát akkor is igaz, ha **mindkettő** igaz! Csak akkor hamis, ha mindkét tagja hamis.
- Példa: „$6$ páros **vagy** osztható $3$-mal.” → I $\\lor$ I = **I**.
- Példa: „$5$ páros **vagy** osztható $3$-mal.” → H $\\lor$ H = **H**.
- Halmazos párhuzam: **unió** ($A \\cup B$).`,
  },
  {
    type: 'figure',
    caption: 'A tagadás (¬A), a konjunkció (A ∧ B) és a megengedő diszjunkció (A ∨ B) igazságtáblázata. Kiemelve a két „egyetlen” kivételes sor: az ÉS csak I–I-nél igaz, a VAGY csak H–H-nál hamis.',
    figure: <BasicConnectivesTable />,
  },
  {
    type: 'tip',
    title: 'A „vagy” a matematikában mindig megengedő!',
    body: `A hétköznapi nyelvben a „Teát vagy kávét kérsz?” kérdés gyakran kizáró értelmű („vagy az egyiket, vagy a másikat, de nem mindkettőt”). A **matematikában** azonban a sima **„vagy” ($\\lor$)** mindig **megengedő** (legalább az egyik igaz, lehet mindkettő is). Például az $x \\ge 3$ jelentése „$x > 3$ vagy $x = 3$”, és az $(x-1)(x-2)=0$ megoldása $x = 1$ vagy $x = 2$.`,
  },

  // ── 3. Implikáció: „ha…, akkor…” ──────────────────────────
  { type: 'section', title: 'Implikáció: „ha…, akkor…”' },
  {
    type: 'definition',
    term: 'Implikáció (következtetés)',
    body: `Az $A \\Rightarrow B$ („ha $A$, akkor $B$”) állításban $A$ az **előtag** (feltétel), $B$ az **utótag** (következmény). Az implikáció **egyetlen esetben hamis**: ha az előtagja **igaz**, az utótagja pedig **hamis** ($I \\Rightarrow H$ ad $H$-t). Minden más esetben **igaz**.`,
  },
  {
    type: 'text',
    body: `Sokan meglepődnek azon, hogy ha az előtag **hamis**, akkor az $A \\Rightarrow B$ implikáció automatikusan **igaz** (függetlenül attól, hogy $B$ igaz vagy hamis). Pedig a hétköznapi **ígéret (szerződés)** modellje teljesen természetessé teszi:

Képzeld el, hogy megígéred: *„Ha esik az eső ($A$), akkor viszek esernyőt ($B$).”* Mikor szeged meg az ígéretedet? **Csak akkor**, ha valóban esik az eső ($A = I$), te mégsem viszel esernyőt ($B = H$). Ha süt a nap ($A = H$), akkor akár viszel esernyőt, akár nem, senki nem mondhatja, hogy megszegted az ígéretedet — tehát az ígéret **igaz marad**!`,
  },
  {
    type: 'figure',
    caption: 'Az implikáció mint ígéret: a 4 lehetséges kimenetel közül kizárólag az „előtag igaz, utótag hamis” eset sérti meg az állítást.',
    figure: <ImplicationPromiseCard />,
  },
  {
    type: 'tip',
    title: 'Hamis előtagból bármi „következik”',
    body: `Például a *„Ha $2 + 2 = 5$, akkor a Hold sajtból van”* implikáció logikailag **igaz** ($H \\Rightarrow H$ = I), és a *„Ha $10$ prímszám, akkor $10$ páros”* is **igaz** ($H \\Rightarrow I$ = I). A matematikai tételeknél (pl. „Ha egy szám osztható 6-tal, akkor osztható 3-mal”) ez biztosítja, hogy a 7-es szám (amely nem osztható 6-tal) **nem cáfolja** a tételt!`,
  },

  // ── 4. Ekvivalencia: „akkor és csak akkor” ────────────────
  { type: 'section', title: 'Ekvivalencia: „akkor és csak akkor”' },
  {
    type: 'rule',
    title: 'Ekvivalencia (jele ⇔)',
    body: `Az $A \\Leftrightarrow B$ („$A$ akkor és csak akkor, ha $B$”) állítás **akkor és csak akkor igaz**, ha $A$ és $B$ **azonos igazságértékű** (mindkettő igaz, vagy mindkettő hamis). Ha az egyik igaz, a másik hamis, akkor az ekvivalencia hamis.

Az ekvivalencia tulajdonképpen **kétirányú implikáció**:
$$
(A \\Leftrightarrow B) \\;\\equiv\\; (A \\Rightarrow B) \\land (B \\Rightarrow A).
$$`,
  },
  {
    type: 'figure',
    caption: 'Az implikáció (A ⇒ B) és az ekvivalencia (A ⇔ B) igazságtáblázata egymás mellett.',
    figure: <ImplicationEquivalenceTable />,
  },
  {
    type: 'text',
    body: `**Példák ekvivalenciára:**
- „Egy egész szám **akkor és csak akkor** osztható 6-tal, ha osztható 2-vel és 3-mal is.” — Ez minden egész számra **igaz**, mert a két feltétel mindig egyszerre igaz vagy egyszerre hamis.
- „Egy négyszög **akkor és csak akkor** négyzet, ha téglalap.” — **Hamis**, mert pl. egy $2 \\times 5$-ös téglalaphoz az egyik oldal hamis (nem négyzet), a másik igaz (téglalap): $H \\Leftrightarrow I$ értéke $H$.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Ha $A$ hamis (H) és $B$ igaz (I), mi az $(A \\Rightarrow B) \\land (B \\Rightarrow A)$ állítás igazságértéke?`,
        options: ['Igaz, mert $A \\Rightarrow B$ igaz', 'Hamis, mert $B \\Rightarrow A$ hamis', 'Nem dönthető el'],
        correct: 1,
        feedback: `$A \\Rightarrow B$ értéke $H \\Rightarrow I = I$, de $B \\Rightarrow A$ értéke $I \\Rightarrow H = H$. A konjunkciójuk $I \\land H = H$. (Ez egyébként pontosan az $A \\Leftrightarrow B$ ekvivalencia, ami különböző értékeknél hamis.)`,
      },
      {
        question: `Melyik mondat **nem** matematikai állítás?`,
        options: ['„Minden prímszám páratlan.”', '„$2x - 1 > 5$”', '„$7 \\cdot 8 = 54$”'],
        correct: 1,
        feedback: `A „$2x - 1 > 5$” nyitott mondat: igazságértéke az $x$ értékétől függ, így önmagában nem állítás. A másik kettő hamis, de egyértelműen eldönthető állítás.`,
      },
      {
        question: `Mi a tagadása az „$x \\ge 4$” kijelentésnek (valós $x$-re)?`,
        options: ['$x \\le 4$', '$x < 4$', '$x > 4$'],
        correct: 1,
        feedback: `Ha $x$ nem nagyobb vagy egyenlő 4-nél, akkor szigorúan kisebb 4-nél: $x < 4$. Az $x \\le 4$ hibás, mert $x = 4$-re mindkettő igaz lenne.`,
      },
    ],
  },

  // ── 5. Igazságtáblázatok készítése és használata ──────────
  { type: 'section', title: 'Igazságtáblázatok készítése és használata' },
  {
    type: 'rule',
    title: 'Műveleti sorrend (precedencia)',
    body: `Ha nincs zárójel, a logikai műveleteket a következő sorrendben végezzük el (a legerősebbtől a leggyengébbig):
1. **Zárójel** $( \\dots )$
2. **Tagadás** ($\\neg$)
3. **Konjunkció** ($\\land$) és **diszjunkció** ($\\lor$) — vegyesen mindig tegyünk zárójelet!
4. **Implikáció** ($\\Rightarrow$)
5. **Ekvivalencia** ($\\Leftrightarrow$)

Például $\\neg A \\lor B$ jelentése $(\\neg A) \\lor B$, nem pedig $\\neg(A \\lor B)$.`,
  },
  {
    type: 'text',
    body: `**Hogyan készíts igazságtáblázatot?**
1. Számold meg a különböző alapállításokat! $n$ darab alapállítás esetén pontosan **$2^n$ sor** lesz:
   - 2 változónál ($A, B$): $2^2 = 4$ sor (II, IH, HI, HH);
   - 3 változónál ($A, B, C$): $2^3 = 8$ sor.
2. Vegyél fel külön oszlopot minden **rész-kifejezésnek** (először a tagadásoknak, majd a belső zárójeleknek, végül a teljes formulának).
3. Soronként olvasd le a már kiszámolt oszlopokból a következő oszlop értékét!

Így két fontos kérdésre is azonnal választ kapsz:
- Ha az utolsó oszlopban **minden sorban I** áll, az összetett állítás **mindig igaz** (tautológia).
- Ha két kifejezés oszlopa **sorról sorra megegyezik**, a két kifejezés **logikailag ekvivalens** (felcserélhető).`,
  },
  {
    type: 'tip',
    title: 'Konkrét igazságértéknél nem kell az egész táblázat!',
    body: `Ha a feladat megadja $A$, $B$, $C$ értékét (pl. $A = I$, $B = H$, $C = I$), elég **egyetlen sort** kiszámolni behelyettesítéssel, belülről kifelé haladva. Ugyanígy, ha azt kérdezik, milyen $A, B$ mellett hamis egy implikáció, rögtön abból indulj ki, hogy az előtag I, az utótag H legyen!`,
  },

  // ── 6. Kvantorok és tagadásuk ─────────────────────────────
  { type: 'section', title: 'Kvantorok és tagadásuk' },
  {
    type: 'text',
    body: `A matematikában a legtöbb állítás nem egyetlen konkrét számról szól, hanem egy egész halmaz (alaphalmaz) elemeiről. Ehhez két **kvantort** (mennyiségi szót) használunk:
- **Univerzális (általános) kvantor:** „**minden**”, „**bármely**”, „**valamennyi**” (jele $\\forall$). Azt állítja, hogy a tulajdonság kivétel nélkül **az alaphalmaz összes elemére** igaz.
- **Egzisztenciális (létezési) kvantor:** „**van olyan**”, „**létezik**”, „**legalább egy**” (jele $\\exists$). Azt állítja, hogy az alaphalmazban **legalább egy** olyan elem található, amelyre a tulajdonság igaz.`,
  },
  {
    type: 'rule',
    title: 'Kvantoros állítások igazságértéke: bizonyítás és cáfolat',
    body: `- **„Minden $x$-re igaz $P(x)$”** akkor **igaz**, ha kivétel nélkül minden elemre teljesül (általános **bizonyítás** kell). Akkor **hamis**, ha találunk akár **egyetlen ellenpéldát**, amelyre nem teljesül.
- **„Van olyan $x$, amelyre igaz $P(x)$”** akkor **igaz**, ha találunk akár **egyetlen jó példát**, amelyre teljesül. Akkor **hamis**, ha **egyik elemre sem** teljesül (általános bizonyítás kell).`,
  },
  {
    type: 'rule',
    title: 'Kvantoros állítások tagadása',
    body: `Kvantoros állítás tagadásakor **két dolgot kell egyszerre megtenni**:
1. A kvantor **átfordul** („minden” $\\leftrightarrow$ „van olyan”).
2. A tulajdonságot is **tagadjuk** ($P(x) \\leftrightarrow \\neg P(x)$).

$$
\\neg\\big(\\forall x : P(x)\\big) \\;\\equiv\\; \\exists x : \\neg P(x)
\\qquad\\text{és}\\qquad
\\neg\\big(\\exists x : P(x)\\big) \\;\\equiv\\; \\forall x : \\neg P(x).
$$`,
  },
  {
    type: 'figure',
    caption: 'A kvantor-tagadás átfordító sémája: „minden” tagadása „van olyan, amelyre nem” (soha nem „egyik sem”!), „van olyan” tagadása pedig „mindenre nem” (vagyis „egyik sem”).',
    figure: <QuantifierFlipDiagram />,
  },
  {
    type: 'tip',
    title: 'A középszint #1 buktatója: „minden” ≠ „egyik sem”!',
    body: `A *„Minden diák szereti a matekot”* állítás tagadása **NEM** az, hogy *„Egyik diák sem szereti a matekot”*! Ha egy 30 fős osztályban 29-en szeretik és 1 nem, akkor az eredeti állítás hamis, de az „egyik sem” is hamis — márpedig egy állítás és tagadása nem lehet egyszerre hamis. A helyes tagadás: **„Van olyan diák, aki nem szereti a matekot.”** (Más megfogalmazással: „Nem minden diák szereti a matekot.”)`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Mi a helyes tagadása az alábbi állításnak? *„Minden páros szám osztható 4-gyel.”*`,
        options: [
          '„Egyik páros szám sem osztható 4-gyel.”',
          '„Van olyan páros szám, amely nem osztható 4-gyel.”',
          '„Minden páratlan szám osztható 4-gyel.”',
        ],
        correct: 1,
        feedback: `A „minden” átfordul „van olyan”-ra, a tulajdonság („osztható 4-gyel”) tagadása pedig „nem osztható 4-gyel”. Az alaphalmaz („páros szám”) nem változik!`,
      },
      {
        question: `Mi a tagadása annak, hogy *„Van olyan háromszög, amelynek két derékszöge van”*?`,
        options: [
          '„Van olyan háromszög, amelynek nincs két derékszöge.”',
          '„Minden háromszögnek legfeljebb egy derékszöge van (egyik háromszögnek sincs két derékszöge).”',
          '„Egyik háromszögnek sincs derékszöge.”',
        ],
        correct: 1,
        feedback: `A „van olyan” tagadása „minden … nem” (azaz „egyik sem”). A „két derékszöge van” tagadása az, hogy „nincs két derékszöge” (vagyis 0 vagy 1 derékszöge van — nem az, hogy egyáltalán nincs derékszöge!).`,
      },
      {
        question: `Igaz vagy hamis: *„Minden valós $x$-re $x^2 > 0$”*?`,
        options: ['Igaz, mert a négyzet mindig pozitív.', 'Hamis, mert $x = 0$-ra $0^2 = 0$.', 'Hamis, mert negatív szám négyzete negatív.'],
        correct: 1,
        feedback: `Ellenpélda: $x = 0$ valós szám, mégis $0^2 = 0$, ami nem nagyobb 0-nál ($x^2 \\ge 0$ lenne igaz). Egyetlen ellenpélda cáfolja a „minden” állítást!`,
      },
    ],
  },

  // ── 7. Állítás megfordítása és kontrapozíciója (EMELT) ────
  { type: 'section', title: 'Állítás megfordítása és kontrapozíciója', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Az emelt szintű érettségin gyakran kell egy „ha $A$, akkor $B$” alakú tételhez felírni a **megfordítását**, az **ellentettjét** vagy a **kontrapozícióját**, és eldönteni, melyik igaz. A 2024-től érvényes vizsgaleírás szerint ez a témakör **kizárólag emelt szinten** szerepel.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Az implikáció négy rokona',
    body: `Adott egy $A \\Rightarrow B$ implikáció:
- **Eredeti állítás:** $A \\Rightarrow B$ („ha $A$, akkor $B$”)
- **Megfordítás (konverz):** $B \\Rightarrow A$ („ha $B$, akkor $A$”) — felcseréljük az előtagot és az utótagot.
- **Ellentett (inverz):** $\\neg A \\Rightarrow \\neg B$ („ha nem $A$, akkor nem $B$”) — mindkettőt tagadjuk.
- **Kontrapozíció (megfordított ellentett):** $\\neg B \\Rightarrow \\neg A$ („ha nem $B$, akkor nem $A$”) — felcseréljük **és** tagadjuk.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    caption: 'Az implikáció 4-es négyzete: az átlók mentén álló párok mindig logikailag ekvivalensek (A ⇒ B ≡ ¬B ⇒ ¬A és B ⇒ A ≡ ¬A ⇒ ¬B), míg az eredeti és a megfordítása általában független egymástól.',
    figure: <ImplicationSquare />,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Kontrapozíciós tétel és az indirekt bizonyítás',
    body: `Bármely $A$ és $B$ állításra igazak az alábbi logikai azonosságok:
$$
(A \\Rightarrow B) \\;\\equiv\\; (\\neg B \\Rightarrow \\neg A)
\\qquad\\text{és}\\qquad
(B \\Rightarrow A) \\;\\equiv\\; (\\neg A \\Rightarrow \\neg B).
$$
Ezért ha az $A \\Rightarrow B$ tételt nehéz közvetlenül bizonyítani, **pontosan ugyanolyan jó**, ha a kontrapozícióját ($\\neg B \\Rightarrow \\neg A$) bizonyítjuk! Például: *„Ha $n^2$ páros, akkor $n$ páros”* helyett sokkal egyszerűbb belátni, hogy *„Ha $n$ páratlan, akkor $n^2$ is páratlan”* ($n = 2k+1 \\Rightarrow n^2 = 4k^2 + 4k + 1$).`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Egy igaz tétel megfordítása lehet hamis!',
    body: `Az, hogy $A \\Rightarrow B$ igaz, **semmit** nem mond a $B \\Rightarrow A$ megfordítás igazságértékéről:
- *„Ha egy szám osztható 6-tal, akkor páros.”* → **Igaz.**
- Megfordítása: *„Ha egy szám páros, akkor osztható 6-tal.”* → **Hamis** (ellenpélda: $4$).
- Kontrapozíciója: *„Ha egy szám nem páros, akkor nem osztható 6-tal.”* → **Igaz** (mindig az eredetivel azonos!).`,
  },

  // ── 8. Szükséges és elégséges feltétel (EMELT) ────────────
  { type: 'section', title: 'Szükséges és elégséges feltétel', levels: EMELT },
  {
    type: 'definition',
    levels: EMELT,
    term: 'Szükséges és elégséges feltétel',
    body: `Tegyük fel, hogy az **$A \\Rightarrow B$** implikáció **igaz** (vagyis minden esetben, amikor $A$ teljesül, $B$ is teljesül). Ekkor:
- **$A$ elégséges feltétele $B$-nek** (elég, hogy $A$ teljesüljön, ebből már biztosan következik $B$);
- **$B$ szükséges feltétele $A$-nak** ($A$ nem teljesülhet $B$ nélkül — ha $B$ nem igaz, $A$ sem lehet igaz).

Ha **mindkét irány** igaz ($A \\Leftrightarrow B$), akkor $A$ **szükséges és elégséges feltétele** $B$-nek.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    caption: 'Venn-diagramos ellenőrzés: ha A ⊆ B (minden négyzet téglalap), akkor a belső halmaz (A) az elégséges feltétel a külsőhöz (B), a külső halmaz (B) pedig a szükséges feltétel a belsőhöz (A).',
    figure: <NecessarySufficientVenn />,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Biztos vizsgamódszer: mindig a két nyilat ellenőrizd!',
    body: `Ha a feladat azt kérdezi: *„Milyen feltétele $P$ a $Q$-nak?”*, írd fel **mindkét implikációt**, és döntsd el külön-külön, igaz-e:
1. **$P \\Rightarrow Q$** igaz? Ha igen → $P$ **elégséges** $Q$-hoz.
2. **$Q \\Rightarrow P$** igaz? Ha igen → $P$ **szükséges** $Q$-hoz.

Ezzel a 4 lehetséges válasz bármelyike tévedés nélkül kijön:
- csak (1) igaz → **elégséges, de nem szükséges**;
- csak (2) igaz → **szükséges, de nem elégséges**;
- mindkettő igaz → **szükséges és elégséges**;
- egyik sem igaz → **sem nem szükséges, sem nem elégséges**.`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Milyen feltétele annak, hogy egy $n$ egész szám osztható legyen 6-tal az, hogy $n$ páros?`,
        levels: EMELT,
        options: [
          'Elégséges, de nem szükséges',
          'Szükséges, de nem elégséges',
          'Szükséges és elégséges',
        ],
        correct: 1,
        feedback: `Legyen $P$: „$n$ páros”, $Q$: „$6 \\mid n$”. $P \\Rightarrow Q$ hamis (pl. $n = 4$ páros, de nem osztható 6-tal) → nem elégséges. $Q \\Rightarrow P$ igaz (minden 6-tal osztható szám páros) → **szükséges, de nem elégséges**.`,
      },
      {
        question: `Mi a kontrapozíciója az alábbi állításnak? *„Ha egy háromszög szabályos, akkor van 60°-os szöge.”*`,
        levels: EMELT,
        options: [
          '„Ha egy háromszögnek van 60°-os szöge, akkor szabályos.”',
          '„Ha egy háromszögnek nincs 60°-os szöge, akkor nem szabályos.”',
          '„Ha egy háromszög nem szabályos, akkor nincs 60°-os szöge.”',
        ],
        correct: 1,
        feedback: `A kontrapozíció $\\neg B \\Rightarrow \\neg A$: felcseréljük és tagadjuk a két részt. Az első opció a megfordítás, a harmadik az ellentett.`,
      },
      {
        question: `Milyen feltétele az $x = 3$ az $x^2 = 9$ egyenlet teljesülésének?`,
        levels: EMELT,
        options: [
          'Elégséges, de nem szükséges',
          'Szükséges, de nem elégséges',
          'Szükséges és elégséges',
        ],
        correct: 0,
        feedback: `$x = 3 \\Rightarrow x^2 = 9$ igaz (elégséges), de $x^2 = 9 \\Rightarrow x = 3$ hamis, mert $x = -3$ is megoldás (nem szükséges).`,
      },
    ],
  },

  // ── 9. Kizáró „vagy” (XOR) (EMELT) ────────────────────────
  { type: 'section', title: 'Kizáró „vagy” (XOR)', levels: EMELT },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Kizáró „vagy” (jele ⊕ vagy ⊻)',
    body: `Az $A \\oplus B$ („**vagy** $A$, **vagy** $B$”, „pontosan az egyik igaz”) állítás **akkor és csak akkor igaz**, ha $A$ és $B$ közül **pontosan az egyik igaz** és a másik hamis (vagyis az igazságértékük különböző).

Hasznos ekvivalens alakjai:
$$
A \\oplus B \\;\\equiv\\; (A \\lor B) \\land \\neg(A \\land B) \\;\\equiv\\; (A \\land \\neg B) \\lor (\\neg A \\land B) \\;\\equiv\\; \\neg(A \\Leftrightarrow B).
$$
Halmazos párhuzam: **szimmetrikus differencia** ($A \\triangle B = (A \\setminus B) \\cup (B \\setminus A)$).`,
  },
  {
    type: 'figure',
    levels: EMELT,
    caption: 'A megengedő „vagy” (∨), a kizáró „vagy” (⊕) és az ekvivalencia (⇔) összehasonlítása. A kizáró „vagy” pontosan az ekvivalencia tagadása.',
    figure: <XorCompareTable />,
  },

  // ── 10. Logikai azonosságok és átalakítások (EMELT) ───────
  { type: 'section', title: 'Logikai azonosságok és átalakítások', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Ahogy az algebrában a nevezetes azonosságokkal alakítunk át kifejezéseket, a logikában **logikai azonosságokkal** egyszerűsíthetünk vagy tagadhatunk összetett állításokat. Két formula **logikailag ekvivalens** ($F \\equiv G$), ha az igazságtáblázatuk minden sorában azonos értéket vesznek fel.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'De Morgan-törvények',
    body: `Egy konjunkció vagy diszjunkció tagadásakor a tagadás „bemegy” az egyes tagokra, miközben a művelet **átfordul** ($\\land \\leftrightarrow \\lor$):
$$
\\neg(A \\land B) \\;\\equiv\\; \\neg A \\lor \\neg B
\\qquad\\text{és}\\qquad
\\neg(A \\lor B) \\;\\equiv\\; \\neg A \\land \\neg B.
$$
Példa: a *„Péter magas **és** szemüveges”* állítás tagadása: *„Péter nem magas **vagy** nem szemüveges.”* (Elég, ha a kettő közül legalább az egyik nem igaz!)`,
  },
  {
    type: 'figure',
    levels: EMELT,
    caption: 'De Morgan-törvények logikai és halmazműveleti párhuzama: a metszet komplementere a komplementerek uniója, az unió komplementere a komplementerek metszete.',
    figure: <DeMorganParallelDiagram />,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Az implikáció átírása és tagadása',
    body: `Az implikáció kifejezhető tagadással és diszjunkcióval — ebből De Morgan-törvénnyel azonnal adódik az implikáció tagadása is:
$$
A \\Rightarrow B \\;\\equiv\\; \\neg A \\lor B
\\qquad\\text{és}\\qquad
\\neg(A \\Rightarrow B) \\;\\equiv\\; A \\land \\neg B.
$$
Ez teljesen egybevág azzal, amit már láttunk: az $A \\Rightarrow B$ **egyetlen** hamis esete az, amikor $A$ igaz **és** $B$ hamis! Így egy „ha $A$, akkor $B$” állítás tagadása **nem** újabb „ha…, akkor…” mondat, hanem egy **„$A$ igaz, és $B$ hamis”** állítás.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'További alapvető logikai azonosságok',
    body: `- **Kizárt harmadik (tautológia):** $A \\lor \\neg A \\equiv I$.
- **Ellentmondás törvénye:** $A \\land \\neg A \\equiv H$.
- **Kommutativitás és asszociativitás:** $A \\land B \\equiv B \\land A$, $A \\lor B \\equiv B \\lor A$, $A \\oplus B \\equiv B \\oplus A$ (de $A \\Rightarrow B \\not\\equiv B \\Rightarrow A$!).
- **Disztributivitás (mindkét irányban!):**
  $$A \\land (B \\lor C) \\equiv (A \\land B) \\lor (A \\land C) \\qquad\\text{és}\\qquad A \\lor (B \\land C) \\equiv (A \\lor B) \\land (A \\lor C).$$`,
  },

  // ── 11. Logikai következtetési feladatok (EMELT) ──────────
  { type: 'section', title: 'Logikai következtetési feladatok', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Az emelt szintű érettségin népszerűek a szöveges **logikai rejtvények** (lovagok és lókötők, igazmondók és hazudósok, ki nyerte a versenyt, melyik dobozban van a kincs). A megoldásukhoz nem „megérzés” kell, hanem szisztematikus módszer.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Három bevált stratégia logikai feladatokra',
    body: `1. **Ellentmondó párok keresése:** ha két ember pontosan egymás tagadását állítja ($A$ és $\\neg A$), akkor biztosan **pontosan egyikük** mond igazat és a másik hazudik. Ha összesen csak egy igazmondó van, mindenki más biztosan hazudik!
2. **Esetszétválasztás (feltételezés-ellenőrzés):** ha kevés lehetőség van (pl. 3–4 gyanúsított), vedd sorra mindegyiket feltételezésként, és ellenőrizd, hány állítás lesz igaz az adott esetben!
3. **Önmagára hivatkozó állítások:** egy igazmondó soha nem mondhatja, hogy *„Én hazudok”*, és egy hazudós sem mondhatja ugyanezt (mert akkor igazat mondana). Ha valaki azt mondja: *„Mi ketten ugyanazt a típust képviseljük”*, akkor a másik fél biztosan igazmondó? Ellenőrizd mindkét esettel!`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Mindig ellenőrizd az ÖSSZES állítást a talált megoldásra!',
    body: `Egy logikai rejtvénynél akkor jár a teljes pontszám, ha nemcsak megnevezed a megoldást, hanem **meg is mutatod**, hogy:
1. a talált esetnél **minden** feltétel teljesül (létezés), és
2. a többi eset **ellentmondásra vezet** (egyértelműség).`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Mi a tagadása az alábbi implikációnak? *„Ha esik az eső, akkor otthon maradok.”*`,
        levels: EMELT,
        options: [
          '„Ha nem esik az eső, akkor nem maradok otthon.”',
          '„Esik az eső, és nem maradok otthon.”',
          '„Ha otthon maradok, akkor esik az eső.”',
        ],
        correct: 1,
        feedback: `$\\neg(A \\Rightarrow B) \\equiv A \\land \\neg B$: esik az eső, és mégsem maradok otthon. Az első opció az ellentett, a harmadik a megfordítás.`,
      },
      {
        question: `Melyik formula logikailag ekvivalens az $A \\oplus B$ (kizáró „vagy”) állítással?`,
        levels: EMELT,
        options: ['$\\neg(A \\Leftrightarrow B)$', '$\\neg A \\lor \\neg B$', '$A \\Rightarrow \\neg B$'],
        correct: 0,
        feedback: `$A \\oplus B$ pontosan akkor igaz, ha $A$ és $B$ különböző igazságértékű — ez pontosan az $A \\Leftrightarrow B$ tagadása. A $\\neg A \\lor \\neg B$ és az $A \\Rightarrow \\neg B$ H–H esetén is igaz, míg a XOR hamis.`,
      },
      {
        question: `Melyik kifejezés **tautológia** (minden $A, B$-re igaz)?`,
        levels: EMELT,
        options: ['$(A \\land B) \\Rightarrow A$', '$A \\Rightarrow (A \\land B)$', '$(A \\lor B) \\Rightarrow (A \\land B)$'],
        correct: 0,
        feedback: `Ha $A \\land B$ igaz, akkor $A$ is biztosan igaz, tehát $(A \\land B) \\Rightarrow A$ soha nem lehet $I \\Rightarrow H$. A másik kettő $A = I, B = H$ esetén hamis.`,
      },
      {
        question: `Anna azt mondja: „Béla hazudik.” Béla azt mondja: „Mindketten hazudunk.” Ha mindenki vagy mindig igazat mond, vagy mindig hazudik, ki kicsoda?`,
        levels: EMELT,
        options: [
          'Anna igazmondó, Béla hazudós.',
          'Mindketten hazudósok.',
          'Anna hazudós, Béla igazmondó.',
        ],
        correct: 0,
        feedback: `Béla nem lehet igazmondó, mert akkor az állítása („mindketten hazudunk”) önmagának mondana ellent. Tehát Béla biztosan hazudós. Ebből következik, hogy Anna állítása („Béla hazudik”) igaz, tehát Anna igazmondó (és így Béla „mindketten hazudunk” állítása valóban hamis ✓).`,
      },
    ],
  },

  // ── Összefoglaló ───────────────────────────────────────────
  {
    type: 'summary',
    items: [
      `**Állítás:** eldönthető kijelentő mondat, igazságértéke **I** vagy **H**. A nyitott mondat ($x > 3$), kérdés, felszólítás nem állítás.`,
      `**Tagadás ($\\neg A$):** megfordítja az igazságértéket; $< \\leftrightarrow \\ge$, $\\le \\leftrightarrow >$, $= \\leftrightarrow \\ne$.`,
      `**Konjunkció ($A \\land B$):** csak **I–I** esetén igaz. **Diszjunkció ($A \\lor B$, megengedő „vagy”):** csak **H–H** esetén hamis.`,
      `**Implikáció ($A \\Rightarrow B$):** csak **I $\\Rightarrow$ H** esetén hamis; hamis előtag esetén mindig igaz.`,
      `**Ekvivalencia ($A \\Leftrightarrow B$):** azonos igazságértékeknél (I–I, H–H) igaz; $(A \\Rightarrow B) \\land (B \\Rightarrow A)$.`,
      `**Igazságtáblázat:** $n$ alapállításnál $2^n$ sor; sorrend: zárójel, $\\neg$, $\\land / \\lor$, $\\Rightarrow$, $\\Leftrightarrow$.`,
      `**Kvantorok tagadása:** a kvantor átfordul **és** a tulajdonságot is tagadjuk! „Minden $x$-re $P(x)$” tagadása: „**Van olyan $x$, amelyre nem $P(x)$**” (soha nem „egyik sem”!).`,
      `**Cáfolat:** a „minden” állítást egyetlen **ellenpélda** cáfolja; a „van olyan” állítást egyetlen jó példa igazolja.`,
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      `**Implikáció 4 rokona:** eredeti ($A \\Rightarrow B$) $\\equiv$ kontrapozíció ($\\neg B \\Rightarrow \\neg A$); megfordítás ($B \\Rightarrow A$) $\\equiv$ ellentett ($\\neg A \\Rightarrow \\neg B$).`,
      `**Szükséges és elégséges feltétel:** ha $A \\Rightarrow B$ igaz, akkor $A$ **elégséges** $B$-hez, $B$ **szükséges** $A$-hoz ($A \\subseteq B$). Mindig ellenőrizd mindkét nyilat ($P \\Rightarrow Q$ és $Q \\Rightarrow P$)!`,
      `**Kizáró „vagy” ($A \\oplus B$):** pontosan akkor igaz, ha $A$ és $B$ különböző; $A \\oplus B \\equiv \\neg(A \\Leftrightarrow B)$.`,
      `**De Morgan-törvények:** $\\neg(A \\land B) \\equiv \\neg A \\lor \\neg B$ és $\\neg(A \\lor B) \\equiv \\neg A \\land \\neg B$.`,
      `**Implikáció átírása és tagadása:** $A \\Rightarrow B \\equiv \\neg A \\lor B$, ezért $\\neg(A \\Rightarrow B) \\equiv A \\land \\neg B$.`,
      `**Logikai feladatok:** ellentmondó párok, esetszétválasztás, és a talált megoldás ellenőrzése minden feltételre.`,
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Lépésenként megoldott példák az alapműveletektől az emelt szintű logikai rejtvényekig, tipikus hibákkal és pontozott érettségi feladatokkal.`,
  },
];
