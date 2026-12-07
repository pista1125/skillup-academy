import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  BijectionDiagram,
  CantorDiagonalGrid,
  CardinalityHierarchy,
  IntervalComplementLine,
  IntervalTypesLine,
  NumberLineIntervals,
  NumberSetsNested,
  SubsetDecisionTree,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 1.2 Számhalmazok, intervallumok, számosság – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const szamhalmazokTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `A számhalmazok, az intervallumok és a részhalmazok száma a középszintű érettségi **I. részének** állandó, biztos pontszerző feladatai, de a **II. részben** is megjelennek egyenlőtlenségek és értelmezési tartományok megoldáshalmazaként. A leggyakoribb vizsgakérdések: számok besorolása az $\\mathbb{N}, \\mathbb{Z}, \\mathbb{Q}, \\mathbb{R}$ halmazokba, két intervallum metszetének, uniójának vagy különbségének felírása (főleg a **végpontok** nyílt/zárt voltára figyelve!), a beleeső egész számok felsorolása, illetve egy $n$ elemű halmaz részhalmazainak száma ($2^n$).`,
    typicalTasks: [
      'Döntsd el a következő számokról, melyik tartozik a $\\mathbb{Z}$, a $\\mathbb{Q}$ vagy az irracionális számok halmazába: $-4$; $\\sqrt{9}$; $\\sqrt{12}$; $0{,}\\overline{3}$; $\\pi$!',
      'Adott $A = [-3; 4[$ és $B = ]1; 6]$. Határozd meg az $A \\cap B$, $A \\cup B$ és $A \\setminus B$ halmazokat, és add meg az $A \\cap B$ egész elemeit!',
      'Hány részhalmaza, illetve hány valódi részhalmaza van egy 6 elemű halmaznak?',
      'Add meg a $]-2; 5]$ intervallum $\\mathbb{R}$-re vonatkozó komplementerét!',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten az intervallumok gyakran **paraméteresen** vagy több halmazművelettel összekapcsolva jelennek meg (pl. mely $a$ értékekre tartalmaz a metszet pontosan három egész számot), a részhalmazoknál pedig a **bizonyítás** ($2^n$) és a feltételes / $k$-elemű részhalmazok száma ($\\binom{n}{k}$) is fontos. Külön emelt témakör a **végtelen halmazok számossága**: a bijekció (kölcsönösen egyértelmű megfeleltetés), a **megszámlálhatóan végtelen** halmaz fogalma, valamint a **racionális számok megszámlálhatóságának** szemléletes igazolása (Cantor-féle átlós bejárás) és a valós számok nem megszámlálhatósága.`,
    typicalTasks: [
      'Mely valós $a$ értékek esetén tartalmaz az $[a; a + 3[$ és $]1; 5]$ intervallumok metszete pontosan két egész számot?',
      'Egy 8 elemű halmaznak hány olyan részhalmaza van, amely legalább 2 elemű, és tartalmazza az $x$ elemet?',
      'Adj meg bijekciót $\\mathbb{N}$ és $\\mathbb{Z}$ között, illetve mutasd meg, hogy a $]0; 1[$ és $]2; 7[$ intervallumok egyenlő számosságúak!',
      'Magyarázd meg a Cantor-féle átlós bejárással, miért megszámlálhatóan végtelen $\\mathbb{Q}^+$!',
    ],
  },
  {
    type: 'text',
    body: `A matematikában szinte minden feladat egy **számhalmazon** játszódik: nem mindegy, hogy egy egyenlet megoldásait az egészek, a racionális számok vagy a valós számok között keressük. Ebben a leckében rendszerezzük az alapvető **számhalmazokat**, megtanuljuk a számegyenes összefüggő darabjainak (**intervallumok**) pontos jelölését és műveleteit, majd megvizsgáljuk a halmazok „méretét”, vagyis a **számosságot** – a véges halmazoktól egészen a végtelenek összehasonlításáig.`,
  },

  // ── 1. A számhalmazok rendszere ────────────────────────────
  { type: 'section', title: 'A számhalmazok rendszere' },
  {
    type: 'definition',
    term: 'Az alapvető számhalmazok',
    body: `- **Természetes számok ($\\mathbb{N}$):** a nemnegatív egész számok halmaza: $\\mathbb{N} = \\{0; 1; 2; 3; \\dots\\}$. *(A magyar középiskolai érettségi konvenció szerint $0 \\in \\mathbb{N}$! A pozitív egészeket $\\mathbb{Z}^+$ vagy $\\mathbb{N}^+$ jelöli: $\\{1; 2; 3; \\dots\\}$.)*
- **Egész számok ($\\mathbb{Z}$):** a természetes számok és ellentettjeik: $\\mathbb{Z} = \\{\\dots; -3; -2; -1; 0; 1; 2; 3; \\dots\\}$.
- **Racionális számok ($\\mathbb{Q}$):** minden olyan szám, amely felírható két egész szám hányadosaként:
$$
\\mathbb{Q} = \\left\\{\\frac{p}{q} \\;\\middle|\\; p \\in \\mathbb{Z},\\; q \\in \\mathbb{Z}^+\\right\\}.
$$
- **Irracionális számok ($\\mathbb{Q}^*$ vagy $\\mathbb{R} \\setminus \\mathbb{Q}$):** azok a valós számok, amelyek **nem** írhatók fel két egész szám hányadosaként (pl. $\\sqrt{2}, -\\sqrt{5}, \\pi, e$).
- **Valós számok ($\\mathbb{R}$):** a racionális és az irracionális számok egyesítése ($\\mathbb{R} = \\mathbb{Q} \\cup \\mathbb{Q}^*$, ahol $\\mathbb{Q} \\cap \\mathbb{Q}^* = \\emptyset$). A valós számok kölcsönösen egyértelműen megfeleltethetők a számegyenes pontjainak.`,
  },
  {
    type: 'figure',
    figure: <NumberSetsNested />,
    caption: 'A számhalmazok egymásba ágyazása: $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}$, mellette az irracionális számok ($\\mathbb{Q}^* = \\mathbb{R} \\setminus \\mathbb{Q}$).',
  },
  {
    type: 'rule',
    title: 'Tartalmazási lánc és előjeles jelölések',
    body: `Az alapvető számhalmazok szigorúan egymásba ágyazódnak:
$$
\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}.
$$
Minden természetes szám egész is, minden egész szám racionális is (mert $k = \\frac{k}{1}$), és minden racionális szám valós is.

Gyakori szűkítő jelölések:
- $\\mathbb{Z}^+,\\, \\mathbb{Q}^+,\\, \\mathbb{R}^+$: a **szigorúan pozitív** ($> 0$) elemek ($0$ nincs benne!).
- $\\mathbb{Z}^-,\\, \\mathbb{Q}^-,\\, \\mathbb{R}^-$: a **szigorúan negatív** ($< 0$) elemek ($0$ nincs benne!).
- $\\mathbb{R}_0^+$: a **nemnegatív** ($\\ge 0$) valós számok ($0$ benne van!).`,
  },
  {
    type: 'tip',
    title: 'Magyar érettségi konvenció: 0 ∈ ℕ',
    body: `Az érettségin a $0$ **természetes szám** ($0 \\in \\mathbb{N}$), viszont **nem pozitív** és **nem negatív** ($0 \\notin \\mathbb{Z}^+$, $0 \\notin \\mathbb{Z}^-$). Ha egy feladat „pozitív egész számokat” kér, az $1$-től indul; ha „természetes számokat”, akkor a $0$-t is bele kell számolni!`,
  },

  // ── 2. Racionális és irracionális számok ───────────────────
  { type: 'section', title: 'Racionális és irracionális számok' },
  {
    type: 'text',
    body: `Honnan tudjuk ránézésre egy tizedestörtről vagy gyökös kifejezésről, hogy **racionális** vagy **irracionális**? A kulcs a **tizedestört-alak**:
- Ha egy szám tizedestört-alakja **véges** (pl. $0{,}75 = \\frac{3}{4}$) vagy **végtelen szakaszos** (pl. $0{,}\\overline{3} = \\frac{1}{3}$, $0{,}1\\overline{6} = \\frac{1}{6}$), akkor **racionális**.
- Ha a tizedestört-alak **végtelen és nem szakaszos** (pl. $\\pi = 3{,}1415926\\dots$, vagy a szabályosan, de nem ismétlődően képzett $0{,}101001000100001\\dots$), akkor **irracionális**.`,
  },
  {
    type: 'rule',
    title: 'Tizedestört-kritérium és gyökös számok',
    body: `1. Egy valós szám **akkor és csak akkor racionális**, ha tizedestört-alakja véges vagy végtelen szakaszos.
2. Ha $n \\in \\mathbb{N}$ négyzetszám ($0, 1, 4, 9, 16, \\dots$), akkor $\\sqrt{n} \\in \\mathbb{N} \\subset \\mathbb{Q}$. Ha $n \\in \\mathbb{N}$ **nem** négyzetszám, akkor $\\sqrt{n}$ **irracionális** (pl. $\\sqrt{2}, \\sqrt{3}, \\sqrt{12}$).
3. Mindig **egyszerűsítsd** a kifejezést, mielőtt besorolod! Például:
   - $\\sqrt{9} = 3 \\in \\mathbb{N}$, $\\;\\frac{\\sqrt{8}}{\\sqrt{2}} = \\sqrt{4} = 2 \\in \\mathbb{N}$;
   - $\\sqrt{2} \\cdot \\sqrt{8} = \\sqrt{16} = 4 \\in \\mathbb{N}$;
   - $(\\sqrt{3} - 1)(\\sqrt{3} + 1) = 3 - 1 = 2 \\in \\mathbb{N}$.`,
  },
  {
    type: 'tip',
    title: 'Két irracionális szám összege vagy szorzata lehet racionális!',
    body: `Vigyázz a hamis általánosításra! Két racionális szám összege, különbsége, szorzata és (0-tól különböző osztóval) hányadosa **mindig racionális**. Két irracionális számnál ez **nem igaz**:
- $\\sqrt{2} + (-\\sqrt{2}) = 0 \\in \\mathbb{Q}$;
- $\\sqrt{2} \\cdot \\sqrt{2} = 2 \\in \\mathbb{Q}$.
Viszont egy **racionális** és egy **irracionális** szám összege mindig irracionális (pl. $3 + \\sqrt{2} \\in \\mathbb{Q}^*$), és egy nem nulla racionális meg egy irracionális szorzata is mindig irracionális.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Melyik állítás **IGAZ** a következő számhalmazokra?`,
        options: ['$0 \\notin \\mathbb{N}$', '$\\sqrt{16} \\in \\mathbb{Q}^*$', '$-\\frac{12}{4} \\in \\mathbb{Z}$'],
        correct: 2,
        feedback: `$-\\frac{12}{4} = -3$, ami egész szám ($-3 \\in \\mathbb{Z}$). A magyar érettségin $0 \\in \\mathbb{N}$, és $\\sqrt{16} = 4 \\in \\mathbb{N} \\subset \\mathbb{Q}$, tehát nem irracionális.`,
      },
      {
        question: `Melyik szám **irracionális** az alábbiak közül?`,
        options: ['$0{,}\\overline{7}$', '$\\sqrt{18} \\cdot \\sqrt{2}$', '$\\sqrt{12}$'],
        correct: 2,
        feedback: `$12$ nem négyzetszám, így $\\sqrt{12} = 2\\sqrt{3}$ irracionális. Ezzel szemben $0{,}\\overline{7} = \\frac{7}{9} \\in \\mathbb{Q}$ (végtelen szakaszos), és $\\sqrt{18} \\cdot \\sqrt{2} = \\sqrt{36} = 6 \\in \\mathbb{N} \\subset \\mathbb{Q}$.`,
      },
      {
        question: `Melyik a **legszűkebb** (legkisebb) olyan számhalmaz az $\\mathbb{N}, \\mathbb{Z}, \\mathbb{Q}, \\mathbb{R}$ közül, amelybe a $2 - \\sqrt{25}$ szám beletartozik?`,
        options: ['$\\mathbb{Z}$', '$\\mathbb{N}$', '$\\mathbb{Q}$'],
        correct: 0,
        feedback: `$2 - \\sqrt{25} = 2 - 5 = -3$. Mivel negatív egész, nem eleme $\\mathbb{N}$-nek, de eleme $\\mathbb{Z}$-nek (és így $\\mathbb{Q}$-nak és $\\mathbb{R}$-nek is). A legszűkebb ezek közül a $\\mathbb{Z}$.`,
      },
    ],
  },

  // ── 3. Intervallumok jelölése és ábrázolása ────────────────
  { type: 'section', title: 'Intervallumok jelölése és ábrázolása' },
  {
    type: 'definition',
    term: 'Intervallum',
    body: `Az **intervallum** a valós számok halmazának ($\\mathbb{R}$) olyan összefüggő részhalmaza, amely bármely két elemével együtt a köztük lévő **összes** valós számot is tartalmazza. Számegyenesen egy szakasznak, félegyenesnek vagy magának az egész egyenesnek felel meg.`,
  },
  {
    type: 'rule',
    title: 'Korlátos és végtelen intervallumok jelölése',
    body: `Legyen $a < b$ két valós szám. A szögletes zárójel iránya mutatja, hogy a végpont **beletartozik-e** az intervallumba:
- **Zárt intervallum:** $[a; b] = \\{x \\in \\mathbb{R} \\mid a \\le x \\le b\\}$ — mindkét végpont **benne van** (teli karika ●).
- **Nyílt intervallum:** $]a; b[ = \\{x \\in \\mathbb{R} \\mid a < x < b\\}$ — egyik végpont **sincs benne** (üres karika ○). *(Másik elterjedt jelölése: $(a; b)$.)*
- **Balról zárt, jobbról nyílt:** $[a; b[ = \\{x \\in \\mathbb{R} \\mid a \\le x < b\\}$ — $a$ benne van, $b$ nincs.
- **Balról nyílt, jobbról zárt:** $]a; b] = \\{x \\in \\mathbb{R} \\mid a < x \\le b\\}$ — $a$ nincs benne, $b$ benne van.
- **Végtelen intervallumok:**
  - $[a; \\infty[ = \\{x \\in \\mathbb{R} \\mid x \\ge a\\}$, $\\;]a; \\infty[ = \\{x \\in \\mathbb{R} \\mid x > a\\}$;
  - $]-\\infty; b] = \\{x \\in \\mathbb{R} \\mid x \\le b\\}$, $\\;]-\\infty; b[ = \\{x \\in \\mathbb{R} \\mid x < b\\}$;
  - $]-\\infty; \\infty[ = \\mathbb{R}$.`,
  },
  {
    type: 'figure',
    figure: <IntervalTypesLine />,
    caption: 'Az intervallumtípusok ábrázolása számegyenesen: teli karika = a végpont eleme a halmaznak, üres karika = nem eleme.',
  },
  {
    type: 'tip',
    title: 'A ∞ és −∞ oldalán MINDIG nyitott a zárójel!',
    body: `A $+\\infty$ és $-\\infty$ **nem valós számok**, csak azt jelzik, hogy az intervallum az adott irányban korlátlan. Ezért a végtelen felőli oldalon **soha** nem lehet befelé forduló (zárt) szögletes zárójel: mindig $]-\\infty; b]$ vagy $[a; \\infty[$ (illetve kerek zárójellel $(-\\infty; b]$). Figyelj arra is, hogy mindig a **kisebb** szám áll bal oldalon ($a < b$): a $[5; 2]$ írásmód hibás!`,
  },
  {
    type: 'text',
    body: `**Különleges esetek:** ha $a = b$, akkor a $[a; a] = \\{a\\}$ egyelemű halmazt ad, míg a $]a; a[$, $[a; a[$ és $]a; a]$ mind az **üres halmazt** ($\\emptyset$) jelentik, mert nincs olyan szám, amely egyszerre $a$-nál nagyobb és kisebb (vagy kisebb-egyenlő és szigorúan nagyobb).`,
  },

  // ── 4. Intervallumok metszete és uniója ────────────────────
  { type: 'section', title: 'Intervallumok metszete és uniója' },
  {
    type: 'text',
    body: `Intervallumoknál a halmazműveletek (metszet, unió, különbség, komplementer) a **számegyenesen** válnak azonnal átláthatóvá. Rajzold a két intervallumot **egymás fölé** egy közös számegyenesre, húzz függőleges szaggatott segédvonalakat a végpontoknál, és olvasd le az eredményt!`,
  },
  {
    type: 'rule',
    title: 'Metszet (∩) és unió (∪) intervallumokon',
    body: `- **Metszet ($A \\cap B$):** az a rész, ahol **mindkét** sáv jelen van (a közös átfedés).
  - Egy végpont akkor és csak akkor van benne $A \\cap B$-ben, ha **mindkét** halmazban benne van (teli + teli → teli; bármelyik üres → üres!).
  - Ha a két intervallum nem fedi át egymást, a metszetük $\\emptyset$ (üres halmaz). Ha csak egy közös végpontjuk van (pl. $[1; 3] \\cap [3; 5]$), a metszet egyelemű halmaz: $\\{3\\}$.
- **Unió ($A \\cup B$):** az a rész, ahol **legalább az egyik** sáv jelen van (az egyesítés).
  - Egy végpont akkor van benne $A \\cup B$-ben, ha **legalább az egyik** halmazban benne van (teli + üres → teli!).
  - Ha a két intervallum átfedi egymást vagy legalább egy közös végpontban „összeér” (pl. $[1; 3[ \\cup [3; 5] = [1; 5]$), az unió **egyetlen** intervallum. Ha különállóak (vagy egy pont hiányzik közöttük, pl. $[1; 3[ \\cup ]3; 5]$), az uniót uniójellel hagyjuk meg.`,
  },
  {
    type: 'figure',
    figure: (
      <NumberLineIntervals
        min={-4}
        max={7}
        tracks={[
          { label: 'A = [−3; 4[', tone: 'purple', segments: [{ from: -3, to: 4, leftClosed: true, rightClosed: false }] },
          { label: 'B = ]1; 6]', tone: 'indigo', segments: [{ from: 1, to: 6, leftClosed: false, rightClosed: true }] },
          { label: 'A ∩ B', tone: 'rose', segments: [{ from: 1, to: 4, leftClosed: false, rightClosed: false }] },
          { label: 'A ∪ B', tone: 'purple', segments: [{ from: -3, to: 6, leftClosed: true, rightClosed: true }] },
        ]}
        ariaLabel="Az A = [−3; 4[ és B = ]1; 6] intervallumok metszete ]1; 4[ és uniója [−3; 6] számegyenesen"
      />
    ),
    caption: 'Az $A = [-3; 4[$ és $B = ]1; 6]$ intervallumok metszete $A \\cap B = ]1; 4[$ (mindkét végpont nyílt), uniója $A \\cup B = [-3; 6]$ (mindkét végpont zárt).',
  },
  {
    type: 'tip',
    title: 'Egész számok egy intervallumban: ellenőrizd a végpontokat!',
    body: `Ha a feladat azt kérdezi, mely **egész számok** tartoznak például az $A \\cap B = ]1; 4[$ halmazba (vagyis $A \\cap B \\cap \\mathbb{Z}$), írd ki a végpontokat is és húzd át, ami üres karikás: az $1$ nincs benne, a $4$ nincs benne, tehát $A \\cap B \\cap \\mathbb{Z} = \\{2; 3\\}$ (2 db egész szám). Ha zárt lett volna ($[1; 4]$), akkor $\\{1; 2; 3; 4\\}$ (4 db).`,
  },

  // ── 5. Intervallumok különbsége és komplementere ───────────
  { type: 'section', title: 'Intervallumok különbsége és komplementere' },
  {
    type: 'rule',
    title: 'Különbség (A \\ B) és komplementer (Ā = ℝ \\ A)',
    body: `- **Különbség ($A \\setminus B$):** azok a számok, amelyek benne vannak $A$-ban, de **nincsenek benne** $B$-ben (az $A$ sávból „kiradírozzuk” a $B$ alatti részt).
  - **Végpont-szabály a kivonás határán:** ha egy határpontot a $B$ halmaz **tartalmaz** (teli karika $B$-ben), akkor a kivonással **kivesszük**, tehát $A \\setminus B$-ben **üres** lesz! Ha $B$ **nem tartalmazza** (üres karika $B$-ben), akkor benne **marad** $A \\setminus B$-ben (teli karika)!
- **Komplementer ($\\overline{A} = \\mathbb{R} \\setminus A$):** az egész valós számegyenesből kivonjuk $A$-t.
  - Minden végpont **átfordul**: teli karikából üres lesz, üresből teli!
  - Egy korlátos intervallum komplementere **két végtelen intervallum uniója**: például ha $A = [-1; 3[$, akkor $\\overline{A} = ]-\\infty; -1[ \\cup [3; \\infty[$.`,
  },
  {
    type: 'figure',
    figure: <IntervalComplementLine />,
    caption: 'Komplementernél minden végpont átfordul: a $-1$ benne volt $A$-ban, így $\\overline{A}$-ban már nincs; a $3$ nem volt benne $A$-ban, így $\\overline{A}$-ban már benne van.',
  },
  {
    type: 'tip',
    title: 'A „kivonásnál megfordul a zárójel” ellenőrzése',
    body: `Különbségnél ($A \\setminus B$) mindig kérdezd meg külön a belső határpontról: **„Benne van $A$-ban? Benne van $B$-ben?”**
Például $A = [-3; 4[$, $B = ]1; 6]$ esetén vizsgáljuk az $1$-et az $A \\setminus B$-ben:
- $1 \\in A$? **Igen** ($-3 \\le 1 < 4$).
- $1 \\in B$? **Nem** (mert $B$ balról nyílt $1$-nél!).
Tehát $1$ **benne marad** $A \\setminus B$-ben: $A \\setminus B = [-3; 1]$. Ez az a pont, ahol a legtöbb érettségi hiba születik!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Legyen $A = [-2; 5[$ és $B = ]0; 7]$. Mi az $A \\cap B$ metszet?`,
        options: ['$[0; 5]$', '$]0; 5[$', '$[-2; 7]$'],
        correct: 1,
        feedback: `A közös rész $0$ és $5$ között van. A $0$ nincs benne $B$-ben, az $5$ nincs benne $A$-ban, tehát egyik végpont sincs a metszetben: $A \\cap B = ]0; 5[$. A $[-2; 7]$ az unió lenne.`,
      },
      {
        question: `Ugyanarra az $A = [-2; 5[$ és $B = ]0; 7]$ párra mi az $A \\setminus B$ különbség?`,
        options: ['$[-2; 0]$', '$[-2; 0[$', '$[5; 7]$'],
        correct: 0,
        feedback: `Az $A$-ból levágjuk a $]0; 7]$ részt. Mivel $0 \\in A$, de $0 \\notin B$, a $0$ **benne marad** $A \\setminus B$-ben: $A \\setminus B = [-2; 0]$. A $[5; 7]$ a $B \\setminus A$ lenne.`,
      },
      {
        question: `Mi a $C = ]-\\infty; 2]$ intervallum $\\mathbb{R}$-re vonatkozó komplementere ($\\overline{C}$)?`,
        options: ['$[2; \\infty[$', '$]2; \\infty[$', '$]-\\infty; 2[$'],
        correct: 1,
        feedback: `$C$ a $2$-nél kisebb vagy egyenlő számok halmaza, így komplementere a $2$-nél **szigorúan nagyobb** számok halmaza: $\\overline{C} = ]2; \\infty[$. A $2$ benne volt $C$-ben, ezért $\\overline{C}$-ben nincs benne.`,
      },
    ],
  },

  // ── 6. Véges halmaz elemszáma és a részhalmazok száma ──────
  { type: 'section', title: 'Véges halmaz elemszáma és a részhalmazok száma' },
  {
    type: 'text',
    body: `Egy **véges halmaz** $A$ elemszámát $|A|$ jelöli (például ha $A = \\{2; 5; 7\\}$, akkor $|A| = 3$, az üres halmaz elemszáma $|\\emptyset| = 0$). Egy halmaznak minden olyan $R$ halmaz **részhalmaza** ($R \\subseteq A$), amelynek minden eleme eleme $A$-nak is. Fontos két szélső eset:
- az **üres halmaz** ($\\emptyset$) minden halmaznak részhalmaza;
- **minden halmaz** önmagának is részhalmaza ($A \\subseteq A$).

Ha $R \\subseteq A$, de $R \\neq A$, akkor $R$-et **valódi részhalmaznak** nevezzük ($R \\subset A$).`,
  },
  {
    type: 'rule',
    title: 'Egy n elemű halmaz részhalmazainak száma',
    body: `Egy $n$ elemű véges halmaznak ($n \\in \\mathbb{N}$) összesen
$$
2^n
$$
darab részhalmaza van. Ezek közül:
- **valódi részhalmazok** száma (magát $A$-t kivéve): $2^n - 1$;
- **nemüres részhalmazok** száma ($\\emptyset$-t kivéve): $2^n - 1$;
- **nemüres valódi részhalmazok** száma ($\\emptyset$-t és $A$-t is kivéve): $2^n - 2$ (ha $n \\ge 1$).`,
  },
  {
    type: 'figure',
    figure: <SubsetDecisionTree />,
    caption: 'Egy 3 elemű halmaz ($\\{a, b, c\\}$) minden eleméről egymástól függetlenül 2-féleképpen dönthetünk („benne van” vagy „nincs benne”), így $2 \\cdot 2 \\cdot 2 = 2^3 = 8$ részhalmaz keletkezik.',
  },
  {
    type: 'text',
    body: `**Miért működik a $2^n$ képlet?** A fenti döntési fa azonnal megmutatja a kombinatorikai magyarázatot: egy $n$ elemű halmaz minden egyes elemére külön-külön el kell döntenünk, hogy **beletesszük-e** a készülő részhalmazba, vagy **kihagyjuk**. Ez elemenként $2$ független választás, tehát $n$ elem esetén a szorzási szabály szerint $2 \\cdot 2 \\cdot \\ldots \\cdot 2 = 2^n$ különböző részhalmazt kapunk. Még $n = 0$-ra is igaz: az üres halmaznak $2^0 = 1$ részhalmaza van (önmaga, az $\\emptyset$).`,
  },
  {
    type: 'tip',
    title: 'Ne keverd össze a 2ⁿ és az n² képletet!',
    body: `Gyakori hiba, hogy egy 5 elemű halmaz részhalmazainak számát $5^2 = 25$-nek írják $2^5 = 32$ helyett! Mindig gondolj a döntési fára: minden elemhez **2** döntés (igen/nem) tartozik, tehát a **2 az alap**, az elemszám $n$ a **kitevő** ($2^n$). Ha egy elemről előre meg van mondva, hogy *kötelezően benne van* (vagy *tilos beletenni*), akkor arról nem döntünk — már csak a maradék $n - 1$ elemről döntünk, így $2^{n-1}$ lehetőség marad.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Hány részhalmaza van a $H = \\{1; 3; 5; 7; 9\\}$ halmaznak?`,
        options: ['$25$', '$32$', '$10$'],
        correct: 1,
        feedback: `$|H| = 5$, tehát a részhalmazok száma $2^5 = 32$. A $25$ az $5^2$ (felcserélt alap és kitevő), a $10$ pedig $2 \\cdot 5$.`,
      },
      {
        question: `Hány olyan részhalmaza van egy 6 elemű halmaznak, amely **nem üres** és **valódi** részhalmaz?`,
        options: ['$64$', '$63$', '$62$'],
        correct: 2,
        feedback: `Összesen $2^6 = 64$ részhalmaz van. Ebből elhagyjuk az üres halmazt ($\\emptyset$) és magát a 6 elemű halmazt is, így $64 - 2 = 62$ marad.`,
      },
      {
        question: `Egy halmaznak pontosan $128$ részhalmaza van. Hány elemű a halmaz?`,
        options: ['$6$', '$7$', '$8$'],
        correct: 1,
        feedback: `$2^n = 128 = 2^7$, tehát $n = 7$. (Érdemes fejből tudni a 2-hatványokat $2^{10} = 1024$-ig!)`,
      },
    ],
  },

  // ── 7. EMELT: A 2ⁿ képlet bizonyítása és a k-elemű részhalmazok
  { type: 'section', title: 'A 2ⁿ képlet bizonyítása és a k-elemű részhalmazok', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Emelt szinten (főleg szóbelin és bizonyítási feladatokban) nem elég a $2^n$ képletet alkalmazni: két klasszikus bizonyítását is érdemes ismerni, és kapcsolni kell a **binomiális együtthatókhoz**.

1. **Kombinatorikai (szorzási szabályos) bizonyítás:** soroljuk fel a halmaz elemeit $a_1, a_2, \\dots, a_n$ sorrendben. Minden részhalmaz egyértelműen kódolható egy $n$ hosszúságú $0$-$1$ sorozattal (karakterisztikus sorozat), ahol az $i$-edik helyen $1$ áll, ha $a_i$ benne van a részhalmazban, és $0$, ha nincs. Mivel minden helyre $2$-féle számjegy írható, összesen $2^n$ ilyen sorozat (és így $2^n$ részhalmaz) létezik.
2. **Teljes indukciós bizonyítás:**
   - *Alapeset ($n = 0$):* $\\emptyset$-nek $1 = 2^0$ részhalmaza van ✓.
   - *Indukciós lépés:* tegyük fel, hogy egy $n$ elemű halmaznak $2^n$ részhalmaza van. Ha hozzáveszünk egy új $(n+1)$-edik elemet ($x$-et), akkor az új halmaz részhalmazai két diszjunkt csoportra oszlanak: azokra, amelyek **nem tartalmazzák** $x$-et (ezek pontosan a régi $n$ elemű halmaz részhalmazai: $2^n$ db), és azokra, amelyek **tartalmazzák** $x$-et (ezek mindegyike egy régi részhalmazból keletkezik $x$ hozzáadásával: szintén $2^n$ db). Összesen $2^n + 2^n = 2 \\cdot 2^n = 2^{n+1}$ részhalmaz van. $\\blacksquare$`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'k-elemű részhalmazok és a binomiális összeg',
    body: `Egy $n$ elemű halmaz **$k$-elemű részhalmazainak** száma $\\binom{n}{k}$ ($0 \\le k \\le n$). Mivel minden részhalmaznak valamilyen $k \\in \\{0; 1; \\dots; n\\}$ elemszáma van, az összes részhalmaz száma:
$$
\\binom{n}{0} + \\binom{n}{1} + \\binom{n}{2} + \\dots + \\binom{n}{n} = 2^n.
$$
Emellett egy nemüres ($n \\ge 1$) halmaznak **ugyanannyi páros** elemszámú részhalmaza van, mint **páratlan** elemszámú: mindkettőből $2^{n-1}$ darab!`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Komplementer számolás „legalább k elemű” feladatoknál',
    body: `Ha egy $n$ elemű halmaz **legalább 2 elemű** részhalmazainak számát kérdezik, ne add össze $\\binom{n}{2} + \\binom{n}{3} + \\dots + \\binom{n}{n}$-t! Vond ki az összesből ($2^n$) a $0$- és $1$-eleműeket:
$$
2^n - \\binom{n}{0} - \\binom{n}{1} = 2^n - 1 - n.
$$
Például $n = 8$ esetén ez azonnal $256 - 1 - 8 = 247$.`,
  },

  // ── 8. EMELT: Véges és végtelen halmazok, bijekció ─────────
  { type: 'section', title: 'Véges és végtelen halmazok, bijekció', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Két véges halmazról egyszerűen eldöntjük, melyikben van „több” elem: megszámoljuk őket. De hogyan hasonlítsunk össze két **végtelen** halmazt (például $\\mathbb{N}$-et és $\\mathbb{Z}$-t, vagy $\\mathbb{N}$-et és a páros számok $2\\mathbb{N}$ halmazát)? Georg Cantor zseniális ötlete a **párba állítás** volt: akkor van két halmazban „ugyanannyi” elem, ha minden elemük kölcsönösen egyértelműen párba állítható egymással, maradék nélkül.`,
  },
  {
    type: 'definition',
    levels: EMELT,
    term: 'Bijekció és egyenlő számosság',
    body: `Két halmaz ($A$ és $B$) között **bijekció** (kölcsönösen egyértelmű megfeleltetés) egy olyan $f: A \\to B$ függvény, amely:
1. **injektív (kölcsönösen egyértelmű / egy-egy értelmű):** különböző $A$-beli elemekhez különböző $B$-beli elemeket rendel ($a_1 \\neq a_2 \\Rightarrow f(a_1) \\neq f(a_2)$);
2. **szürjektív (ráképező):** minden $B$-beli elem előáll legalább egy $A$-beli elem képeként (vagyis $B$-ben senki sem marad pár nélkül).

Az $A$ és $B$ halmaz **egyenlő számosságú** ($|A| = |B|$), ha létezik közöttük bijekció.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <BijectionDiagram mode="N-to-Z" />,
    caption: 'Bijekció $\\mathbb{N}$ és $\\mathbb{Z}$ között: a természetes számok felváltva járják be a pozitív és negatív egészeket, így $|\\mathbb{N}| = |\\mathbb{Z}|$.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A végtelen halmazok legmeglepőbb tulajdonsága',
    body: `Egy véges halmaz **soha** nem lehet egyenlő számosságú egyetlen valódi részhalmazával sem (egy 5 elemű halmazt nem lehet párba állítani egy 4 eleművel). Ezzel szemben **minden végtelen halmaz** egyenlő számosságú valamely valódi részhalmazával!
- Példa 1: $\\mathbb{N}$ és a páros természetes számok ($2\\mathbb{N} = \\{0; 2; 4; \\dots\\}$) egyenlő számosságúak az $f(n) = 2n$ bijekcióval, pedig $2\\mathbb{N} \\subset \\mathbb{N}$!
- Példa 2: $\\mathbb{N}$ és $\\mathbb{Z}$ is egyenlő számosságúak (lásd a fenti ábrát), pedig $\\mathbb{N} \\subset \\mathbb{Z}$!
- Példa 3: A $]0; 1[$ és $]0; 5[$ intervallumok is egyenlő számosságúak az $f(x) = 5x$ bijekcióval — a **hossz** és a **számosság** két különböző fogalom!`,
  },

  // ── 9. EMELT: Megszámlálhatóan végtelen halmazok és ℚ ──────
  { type: 'section', title: 'Megszámlálhatóan végtelen halmazok és ℚ megszámlálhatósága', levels: EMELT },
  {
    type: 'definition',
    levels: EMELT,
    term: 'Megszámlálhatóan végtelen halmaz',
    body: `Egy $A$ halmazt **megszámlálhatóan végtelennek** nevezünk, ha egyenlő számosságú a természetes számok halmazával ($|A| = |\\mathbb{N}|$). Ez szemléletesen azt jelenti, hogy $A$ elemei **sorszámozhatók** — felírhatók egy végtelen sorozatként ($a_0, a_1, a_2, \\dots$) úgy, hogy a halmaz **minden egyes** eleme pontosan egyszer szerepeljen a listában.`,
  },
  {
    type: 'text',
    levels: EMELT,
    body: `A természetes számok ($\\mathbb{N}$), a páros számok ($2\\mathbb{N}$), a prímszámok és az egész számok ($\\mathbb{Z}$) mind megszámlálhatóan végtelenek. Elsőre hihetetlennek tűnik, de a **racionális számok halmaza ($\\mathbb{Q}$) is megszámlálhatóan végtelen** — pedig bármely két racionális szám között végtelen sok másik racionális szám van!

**Szemléletes igazolás (Cantor-féle átlós bejárás):**
1. Először a **pozitív racionális számokat** ($\\mathbb{Q}^+$) rendezzük végtelen táblázatba: a $p$-edik sor $q$-adik oszlopába írjuk a $\\frac{p}{q}$ törtet ($p, q \\in \\mathbb{Z}^+$). Ebben a táblázatban minden pozitív racionális szám szerepel (sőt végtelenszer, pl. $\\frac{1}{2} = \\frac{2}{4} = \\frac{3}{6}$).
2. Ha soronként haladnánk, sosem jutnánk el a 2. sorhoz, mert az 1. sor végtelen. Ehelyett **átlósan** (cikkcakkban) járjuk be a rácsot, a $p + q$ összeg növekvő sorrendjében!
3. Amikor olyan törthöz érünk, amelynek értéke már szerepelt korábban (azaz $\\text{lnko}(p, q) > 1$, egyszerűsíthető), azt **átugrjuk**. Így minden pozitív racionális szám véges sok lépésen belül pontosan egyszer sorra kerül:
$$
\\frac{1}{1},\\; \\frac{1}{2},\\; \\frac{2}{1},\\; \\frac{3}{1},\\; \\frac{1}{3},\\; \\frac{1}{4},\\; \\frac{2}{3},\\; \\frac{3}{2},\\; \\frac{4}{1},\\; \\dots
$$
4. Végül az **egész $\\mathbb{Q}$** felsorolásához a $0$-val kezdünk, majd felváltva írjuk a pozitív és a negatív racionális számokat ($0,\\; r_1,\\; -r_1,\\; r_2,\\; -r_2,\\; \\dots$). Ezzel $\\mathbb{Q}$ elemeit maradéktalanul megsorszámoztuk!`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <CantorDiagonalGrid />,
    caption: 'A pozitív racionális számok Cantor-féle átlós bejárása: az egyszerűsíthető (már szerepelt) törteket átugorva minden pozitív racionális szám pontosan egy sorszámot kap.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Megszámlálható halmazok alaptulajdonságai',
    body: `- Megszámlálhatóan végtelen halmaz minden végtelen részhalmaza is megszámlálhatóan végtelen (a megszámlálható végtelen a **legkisebb** végtelen számosság!).
- Véges sok (sőt megszámlálhatóan végtelen sok) megszámlálható halmaz uniója is megszámlálható.
- Ezért $|\\mathbb{N}| = |\\mathbb{Z}| = |\\mathbb{Q}|$ (ezt a számosságot $\\aleph_0$-lal, „alef-nullal” szokás jelölni).`,
  },

  // ── 10. EMELT: Nem megszámlálható halmazok: ℝ számossága ───
  { type: 'section', title: 'Nem megszámlálható halmazok: ℝ számossága', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Adódik a kérdés: **minden** végtelen halmaz megszámlálható? A válasz: **NEM!** Georg Cantor 1874-ben bebizonyította, hogy a valós számok halmaza ($\\mathbb{R}$), sőt már a $]0; 1[$ intervallum sem sorszámozható fel — vagyis **nem megszámlálható** (számossága szigorúan nagyobb, mint $\\mathbb{N}$-é: $|\\mathbb{N}| < |\\mathbb{R}|$).

**A Cantor-féle átlós bizonyítás ötlete ($]0; 1[$ nem megszámlálható):**
Tegyük fel indirekt, hogy a $]0; 1[$ intervallum összes valós száma felsorolható egy végtelen listában ($x_1, x_2, x_3, \\dots$), tizedestört-alakban. Készítsünk egy új $y \\in ]0; 1[$ számot úgy, hogy $y$ $k$-adik tizedesjegye **különbözzön** $x_k$ $k$-adik tizedesjegyétől (pl. ha $x_k$ $k$-adik jegye $5$, legyen $y$-é $6$, egyébként $5$ — így a $0$-s és $9$-es periódusos kétértelműséget is elkerüljük!).
Ekkor $y$ az 1. számjegyben eltér $x_1$-től, a 2.-ban $x_2$-től, általában a $k$-adikban $x_k$-tól — vagyis **$y$ egyetlen elemével sem egyezhet meg a listának**! Ez ellentmondás, tehát $]0; 1[$ nem sorolható fel.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <CardinalityHierarchy />,
    caption: 'A halmazok számosságának három fő szintje az érettségin: véges, megszámlálhatóan végtelen ($|\\mathbb{N}|$) és nem megszámlálható ($|\\mathbb{R}|$, kontinuum).',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Kontinuum számosságú halmazok',
    body: `- Bármely $]a; b[$ vagy $[a; b]$ ($a < b$) intervallum, maga $\\mathbb{R}$, sőt az **irracionális számok** $\\mathbb{Q}^* = \\mathbb{R} \\setminus \\mathbb{Q}$ halmaza is **nem megszámlálható** (kontinuum számosságú: $|\\mathbb{R}| = |]0; 1[| = |[a; b]| = |\\mathbb{Q}^*|$).
- Miért nem megszámlálható $\\mathbb{Q}^*$? Mert ha $\\mathbb{Q}^*$ megszámlálható lenne, akkor $\\mathbb{R} = \\mathbb{Q} \\cup \\mathbb{Q}^*$ két megszámlálható halmaz uniójaként maga is megszámlálható lenne — ami ellentmondás! (Szemléletesen: a valós számok között „sokkal több” az irracionális, mint a racionális.)`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Hogyan adj meg bijekciót két nyílt intervallum között?',
    body: `Ha $]a; b[$ és $]c; d[$ ($a < b$, $c < d$) között kell bijekciót konstruálnod, a legegyszerűbb a **lineáris függvény**, amely $a$-t $c$-be, $b$-t $d$-be viszi:
$$
f(x) = c + \\frac{d - c}{b - a}(x - a).
$$
Például $]0; 1[ \\to ]2; 7[$ esetén: $f(x) = 2 + 5x$. Ez szigorúan monoton, ezért injektív, és a képhalmaza pontosan $]2; 7[$, tehát bijekció!`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Melyik halmaz **NEM** megszámlálhatóan végtelen?`,
        levels: EMELT,
        options: ['$\\mathbb{Q} \\cap [0; 1]$', '$\\mathbb{Z} \\setminus \\mathbb{N}$', '$]0; 0{,}01[$'],
        correct: 2,
        feedback: `Minden nemelfajuló intervallum — bármilyen rövid is — kontinuum számosságú, azaz **nem megszámlálható**. Ezzel szemben $\\mathbb{Q} \\cap [0; 1]$ a megszámlálható $\\mathbb{Q}$ végtelen részhalmaza, $\\mathbb{Z} \\setminus \\mathbb{N} = \\{-1; -2; -3; \\dots\\}$ pedig a negatív egészek halmaza; mindkettő megszámlálhatóan végtelen.`,
      },
      {
        question: `Melyik függvény ad bijekciót $\\mathbb{N} = \\{0; 1; 2; \\dots\\}$ és a pozitív páratlan egészek $\\{1; 3; 5; \\dots\\}$ halmaza között?`,
        levels: EMELT,
        options: ['$f(n) = 2n - 1$', '$f(n) = 2n + 1$', '$f(n) = 2n$'],
        correct: 1,
        feedback: `Mivel $0 \\in \\mathbb{N}$, az $f(n) = 2n + 1$ képlet $n = 0$-ra $1$-et, $n = 1$-re $3$-at, $n = 2$-re $5$-öt ad — pontosan a pozitív páratlan egészeket! A $2n - 1$ a $0$-ra $-1$-et adna, ami nem pozitív.`,
      },
      {
        question: `Egy 7 elemű halmaznak hány **páros** elemszámú részhalmaza van?`,
        levels: EMELT,
        options: ['$64$', '$63$', '$32$'],
        correct: 0,
        feedback: `Minden $n \\ge 1$ elemű halmaz részhalmazainak pontosan a fele páros elemszámú (beleértve a 0-elemű $\\emptyset$-t is!): $2^{7-1} = 2^6 = 64$. Ellenőrzés: $\\binom{7}{0} + \\binom{7}{2} + \\binom{7}{4} + \\binom{7}{6} = 1 + 21 + 35 + 7 = 64$.`,
      },
      {
        question: `Igaz-e, hogy $|\\mathbb{Q}| < |\\mathbb{Q}^*|$ (vagyis az irracionális számok számossága nagyobb, mint a racionálisoké)?`,
        levels: EMELT,
        options: ['Hamis, mert mindkettő végtelen, így egyenlők.', 'Igaz, mert $\\mathbb{Q}$ megszámlálható, $\\mathbb{Q}^*$ pedig nem megszámlálható.', 'Hamis, mert $\\mathbb{Q}$ sűrű $\\mathbb{R}$-ben.'],
        correct: 1,
        feedback: `$\\mathbb{Q}$ megszámlálhatóan végtelen ($|\\mathbb{Q}| = |\\mathbb{N}|$), míg $\\mathbb{Q}^* = \\mathbb{R} \\setminus \\mathbb{Q}$ nem megszámlálható ($|\\mathbb{Q}^*| = |\\mathbb{R}| > |\\mathbb{N}|$). A végtelenek között létezik szigorú nagyságrend!`,
      },
    ],
  },

  // ── Összefoglaló ───────────────────────────────────────────
  {
    type: 'summary',
    items: [
      `**Számhalmazok:** $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}$, továbbá $\\mathbb{Q}^* = \\mathbb{R} \\setminus \\mathbb{Q}$ (irracionálisok). Magyar konvenció szerint $0 \\in \\mathbb{N}$, de $0 \\notin \\mathbb{Z}^+$ és $0 \\notin \\mathbb{Z}^-$.`,
      `**Racionális vs. irracionális:** racionális $\\Leftrightarrow$ véges vagy végtelen szakaszos tizedestört (két egész hányadosa). Besorolás előtt mindig egyszerűsíts (pl. $\\sqrt{9} = 3 \\in \\mathbb{N}$)!`,
      `**Intervallumok:** $[a; b]$ zárt (●), $]a; b[$ nyílt (○), $[a; b[$ és $]a; b]$ félig nyílt. A $\\infty$ és $-\\infty$ felől mindig nyílt a zárójel.`,
      `**Metszet és unió:** $A \\cap B$-ben egy végpont csak akkor zárt, ha **mindkettőben** benne van; $A \\cup B$-ben már akkor is, ha **legalább az egyikben**.`,
      `**Különbség és komplementer:** $A \\setminus B$-nél a kivont halmaz ($B$) belső végpontja **megfordul** (ha $B$-ben teli, kivonás után üres; ha $B$-ben üres, megmarad telinek). $\\overline{A} = \\mathbb{R} \\setminus A$-nál minden végpont átfordul.`,
      `**Részhalmazok száma:** egy $n$ elemű halmaznak $2^n$ részhalmaza, $2^n - 1$ valódi (illetve nemüres) részhalmaza, és $2^n - 2$ nemüres valódi részhalmaza van ($n \\ge 1$).`,
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      `**Bizonyítás és $k$-elemű részhalmazok:** a $2^n$ képlet kombinatorikailag ($0$-$1$ kódolás) és teljes indukcióval is bizonyítható; $\\sum_{k=0}^{n} \\binom{n}{k} = 2^n$, a páros és páratlan elemszámú részhalmazok száma egyaránt $2^{n-1}$.`,
      `**Bijekció és számosság:** $|A| = |B|$, ha létezik köztük kölcsönösen egyértelmű megfeleltetés (injektív + szürjektív). Végtelen halmaz egyenlő számosságú lehet valódi részhalmazával (pl. $|\\mathbb{N}| = |2\\mathbb{N}| = |\\mathbb{Z}|$).`,
      `**Megszámlálhatóan végtelen:** $|A| = |\\mathbb{N}|$ (sorszámozható). $\\mathbb{N}, \\mathbb{Z}, \\mathbb{Q}$ mind megszámlálhatóan végtelenek ($\\mathbb{Q}^+$ a Cantor-féle átlós bejárással).`,
      `**Nem megszámlálható (kontinuum):** $|\\mathbb{N}| < |\\mathbb{R}| = |]0; 1[| = |[a; b]| = |\\mathbb{Q}^*|$ (Cantor-féle átlós bizonyítás). Két nyílt intervallum között $f(x) = c + \\frac{d-c}{b-a}(x - a)$ bijekció.`,
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Lépésenként megoldott példák számhalmazokra, intervallumműveletekre, részhalmazokra és emelt szintű számossági kérdésekre, tipikus hibákkal és OH-pontozású érettségi feladatokkal.`,
  },
];
