import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  DeMorganParallelDiagram,
  ImplicationEquivalenceTable,
  ImplicationSquare,
  NecessarySufficientVenn,
  QuantifierFlipDiagram,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 1.3 Matematikai logika – KIDOLGOZOTT FELADATOK.
 * A `basedOn` mezők a Tananyag (theory.tsx) szakaszcímeit hivatkozzák PONTOSAN.
 */
export const logikaExamples: GradLessonBlock[] = [
  // ── Alapfeladatok ──────────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Állítás-e, és mi a tagadása?',
    difficulty: 1,
    basedOn: 'Állítás és logikai érték',
    levels: KOZEP,
    problem: `Döntsd el az alábbi mondatokról, hogy matematikai állítások-e! Ha igen, add meg az igazságértéküket és a tagadásukat!
a) „A 29 prímszám.”
b) „$3x - 2 = 10$”
c) „$-5 > -2$”`,
    steps: [
      {
        text: `**a)** Egyértelműen eldönthető kijelentő mondat, tehát **állítás**. A 29-nek csak 1 és 29 az osztója, ezért **igaz (I)**. Tagadása: *„A 29 nem prímszám.”* (H).`,
      },
      {
        text: `**b)** Változót tartalmazó nyitott mondat: amíg nem ismerjük $x$-et, nem dönthető el, igaz-e, tehát **nem állítás**.`,
      },
      {
        text: `**c)** Eldönthető kijelentő mondat, tehát **állítás**. A számegyenesen $-5$ balrább van, mint $-2$, ezért **hamis (H)**. Tagadása: *„$-5 \\le -2$”* (I) — figyelj rá, hogy a $>$ tagadása $\\le$, nem $<$!`,
      },
    ],
    answer: `a) Állítás (I), tagadása: „A 29 nem prímszám.”; b) Nem állítás; c) Állítás (H), tagadása: „$-5 \\le -2$”.`,
  },
  {
    type: 'example',
    title: 'Összetett állítások adott igazságértékekkel',
    difficulty: 1,
    basedOn: 'Összetett állítások: „és” és „vagy”',
    problem: `Legyen $A$: „A 15 osztható 3-mal”, $B$: „A 15 páros szám”. Határozd meg az alábbi összetett állítások igazságértékét!
a) $A \\land B$
b) $A \\lor B$
c) $A \\land \\neg B$
d) $\\neg A \\lor B$`,
    steps: [
      { text: `Először állapítsuk meg az alapállítások értékét: $15 = 3 \\cdot 5$, tehát **$A = I$**; a 15 páratlan, tehát **$B = H$**. Innen $\\neg A = H$ és $\\neg B = I$.` },
      { text: `**a)** $A \\land B = I \\land H =$ **H** (az „és” csak akkor igaz, ha mindkét tag igaz).` },
      { text: `**b)** $A \\lor B = I \\lor H =$ **I** (a megengedő „vagy” igaz, ha legalább az egyik tag igaz).` },
      { text: `**c)** $A \\land \\neg B = I \\land I =$ **I**.` },
      { text: `**d)** $\\neg A \\lor B = H \\lor H =$ **H** (a műveleti sorrend miatt a $\\neg$ csak az $A$-ra vonatkozik!).` },
    ],
    answer: `a) H; b) I; c) I; d) H.`,
  },
  {
    type: 'example',
    title: 'Implikáció és ekvivalencia eldöntése',
    difficulty: 1,
    basedOn: 'Implikáció: „ha…, akkor…”',
    problem: `Döntsd el az alábbi három összetett állítás igazságértékét!
a) „Ha $4 + 5 = 10$, akkor $7$ páros szám.”
b) „Ha $6$ páros szám, akkor $6$ osztható $4$-gyel.”
c) „$9$ prímszám akkor és csak akkor, ha $9$ páros.”`,
    steps: [
      {
        text: `**a)** Előtag: $4 + 5 = 10$ (**H**). Utótag: $7$ páros (**H**). Mivel az implikáció csak $I \\Rightarrow H$ esetén hamis, $H \\Rightarrow H =$ **I**.`,
        figure: <ImplicationEquivalenceTable />,
      },
      { text: `**b)** Előtag: $6$ páros (**I**). Utótag: $6$ osztható $4$-gyel (**H**). $I \\Rightarrow H =$ **H** — ez az egyetlen hamis eset!` },
      { text: `**c)** Bal oldal: $9$ prímszám (**H**, mert $9 = 3 \\cdot 3$). Jobb oldal: $9$ páros (**H**). Mindkét oldal hamis, azonos az igazságértékük, tehát $H \\Leftrightarrow H =$ **I**!` },
    ],
    answer: `a) Igaz; b) Hamis; c) Igaz.`,
  },

  // ── Közepes feladatok ──────────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Kvantoros állítások tagadása és eldöntése',
    difficulty: 2,
    basedOn: 'Kvantorok és tagadásuk',
    problem: `Add meg az alábbi állítások tagadását, majd döntsd el az eredeti állítás igazságértékét (cáfolatnál ellenpéldával, igazolásnál rövid indoklással)!
a) „Minden kétjegyű, 5-re végződő szám osztható 10-zel.”
b) „Van olyan pozitív egész szám, amelynek a négyzete kisebb, mint önmaga.”
c) „Minden rombusz négyzet.”`,
    steps: [
      {
        text: `**a)** A „minden” átfordul „van olyan”-ra, a tulajdonság tagadása „nem osztható 10-zel”:
*Tagadás:* „Van olyan kétjegyű, 5-re végződő szám, amely nem osztható 10-zel.”
*Igazságérték:* Az eredeti állítás **hamis** (ellenpélda: $15$ kétjegyű és 5-re végződik, de nem osztható 10-zel; valójában egyik sem osztható 10-zel).`,
        figure: <QuantifierFlipDiagram />,
      },
      {
        text: `**b)** A „van olyan” átfordul „minden”-re, a „kisebb” tagadása „nagyobb vagy egyenlő”:
*Tagadás:* „Minden pozitív egész szám négyzete nagyobb vagy egyenlő önmagánál.”
*Igazságérték:* Az eredeti állítás **hamis**, mert minden $n \\ge 1$ egészre $n^2 = n \\cdot n \\ge 1 \\cdot n = n$ (a tagadása igaz).`,
      },
      {
        text: `**c)** *Tagadás:* „Van olyan rombusz, amely nem négyzet.”
*Igazságérték:* Az eredeti állítás **hamis** (ellenpélda: egy $60^\\circ$-os és $120^\\circ$-os szögű rombusz nem négyzet).`,
      },
    ],
    answer: `a) Tagadás: „Van olyan kétjegyű, 5-re végződő szám, amely nem osztható 10-zel.” (eredeti: H); b) Tagadás: „Minden pozitív egész szám négyzete nagyobb vagy egyenlő önmagánál.” (eredeti: H); c) Tagadás: „Van olyan rombusz, amely nem négyzet.” (eredeti: H).`,
  },
  {
    type: 'example',
    title: 'Összetett formula kiértékelése igazságtáblázattal',
    difficulty: 2,
    basedOn: 'Igazságtáblázatok készítése és használata',
    problem: `Készítsd el a $(A \\lor B) \\Rightarrow (A \\land B)$ logikai kifejezés igazságtáblázatát, és állapítsd meg, milyen ismert logikai művelettel egyezik meg!`,
    steps: [
      { text: `Két alapállítás ($A, B$) van, ezért $2^2 = 4$ sort veszünk fel: $(I, I)$, $(I, H)$, $(H, I)$, $(H, H)$.` },
      {
        text: `Számoljuk ki oszloponként az $A \\lor B$, az $A \\land B$, majd a $(A \\lor B) \\Rightarrow (A \\land B)$ értékét:
- **$A=I, B=I$:** $A \\lor B = I$, $A \\land B = I$ $\\implies$ $I \\Rightarrow I =$ **I**.
- **$A=I, B=H$:** $A \\lor B = I$, $A \\land B = H$ $\\implies$ $I \\Rightarrow H =$ **H**.
- **$A=H, B=I$:** $A \\lor B = I$, $A \\land B = H$ $\\implies$ $I \\Rightarrow H =$ **H**.
- **$A=H, B=H$:** $A \\lor B = H$, $A \\land B = H$ $\\implies$ $H \\Rightarrow H =$ **I**.`,
      },
      { text: `Az utolsó oszlop értékei sorban: **I, H, H, I**. Ez pontosan megegyezik az **$A \\Leftrightarrow B$ (ekvivalencia)** igazságtáblázatával!` },
    ],
    answer: `Az értékek sorban I, H, H, I; a kifejezés az $A \\Leftrightarrow B$ ekvivalenciával logikailag ekvivalens.`,
  },
  {
    type: 'example',
    title: 'Visszafejtés az igazságértékből',
    difficulty: 2,
    basedOn: 'Ekvivalencia: „akkor és csak akkor”',
    problem: `Tudjuk, hogy a $(A \\lor \\neg B) \\Rightarrow (B \\land C)$ állítás **hamis**, továbbá $C$ **igaz**. Határozd meg $A$ és $B$ igazságértékét!`,
    steps: [
      { text: `Egy implikáció **csak egyetlen esetben hamis**: ha az előtagja **I**, az utótagja pedig **H**. Tehát:
1. $A \\lor \\neg B = I$, és
2. $B \\land C = H$.` },
      { text: `A (2) feltételből: tudjuk, hogy $C = I$, és $B \\land I = H$. Ez csak úgy lehet, ha **$B = H$**.` },
      { text: `Mivel $B = H$, ezért $\\neg B = I$. Nézzük meg az (1) feltételt: $A \\lor I = I$, ami **$A = I$** és **$A = H$** esetén is teljesül!` },
      { text: `Tehát $B$ egyértelműen hamis, míg $A$ lehet igaz is és hamis is (két megoldás van: $(I, H, I)$ és $(H, H, I)$).` },
    ],
    answer: `$B$ hamis (H), $A$ igazságértéke pedig tetszőleges (I vagy H).`,
  },

  // ── Nehezebb feladatok ─────────────────────────────────────
  { type: 'section', title: 'Nehezebb feladatok' },
  {
    type: 'example',
    title: 'Kvantorok és alaphalmaz: ugyanaz a formula, más alaphalmaz',
    difficulty: 3,
    basedOn: 'Kvantorok és tagadásuk',
    problem: `Döntsd el, hogy az alábbi két állítás igaz vagy hamis a **természetes számok** ($\\mathbb{N} = \\{0, 1, 2, \\dots\\}$), az **egész számok** ($\\mathbb{Z}$) és a **valós számok** ($\\mathbb{R}$) halmazán!
1) „Minden $x$-re $x^2 \\ge x$.”
2) „Van olyan $x$, amelyre $2x = 1$.”`,
    steps: [
      {
        text: `**1) „Minden $x$-re $x^2 \\ge x$”:**
- $\\mathbb{N}$-en: $0^2 = 0$, $1^2 = 1$, $n \\ge 2$-re $n^2 > n$, tehát **Igaz**.
- $\\mathbb{Z}$-n: negatív egészre $x^2 > 0 > x$, tehát **Igaz**.
- $\\mathbb{R}$-en: **Hamis**! Ellenpélda: $x = 0{,}5$, mert $0{,}5^2 = 0{,}25 < 0{,}5$ (minden $0 < x < 1$ ellenpélda).`,
      },
      {
        text: `**2) „Van olyan $x$, amelyre $2x = 1$”:**
Az egyenlet egyetlen megoldása $x = \\frac{1}{2}$.
- $\\mathbb{N}$-en és $\\mathbb{Z}$-n $\\frac{1}{2}$ nincs benne a halmazban → **Hamis**.
- $\\mathbb{R}$-en $\\frac{1}{2} \\in \\mathbb{R}$ → **Igaz**.`,
      },
    ],
    answer: `1) $\\mathbb{N}$-en I, $\\mathbb{Z}$-n I, $\\mathbb{R}$-en H (pl. $x = 0{,}5$); 2) $\\mathbb{N}$-en H, $\\mathbb{Z}$-n H, $\\mathbb{R}$-en I ($x = 0{,}5$).`,
  },

  // ── Emelt szintű feladatok ─────────────────────────────────
  { type: 'section', title: 'Emelt szintű feladatok', levels: EMELT },
  {
    type: 'example',
    title: 'Megfordítás, ellentett, kontrapozíció és igazságértékük',
    difficulty: 2,
    basedOn: 'Állítás megfordítása és kontrapozíciója',
    levels: EMELT,
    problem: `Tekintsük a következő állítást az egész számok halmazán:
*„Ha $n$ osztható $12$-vel, akkor $n$ osztható $4$-gyel.”*
Írd fel a megfordítását, az ellentettjét és a kontrapozícióját, majd döntsd el mind a négy igazságértékét!`,
    steps: [
      {
        text: `Legyen $A$: „$12 \\mid n$”, $B$: „$4 \\mid n$”. Az eredeti állítás ($A \\Rightarrow B$) **igaz**, mert ha $n = 12k$, akkor $n = 4 \\cdot (3k)$.`,
        figure: (
          <ImplicationSquare
            origLabel="12 | n ⇒ 4 | n"
            convLabel="4 | n ⇒ 12 | n"
            invLabel="12 ∤ n ⇒ 4 ∤ n"
            contraLabel="4 ∤ n ⇒ 12 ∤ n"
          />
        ),
      },
      { text: `**Megfordítás ($B \\Rightarrow A$):** *„Ha $n$ osztható $4$-gyel, akkor $n$ osztható $12$-vel.”* — **Hamis** (ellenpélda: $n = 8$).` },
      { text: `**Ellentett ($\\neg A \\Rightarrow \\neg B$):** *„Ha $n$ nem osztható $12$-vel, akkor $n$ nem osztható $4$-gyel.”* — **Hamis** (a megfordítással ekvivalens; ugyanaz az ellenpélda: $n = 8$).` },
      { text: `**Kontrapozíció ($\\neg B \\Rightarrow \\neg A$):** *„Ha $n$ nem osztható $4$-gyel, akkor $n$ nem osztható $12$-vel.”* — **Igaz** (az eredetivel ekvivalens!).` },
    ],
    answer: `Eredeti: I; Megfordítás: H ($n = 8$); Ellentett: H ($n = 8$); Kontrapozíció: I.`,
  },
  {
    type: 'example',
    title: 'Szükséges és elégséges feltétel — négy típus egy feladatban',
    difficulty: 2,
    basedOn: 'Szükséges és elégséges feltétel',
    levels: EMELT,
    problem: `Állapítsd meg minden esetben, hogy $P$ milyen feltétele $Q$-nak (szükséges, elégséges, mindkettő, vagy egyik sem)!
a) $P$: „$x > 5$”, $Q$: „$x > 2$” ($x \\in \\mathbb{R}$).
b) $P$: „egy négyszög paralelogramma”, $Q$: „a négyszög téglalap”.
c) $P$: „$n$ utolsó számjegye $0$ vagy $5$”, $Q$: „$5 \\mid n$” ($n \\in \\mathbb{N}$).
d) $P$: „$x > 0$”, $Q$: „$x^2 > 4$” ($x \\in \\mathbb{R}$).`,
    steps: [
      {
        text: `Ellenőrizzük minden párnál a két nyilat ($P \\Rightarrow Q$: elégséges; $Q \\Rightarrow P$: szükséges)!`,
        figure: <NecessarySufficientVenn innerLabel="P: x > 5" outerLabel="Q: x > 2" />,
      },
      { text: `**a)** $x > 5 \\Rightarrow x > 2$ **igaz** (elégséges); $x > 2 \\Rightarrow x > 5$ **hamis** (pl. $x = 3$). → **Elégséges, de nem szükséges.**` },
      { text: `**b)** Paralelogramma $\\Rightarrow$ téglalap **hamis** (pl. általános paralelogramma); téglalap $\\Rightarrow$ paralelogramma **igaz**. → **Szükséges, de nem elégséges.**` },
      { text: `**c)** Mindkét irány **igaz** (az 5-tel való oszthatóság szabálya). → **Szükséges és elégséges.**` },
      { text: `**d)** $x > 0 \\Rightarrow x^2 > 4$ **hamis** ($x = 1$); $x^2 > 4 \\Rightarrow x > 0$ **hamis** ($x = -3$). → **Sem nem szükséges, sem nem elégséges.**` },
    ],
    answer: `a) Elégséges, de nem szükséges; b) Szükséges, de nem elégséges; c) Szükséges és elégséges; d) Sem nem szükséges, sem nem elégséges.`,
  },
  {
    type: 'example',
    title: 'Összetett állítás tagadása De Morgan-törvényekkel',
    difficulty: 3,
    basedOn: 'Logikai azonosságok és átalakítások',
    levels: EMELT,
    problem: `Alakítsd át a következő kifejezés tagadását úgy, hogy a tagadásjel ($\\neg$) csak alapállítások előtt álljon:
$$
\\neg\\big((A \\land \\neg B) \\Rightarrow C\\big).
$$
Ellenőrizd az eredményt szavakkal is!`,
    steps: [
      {
        text: `Használjuk az implikáció tagadásának azonosságát: $\\neg(X \\Rightarrow Y) \\equiv X \\land \\neg Y$, ahol $X = A \\land \\neg B$ és $Y = C$:
$$
\\neg\\big((A \\land \\neg B) \\Rightarrow C\\big) \\;\\equiv\\; (A \\land \\neg B) \\land \\neg C \\;\\equiv\\; A \\land \\neg B \\land \\neg C.
$$`,
        figure: <DeMorganParallelDiagram />,
      },
      { text: `**Másik út (előbb átírás, aztán De Morgan):** $(A \\land \\neg B) \\Rightarrow C \\equiv \\neg(A \\land \\neg B) \\lor C$. Ennek tagadása De Morgan-törvénnyel: $\\neg\\big(\\neg(A \\land \\neg B) \\lor C\\big) \\equiv (A \\land \\neg B) \\land \\neg C = A \\land \\neg B \\land \\neg C$ ✓.` },
      { text: `**Szöveges ellenőrzés:** mikor hamis a *„Ha $A$ teljesül és $B$ nem teljesül, akkor $C$ teljesül”* állítás? Pontosan akkor, ha $A$ igaz, $B$ hamis, és $C$ mégis hamis ($A \\land \\neg B \\land \\neg C$).` },
    ],
    answer: `$A \\land \\neg B \\land \\neg C$.`,
  },
  {
    type: 'example',
    title: 'Három testvér és az eltört váza (logikai következtetés)',
    difficulty: 3,
    basedOn: 'Logikai következtetési feladatok',
    levels: EMELT,
    problem: `Anna, Bence és Csilla közül **pontosan egyikük** törte el a vázát. A kérdésre a következőket válaszolták:
- **Anna:** „Nem én törtem el.”
- **Bence:** „Csilla törte el.”
- **Csilla:** „Bence hazudik.”

Tudjuk, hogy hármójuk közül **pontosan egy mond igazat** (a másik kettő hazudik). Ki törte el a vázát?`,
    steps: [
      { text: `**1. módszer — ellentmondó pár:** Nézzük Bence és Csilla állítását! Csilla pontosan Bence állításának a tagadását mondja („Csilla törte el” vs. „Nem Csilla törte el / Bence hazudik”). Ezért Bence és Csilla közül **pontosan egyikük mond igazat**.` },
      { text: `Mivel összesen csak **egy** igazmondó van a három testvér között, ebből azonnal következik, hogy **Anna biztosan hazudik**!` },
      { text: `Anna azt állította: *„Nem én törtem el.”* Ha ez hamis, akkor **Anna törte el a vázát**!` },
      { text: `**Ellenőrzés:** Ha Anna törte el:
- Anna („Nem én”) → **H**;
- Bence („Csilla”) → **H**;
- Csilla („Bence hazudik”) → **I**.
Pontosan egy igazmondó van (Csilla) ✓. (Ha Bence vagy Csilla törte volna el, Anna igazat mondana, plusz Bence/Csilla közül is egy — az már 2 igazmondó lenne, ellentmondás.)` },
    ],
    answer: `Anna törte el a vázát (és Csilla az egyetlen igazmondó).`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: '„Minden” tagadása „egyik sem”-mel',
    wrong: `„Minden prímszám páratlan.” tagadása: „Egyik prímszám sem páratlan.”`,
    why: `A „minden” állítást már **egyetlen kivétel** is hamissá teszi; a tagadásnak akkor kell igaznak lennie, ha az eredeti hamis. A fenti két mondat egyszerre hamis (van páros és van páratlan prím is), tehát nem egymás tagadásai!`,
    right: `Helyes tagadás: **„Van olyan prímszám, amely nem páratlan (azaz páros).”**`,
  },
  {
    type: 'mistake',
    title: 'Hamis előtagú implikáció hamisnak vélése',
    wrong: `„Ha $3 > 5$, akkor $2 + 2 = 4$” — hamis, mert $3 > 5$ nem igaz.`,
    why: `Az implikáció ($A \\Rightarrow B$) nem azt állítja, hogy $A$ igaz, hanem hogy *ha* $A$ teljesülne, akkor $B$ is teljesülne. Hamis előtag esetén a „szerződést” nem szegtük meg, ezért $H \\Rightarrow I$ és $H \\Rightarrow H$ egyaránt **igaz**.`,
    right: `Az implikáció **csak** az $I \\Rightarrow H$ esetben hamis; itt $H \\Rightarrow I =$ **Igaz**.`,
  },
  {
    type: 'mistake',
    title: 'A „vagy” kizáró értelmezése',
    wrong: `„$12$ páros vagy osztható $3$-mal” — hamis, mert mindkettő igaz rá.`,
    why: `A hétköznapi kizáró „vagy” helyett a matematikában a sima „vagy” ($\\lor$) **megengedő**: akkor is igaz, ha mindkét tagja igaz.`,
    right: `$I \\lor I =$ **Igaz**. (Kizáró „vagy”-hoz külön ki kell írni: „**vagy**…, **vagy**…” vagy „pontosan az egyik”, jele $\\oplus$.)`,
  },
  {
    type: 'mistake',
    levels: EMELT,
    title: 'Szükséges és elégséges felcserélése',
    wrong: `Mivel minden négyzet téglalap, ezért az, hogy egy négyszög négyzet, **szükséges** feltétele annak, hogy téglalap legyen.`,
    why: `A nyíl iránya fordítva lett kiolvasva! A $\\text{négyzet} \\Rightarrow \\text{téglalap}$ igazsága azt jelenti, hogy a négyzet **elég** ahhoz, hogy téglalap legyen (elégséges), de nem szükséges hozzá (egy $2 \\times 5$-ös téglalap nem négyzet).`,
    right: `$A \\Rightarrow B$ esetén mindig: **$A$ elégséges $B$-hez**, **$B$ szükséges $A$-hoz**. A négyzet **elégséges, de nem szükséges** feltétele a téglalapnak.`,
  },
  {
    type: 'mistake',
    levels: EMELT,
    title: 'Implikáció és megfordításának összekeverése',
    wrong: `A „Ha $x = 2$, akkor $x^2 = 4$” állítás igaz, tehát a megfordítása („Ha $x^2 = 4$, akkor $x = 2$”) is igaz.`,
    why: `Az $A \\Rightarrow B$ és a $B \\Rightarrow A$ logikailag **nem** ekvivalens. Az eredetihez a **kontrapozíció** ($\\neg B \\Rightarrow \\neg A$: „Ha $x^2 \\ne 4$, akkor $x \\ne 2$”) ekvivalens, nem a megfordítás!`,
    right: `A megfordítás itt **hamis** (ellenpélda: $x = -2$, mert $(-2)^2 = 4$, de $x \\ne 2$).`,
  },

  // ── Így jöhet az érettségin ────────────────────────────────
  { type: 'section', title: 'Így jöhet az érettségin' },
  {
    type: 'exam-task',
    title: 'Tagadás és igazságérték (I. rész)',
    points: 4,
    levels: KOZEP,
    problem: `a) Fogalmazd meg a következő állítás tagadását!
*„Minden pozitív egész szám nagyobb a négyzeténél.”* (2 pont)
b) Döntsd el az alábbi két állításról, hogy igaz vagy hamis!
(1) „Van olyan prímszám, amely 3-mal osztva 2 maradékot ad.” (1 pont)
(2) „Ha egy háromszög derékszögű, akkor van két egyenlő oldala.” (1 pont)`,
    steps: [
      { text: `**a)** A „minden” átfordul „van olyan”-ra, a „nagyobb” ($>$) tagadása „kisebb vagy egyenlő” ($\\le$): *„Van olyan pozitív egész szám, amely kisebb vagy egyenlő a négyzeténél.”* (Más helyes megfogalmazás: *„Van olyan pozitív egész szám, amely nem nagyobb a négyzeténél.”*)` },
      { text: `**b) (1)** **Igaz** (például a $2$, $5$, $11$ prímszámok 3-mal osztva 2 maradékot adnak).` },
      { text: `**b) (2)** **Hamis** (ellenpélda: a $3, 4, 5$ oldalú derékszögű háromszögnek nincs két egyenlő oldala).` },
    ],
    answer: `a) „Van olyan pozitív egész szám, amely nem nagyobb (kisebb vagy egyenlő) a négyzeténél.”; b) (1) Igaz; (2) Hamis.`,
    scoring: [
      `a) 2 pont: 1 pont a kvantor helyes átfordításáért („van olyan” / „létezik”); 1 pont a tulajdonság helyes tagadásáért („nem nagyobb” vagy „kisebb vagy egyenlő”). *Ha a vizsgázó „kisebb”-et ír „kisebb vagy egyenlő” helyett, a második pont nem jár. Ha „egyik sem”-et ír, az egész a) rész 0 pont.*`,
      `b) (1) 1 pont: „Igaz” (indoklás nélkül is jár a pont az I. részben).`,
      `b) (2) 1 pont: „Hamis”.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Állítások egy osztályról — kvantorok és táblázat (II. rész)',
    points: 10,
    levels: KOZEP,
    problem: `Egy 24 fős osztályban felmérést készítettek arról, ki tanul angolul ($A$) és ki tanul németül ($N$). Tudjuk, hogy 15-en tanulnak angolul, 11-en németül, és 6-an mindkét nyelvet tanulják.
a) Hányan tanulnak legalább egyet a két nyelv közül, és hányan nem tanulnak egyiket sem? (3 pont)
b) Döntsd el az osztály tanulóira vonatkozó alábbi állítások igazságértékét, és röviden indokold!
(1) „Minden németes tanuló tanul angolul is.” (2 pont)
(2) „Van olyan tanuló, aki pontosan egy nyelvet tanul a kettő közül.” (2 pont)
c) Tagadd a b) (1) állítást! (1 pont)
d) Egy véletlenszerűen kiválasztott tanulóról tudjuk, hogy az *„$A \\Rightarrow N$”* („Ha tanul angolul, akkor tanul németül”) állítás **hamis** rá. Hány ilyen tanuló van az osztályban? (2 pont)`,
    steps: [
      { text: `**a)** Legalább egy nyelvet tanulók száma: $|A \\cup N| = 15 + 11 - 6 = 20$ fő. Egyiket sem tanulja: $24 - 20 = 4$ fő.` },
      { text: `**b) (1)** A németet tanulók közül csak 6-an tanulnak angolul is, míg $11 - 6 = 5$ fő csak németül tanul. Tehát az állítás **Hamis**.` },
      { text: `**b) (2)** Csak angolul $15 - 6 = 9$ fő, csak németül $11 - 6 = 5$ fő tanul; összesen 14 ilyen tanuló van (legalább 1). Tehát az állítás **Igaz**.` },
      { text: `**c)** Tagadás: *„Van olyan németes tanuló, aki nem tanul angolul.”*` },
      { text: `**d)** Az $A \\Rightarrow N$ implikáció pontosan akkor hamis, ha $A$ igaz és $N$ hamis — vagyis a tanuló tanul angolul, de nem tanul németül. Ilyen tanuló $15 - 6 = 9$ fő van.` },
    ],
    answer: `a) 20-an tanulnak legalább egy nyelvet, 4-en egyiket sem; b) (1) Hamis, (2) Igaz; c) „Van olyan németes tanuló, aki nem tanul angolul.”; d) 9 tanuló.`,
    scoring: [
      `a) 3 pont: 2 pont a $|A \\cup N| = 15 + 11 - 6 = 20$ számításért (Venn-diagrammal is teljes értékű); 1 pont a 4 fő megadásáért.`,
      `b) (1) 2 pont: 1 pont a „Hamis” válaszért, 1 pont az indoklásért (5 fő csak németül tanul).`,
      `b) (2) 2 pont: 1 pont az „Igaz” válaszért, 1 pont az indoklásért (pl. 9-en csak angolul vagy 5-en csak németül tanulnak).`,
      `c) 1 pont: helyes kvantor-tagadásért („van olyan németes tanuló, aki nem tanul angolul”).`,
      `d) 2 pont: 1 pont annak felismeréséért, hogy $A \\Rightarrow N$ csak $A = I, N = H$ esetén hamis; 1 pont a $15 - 6 = 9$ fő eredményért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Implikáció, szükséges–elégséges feltétel, igazságtáblázat',
    points: 14,
    levels: EMELT,
    problem: `a) Tekintsük az alábbi állítást az egész számok halmazán:
*„Ha $n$ páros, akkor $n^2 + 3n$ osztható $4$-gyel.”*
(1) Döntsd el, hogy az eredeti állítás igaz vagy hamis! Indokold! (3 pont)
(2) Írd fel az állítás megfordítását és kontrapozícióját, és döntsd el mindkettő igazságértékét! (4 pont)
b) Valós $x$ számokra legyen $P$: „$x^2 - 5x + 6 = 0$” és $Q$: „$x > 1$”. Döntsd el indoklással, hogy $P$ milyen feltétele $Q$-nak! (3 pont)
c) Igazold igazságtáblázattal, hogy $(A \\Rightarrow B) \\land (A \\Rightarrow \\neg B) \\equiv \\neg A$! (4 pont)`,
    steps: [
      { text: `**a) (1)** **Hamis.** Ellenpélda: $n = 2$ páros, de $2^2 + 3 \\cdot 2 = 4 + 6 = 10$, ami nem osztható 4-gyel. (Általában $n = 2k$ esetén $4k^2 + 6k = 4k^2 + 4k + 2k$, ami csak páros $k$-ra, azaz $4 \\mid n$ esetén osztható 4-gyel.)` },
      { text: `**a) (2)** **Megfordítás:** *„Ha $n^2 + 3n$ osztható $4$-gyel, akkor $n$ páros.”* Nézzük meg páratlan $n$-re! Ha $n = 1$, $1^2 + 3 \\cdot 1 = 4$, ami osztható 4-gyel, mégis $n = 1$ páratlan! Tehát a megfordítás is **Hamis**.
**Kontrapozíció:** *„Ha $n^2 + 3n$ nem osztható $4$-gyel, akkor $n$ páratlan (nem páros).”* Mivel a kontrapozíció mindig ekvivalens az eredetivel, ez is **Hamis** (ugyanaz az ellenpélda: $n = 2$).` },
      { text: `**b)** Oldjuk meg $P$-t: $x^2 - 5x + 6 = (x - 2)(x - 3) = 0 \\iff x \\in \\{2;\\, 3\\}$.
- $P \\Rightarrow Q$: mindkét gyök ($2$ és $3$) nagyobb $1$-nél, tehát **Igaz** ($P$ **elégséges** $Q$-hoz).
- $Q \\Rightarrow P$: hamis, pl. $x = 5 > 1$, de $5^2 - 25 + 6 = 6 \\ne 0$ ($P$ **nem szükséges** $Q$-hoz).
Tehát $P$ **elégséges, de nem szükséges** feltétele $Q$-nak.` },
      {
        text: `**c)** Készítsük el a 4 soros igazságtáblázatot:
- $A=I, B=I$: $(I \\Rightarrow I) \\land (I \\Rightarrow H) = I \\land H = H$, és $\\neg A = H$.
- $A=I, B=H$: $(I \\Rightarrow H) \\land (I \\Rightarrow I) = H \\land I = H$, és $\\neg A = H$.
- $A=H, B=I$: $(H \\Rightarrow I) \\land (H \\Rightarrow H) = I \\land I = I$, és $\\neg A = I$.
- $A=H, B=H$: $(H \\Rightarrow H) \\land (H \\Rightarrow I) = I \\land I = I$, és $\\neg A = I$.
Mind a 4 sorban megegyeznek, tehát az azonosság igaz. $\\blacksquare$`,
      },
    ],
    answer: `a) (1) Hamis ($n=2$); (2) Megfordítás: Hamis ($n=1$), Kontrapozíció: Hamis ($n=2$); b) Elégséges, de nem szükséges; c) Mind a 4 sorban H, H, I, I.`,
    scoring: [
      `a) (1) 3 pont: 1 pont a „Hamis” válaszért; 2 pont egy helyes ellenpélda megadásáért és kiszámolásáért (pl. $n = 2 \\Rightarrow 10$, nem osztható 4-gyel).`,
      `a) (2) 4 pont: 1 pont a megfordítás pontos felírásáért; 1 pont a megfordítás cáfolatáért (pl. $n = 1$); 1 pont a kontrapozíció pontos felírásáért; 1 pont annak indokolt eldöntéséért (Hamis, mert ekvivalens az eredetivel, vagy ellenpéldával).`,
      `b) 3 pont: 1 pont $P$ gyökeinek ($2$ és $3$) meghatározásáért; 1 pont a $P \\Rightarrow Q$ (I) és $Q \\Rightarrow P$ (H, ellenpéldával) vizsgálatáért; 1 pont a helyes minősítésért (elégséges, de nem szükséges).`,
      `c) 4 pont: 1 pont a 4 bemeneti sor helyes felvételéért; 2 pont a két implikáció és a konjunkció oszlopainak hibátlan kitöltéséért; 1 pont a $\\neg A$ oszloppal való összevetésért és következtetésért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Logikai azonosság, XOR és lovagok–lókötők',
    points: 16,
    levels: EMELT,
    problem: `a) Igazold logikai átalakításokkal vagy igazságtáblázattal, hogy bármely $A, B$ állításra:
$$(A \\oplus B) \\oplus B \\;\\equiv\\; A.$$ (5 pont)
b) Tagadd az alábbi állítást úgy, hogy a tagadásban ne szerepeljen „ha…, akkor” szerkezet, és csak alapállítások tagadása forduljon elő!
*„Minden $x$ valós számra igaz, hogy ha $x > 2$, akkor $x^2 > 4$ és $x^3 > 8$.”* (5 pont)
c) Egy szigeten lovagok (mindig igazat mondanak) és lókötők (mindig hazudnak) élnek. Találkozol három lakossal: $X$-szel, $Y$-nal és $Z$-vel.
- $X$ azt mondja: „Mindhárman lókötők vagyunk.”
- $Y$ azt mondja: „Pontosan egyikünk lovag.”
Állapítsd meg indoklással, hogy $X$, $Y$ és $Z$ lovag-e vagy lókötő! (6 pont)`,
    steps: [
      {
        text: `**a)** Készítsük el a 4 soros igazságtáblázatot:
- $A=I, B=I$: $A \\oplus B = H$, majd $H \\oplus I =$ **I** ($= A$).
- $A=I, B=H$: $A \\oplus B = I$, majd $I \\oplus H =$ **I** ($= A$).
- $A=H, B=I$: $A \\oplus B = I$, majd $I \\oplus I =$ **H** ($= A$).
- $A=H, B=H$: $A \\oplus B = H$, majd $H \\oplus H =$ **H** ($= A$).
Minden sorban megegyezik $A$-val, tehát $(A \\oplus B) \\oplus B \\equiv A$. $\\blacksquare$`,
      },
      {
        text: `**b)** Formalizálva: $\\forall x \\in \\mathbb{R} : \\big(x > 2 \\Rightarrow (x^2 > 4 \\land x^3 > 8)\\big)$.
1. Kvantor tagadása: $\\exists x \\in \\mathbb{R} : \\neg\\big(x > 2 \\Rightarrow (x^2 > 4 \\land x^3 > 8)\\big)$.
2. Implikáció tagadása ($\\neg(P \\Rightarrow Q) \\equiv P \\land \\neg Q$): $x > 2 \\land \\neg(x^2 > 4 \\land x^3 > 8)$.
3. De Morgan-törvény: $x > 2 \\land (x^2 \\le 4 \\lor x^3 \\le 8)$.
Szavakkal: *„Van olyan $x$ valós szám, amelyre $x > 2$, és ($x^2 \\le 4$ vagy $x^3 \\le 8$).”*`,
      },
      { text: `**c)** Vizsgáljuk először $X$-et: ha $X$ lovag lenne, igaz lenne, hogy mindhárman lókötők — ellentmondás! Tehát **$X$ biztosan lókötő**, és mivel hazudott, **nem mindhárman lókötők** (vagyis $Y$ és $Z$ között legalább egy lovag van).` },
      { text: `Most vizsgáljuk $Y$-t esetszétválasztással:
- **1. eset: $Y$ lókötő.** Mivel $X$ és $Y$ is lókötő, és legalább egy lovag van, **$Z$ biztosan lovag** lenne. De ekkor pontosan 1 lovag lenne a három között, tehát $Y$ állítása („Pontosan egyikünk lovag”) **igaz** lenne — ellentmondás, mert $Y$ lókötő!
- **2. eset: $Y$ lovag.** Ekkor $Y$ állítása igaz: pontosan 1 lovag van köztük. Mivel $Y$ már lovag, a másik kettő ($X$ és $Z$) biztosan lókötő. Ellenőrzés: $X$ hazudik (nem mindhárman lókötők ✓), $Y$ igazat mond (csak ő lovag ✓).` },
    ],
    answer: `a) Igazságtáblázattal minden sorban I, I, H, H = A; b) „Van olyan valós x, amelyre x > 2, és (x² ≤ 4 vagy x³ ≤ 8).”; c) X lókötő, Y lovag, Z lókötő.`,
    scoring: [
      `a) 5 pont: 1 pont a 4 bemeneti sor felírásáért; 2 pont az $A \\oplus B$ oszlopért; 1 pont az $(A \\oplus B) \\oplus B$ oszlopért; 1 pont az $A$-val való egyezés kimondásáért.`,
      `b) 5 pont: 1 pont a kvantor helyes átfordításáért („van olyan valós $x$”); 2 pont az implikáció tagadásáért ($x > 2$ és nem a következmény); 1 pont a De Morgan-törvényért („és” → „vagy”); 1 pont az egyenlőtlenségek pontos tagadásáért ($> \\to \\le$).`,
      `c) 6 pont: 2 pont $X$ lókötő voltának és annak következményének (van legalább egy lovag) bizonyításáért; 2 pont az „$Y$ lókötő” eset ellentmondásra vezetéséért; 1 pont az $Y$ lovag, $Z$ lókötő következtetésért; 1 pont a teljes megoldás ellenőrzéséért.`,
    ],
  },
];
