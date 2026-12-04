import type { ExamType, LessonBlock } from '../../../types';
import { GcdLcmExponentTable, PrimeVennDiagram, SimultaneousTimeline, TilingGridFigure } from './figures';

// Szintek (ez az altéma a 6. és a 8. osztályos felvételin szerepel)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_HATODIK = [
  `**LNKO (legnagyobb közös osztó):** a közös osztók közül a legnagyobb; **minden közös osztó osztója az LNKO-nak**. Soha nem nagyobb a kisebbik számnál.`,
  `**LKKT (legkisebb közös többszörös):** a pozitív közös többszörösök közül a legkisebb; **minden közös többszörös többszöröse az LKKT-nak**. Soha nem kisebb a nagyobbik számnál.`,
  `**Prímtényezős felbontással:** az **LNKO**-hoz a **közös** prímtényezőket vesszük a **kisebb** kitevővel (Venn-diagram metszete); az **LKKT**-hoz **minden** előforduló prímtényezőt a **nagyobb** kitevővel (Venn-diagram uniója).`,
  `**Relatív prímek:** ha $\\text{LNKO}(a; b) = 1$, akkor $\\text{LKKT}(a; b) = a \\cdot b$. Ha $a$ osztója $b$-nek, akkor $\\text{LNKO}(a; b) = a$ és $\\text{LKKT}(a; b) = b$.`,
  `**Törtek és szöveges feladatok:** törtek egyszerűsítéséhez **LNKO**, közös nevezőhöz **LKKT** kell; egyenlő részekre osztásnál **LNKO**, egyidejű ismétlődésnél **LKKT** a megoldás kulcsa.`,
];

const SUMMARY_NYOLCADIK = [
  ...SUMMARY_HATODIK,
  `**Szorzattétel (csak 2 számra!):** $\\text{LNKO}(a; b) \\cdot \\text{LKKT}(a; b) = a \\cdot b$. Három számra ez az összefüggés **nem** igaz!`,
  `**Három szám és maradékos LKKT:** három számnál ugyanúgy a kisebb (LNKO) és a nagyobb (LKKT) kitevők döntenek; ha egy szám $a$-val, $b$-vel, $c$-vel osztva is $r$ maradékot ad ($r < \\min(a,b,c)$), akkor a szám $\\text{LKKT}(a; b; c) \\cdot k + r$ alakú.`,
];

/**
 * 3.8 Legnagyobb közös osztó és legkisebb közös többszörös – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const lnkoLkktTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: HATODIK,
    body: `Két számról gyakran szeretnénk tudni, mi a **legnagyobb közös osztójuk** (például ha csomagokat akarunk igazságosan szétosztani, vagy egy törtet legegyszerűbb alakra hozunk), illetve mi a **legkisebb közös többszörösük** (például ha közös nevezőt keresünk, vagy két busz egyszerre induló járatait vizsgáljuk). Ebben a leckében megtanulod mindkettő meghatározását felsorolással és prímtényezős felbontással is.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin az **LNKO** és az **LKKT** egyszerre jelenik meg technikai számolásokban (három szám hatványalakja, szorzattétel ismeretlen számmal, törtek közös nevezője) és gondolkodtató szöveges feladatokban (téglalap csempézése minimális csempével, egyszerre találkozó járatok, közös maradékot adó számok). A gyors és hibamentes munkához itt a prímtényezős (kanonikus) szemlélet a leghatékonyabb eszköz.`,
  },

  // ── 1. Közös osztók és a legnagyobb közös osztó (LNKO) ──────
  { type: 'section', title: 'Közös osztók és a legnagyobb közös osztó (LNKO)' },
  {
    type: 'definition',
    term: 'Közös osztó és legnagyobb közös osztó',
    body: `Egy szám két (vagy több) adott egész szám **közös osztója**, ha mindegyik adott számot maradék nélkül osztja. A közös osztók közül a legnagyobbat **legnagyobb közös osztónak** nevezzük, jele: $\\text{LNKO}(a; b)$ vagy $(a; b)$.

*Példa:* a **24** és a **36** pozitív osztói:
- **24 osztói:** $1, 2, 3, 4, 6, 8, 12, 24$
- **36 osztói:** $1, 2, 3, 4, 6, 9, 12, 18, 36$
- **Közös osztók:** $1, 2, 3, 4, 6, 12$
- **Legnagyobb közös osztó:** $\\text{LNKO}(24; 36) = 12$.`,
  },
  {
    type: 'rule',
    title: 'Fontos tulajdonság: a közös osztók az LNKO osztói',
    body: `1. Két pozitív egész szám **összes közös osztója** pontosan megegyezik az $\\text{LNKO}$-juk osztóival! (A 24 és 36 közös osztói: $1, 2, 3, 4, 6, 12$ — pontosan a 12 osztói.)
2. Az LNKO **soha nem lehet nagyobb** a legkisebb megadott számnál: $\\text{LNKO}(a; b) \\le \\min(a, b)$.
3. Az $1$ minden egész számnak osztója, így két pozitív egész számnak **mindig van** közös osztója, tehát az LNKO legalább $1$.`,
  },

  // ── 2. Közös többszörösök és a legkisebb közös többszörös (LKKT) ──
  { type: 'section', title: 'Közös többszörösök és a legkisebb közös többszörös (LKKT)' },
  {
    type: 'definition',
    term: 'Közös többszörös és legkisebb közös többszörös',
    body: `Egy szám két (vagy több) adott pozitív egész szám **közös többszöröse**, ha mindegyik adott számnak többszöröse (vagyis mindegyikkel maradék nélkül osztható). A **pozitív** közös többszörösök közül a legkisebbet **legkisebb közös többszörösnek** nevezzük, jele: $\\text{LKKT}(a; b)$ vagy $[a; b]$.

*Példa:* a **6** és a **8** pozitív többszörösei:
- **6 többszörösei:** $6, 12, 18, \\mathbf{24}, 30, 36, 42, \\mathbf{48}, \\dots$
- **8 többszörösei:** $8, 16, \\mathbf{24}, 32, 40, \\mathbf{48}, \\dots$
- **Közös többszörösök:** $24, 48, 72, 96, \\dots$
- **Legkisebb közös többszörös:** $\\text{LKKT}(6; 8) = 24$.`,
  },
  {
    type: 'rule',
    title: 'Fontos tulajdonság: a közös többszörösök az LKKT többszörösei',
    body: `1. Minden közös többszörös pontosan az **LKKT valamelyik többszöröse**! Ezért ha az összes közös többszöröst keressük pl. 100-ig, elég az $\\text{LKKT} = 24$ többszöröseit felírni: $24, 48, 72, 96$.
2. Az LKKT **soha nem lehet kisebb** a legnagyobb megadott számnál: $\\text{LKKT}(a; b) \\ge \\max(a, b)$.
3. Mindig van végtelen sok közös többszörös, mert az $a \\cdot b$ szorzat biztosan közös többszörös (de nem feltétlenül a legkisebb!).`,
  },
  {
    type: 'mistake',
    title: 'Az LNKO és az LKKT összekeverése',
    wrong: `„A 6 és a 8 legnagyobb közös osztója 24, a legkisebb közös többszöröse pedig 2.”`,
    why: `A **névben lévő** „legnagyobb” és „legkisebb” jelző könnyen megtéveszt: az **osztó** mindig $\\le$ a számoknál (kisebb vagy egyenlő), a **többszörös** pedig $\\ge$ a számoknál (nagyobb vagy egyenlő)!`,
    right: `$\\text{LNKO}(6; 8) = 2$ (kicsi, mert mindkettőt osztja), $\\text{LKKT}(6; 8) = 24$ (nagy, mert mindkettővel osztható).`,
  },

  // ── 3. LNKO és LKKT prímtényezős felbontással ────────────────
  { type: 'section', title: 'LNKO és LKKT prímtényezős felbontással' },
  {
    type: 'text',
    body: `Nagyobb számoknál az összes osztó vagy többszörös felsorolása lassú és könnyű kihagyni valamit. Sokkal gyorsabb és biztosabb módszer a **prímtényezős felbontás** — ezt vizuálisan egy **Venn-diagrammal** vagy **prímhatvány-táblázattal** is követhetjük.`,
  },
  {
    type: 'figure',
    figure: (
      <PrimeVennDiagram
        labelA="24 = 2·2·2·3"
        labelB="30 = 2·3·5"
        leftOnly={['2', '2']}
        common={['2', '3']}
        rightOnly={['5']}
        gcdLabel="LNKO = 2 · 3 = 6"
        lcmLabel="LKKT = 2·2·2·3·5 = 120"
      />
    ),
    caption: 'A 24 és a 30 prímtényezői Venn-diagramon: a metszet szorzata az LNKO, az összes bennük lévő tényező szorzata az LKKT.',
  },
  {
    type: 'rule',
    title: 'Az LNKO és LKKT meghatározása kanonikus (hatvány) alakból',
    body: `Írjuk fel a számokat prímtényezős hatványalakban!
- **LNKO:** csak a **mindegyik számban előforduló (közös)** prímtényezőket szorozzuk össze, mindegyiket a **legkisebb** előforduló kitevővel. *(Ha nincs közös prímtényező, az LNKO = 1.)*
- **LKKT:** az **összes előforduló** prímtényezőt szorozzuk össze, mindegyiket a **legnagyobb** előforduló kitevővel.`,
  },
  {
    type: 'figure',
    figure: (
      <GcdLcmExponentTable
        primes={['2', '3', '5']}
        rows={[
          { label: '72', powers: ['2³', '3²', '—'] },
          { label: '60', powers: ['2²', '3¹', '5¹'] },
        ]}
        gcdPowers={['2²', '3¹', '—']}
        lcmPowers={['2³', '3²', '5¹']}
        gcdValue="12"
        lcmValue="360"
      />
    ),
    caption: 'A 72 és a 60 összehasonlítása prímhatványonként: az 5-ös csak a 60-ban szerepel (a 72-ben 5⁰), ezért az LNKO-ba nem kerül be, az LKKT-ba viszont igen.',
  },
  {
    type: 'mistake',
    title: 'A „kisebb–nagyobb” kitevő fordítva választása',
    wrong: `„$72 = 2^3 \\cdot 3^2$ és $60 = 2^2 \\cdot 3 \\cdot 5$, tehát az LNKO a nagyobb kitevőkkel $2^3 \\cdot 3^2 \\cdot 5 = 360$.”`,
    why: `Ha „LNKO = legnagyobb” miatt a nagyobb kitevőt választod, az eredmény nagyobb lesz, mint a számok, így biztosan nem lehet osztójuk!`,
    right: `Az **LNKO**-hoz a **kisebb** kitevők kellenek (hogy mindkettőbe beleférjen osztóként), az **LKKT**-hoz a **nagyobb** kitevők (hogy mindkettő osztója legyen).`,
  },

  // ── 4. Különleges esetek és a szorzattétel ──────────────────
  { type: 'section', title: 'Különleges esetek és a szorzattétel' },
  {
    type: 'definition',
    term: 'Relatív prímek',
    body: `Két szám **relatív prím** (egymáshoz képest prím), ha a legnagyobb közös osztójuk **$1$**, azaz nincs $1$-nél nagyobb közös osztójuk:
$$
\\text{LNKO}(a; b) = 1
$$
**Vigyázat:** relatív prímeknek **nem kell** prímszámoknak lenniük! Például a $8 = 2^3$ és a $9 = 3^2$ mindkettő összetett szám, mégis relatív prímek, mert nincs közös prímtényezőjük.`,
  },
  {
    type: 'rule',
    title: 'Három gyors eset, amikor fejben is kész vagy',
    body: `- **Ha $a$ osztója $b$-nek** (például $12$ és $36$): akkor $\\text{LNKO}(a; b) = a$ és $\\text{LKKT}(a; b) = b$.
- **Ha $a$ és $b$ relatív prímek** (például $8$ és $15$, vagy bármely két **szomszédos** egész szám, mint $14$ és $15$): akkor $\\text{LNKO}(a; b) = 1$ és $\\text{LKKT}(a; b) = a \\cdot b$.
- **Ha egyenlők** ($a = b$): akkor $\\text{LNKO}(a; a) = \\text{LKKT}(a; a) = a$.`,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'A két számra vonatkozó szorzattétel',
    body: `Bármely két $a$ és $b$ pozitív egész számra igaz:
$$
\\text{LNKO}(a; b) \\cdot \\text{LKKT}(a; b) = a \\cdot b
$$
*Miért igaz?* Prímhatványonként a két kitevő közül az egyik a kisebb (ez megy az LNKO-ba), a másik a nagyobb (ez megy az LKKT-ba), így összeszorozva pontosan visszakapjuk mindkét szám összes prímtényezőjét.

*Mire használjuk a felvételin?* Ha ismert az egyik szám (pl. $a = 24$), az $\\text{LNKO} = 6$ és az $\\text{LKKT} = 120$, akkor a másik szám:
$$
b = \\frac{\\text{LNKO} \\cdot \\text{LKKT}}{a} = \\frac{6 \\cdot 120}{24} = 30
$$`,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'LNKO és LKKT három (vagy több) számra',
    body: `Három szám esetén a prímtényezős szabály változatlanul működik:
- **LNKO:** csak az a prímtényező kerül bele, amelyik **mindhárom** számban szerepel, a **legkisebb** kitevővel.
- **LKKT:** az összes prímtényező a **legnagyobb** kitevővel.

*Példa:* $24 = 2^3 \\cdot 3$, $36 = 2^2 \\cdot 3^2$, $60 = 2^2 \\cdot 3 \\cdot 5$.
- $\\text{LNKO}(24; 36; 60) = 2^2 \\cdot 3 = 12$
- $\\text{LKKT}(24; 36; 60) = 2^3 \\cdot 3^2 \\cdot 5 = 360$.`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'A szorzattétel használata három számra',
    wrong: `„Három számnál is igaz, hogy $\\text{LNKO}(a; b; c) \\cdot \\text{LKKT}(a; b; c) = a \\cdot b \\cdot c$.”`,
    why: `A középső szám kitevője egyikbe sem biztos, hogy bekerül (vagy kétszeres átfedés van). A fenti példában $\\text{LNKO} \\cdot \\text{LKKT} = 12 \\cdot 360 = 4320$, miközben $24 \\cdot 36 \\cdot 60 = 51\\,840$!`,
    right: `Az $\\text{LNKO} \\cdot \\text{LKKT} = a \\cdot b$ képlet **kizárólag két számra** igaz!`,
  },

  // ── 5. Kapcsolat a törtekkel: egyszerűsítés és közös nevező ─
  { type: 'section', title: 'Kapcsolat a törtekkel: egyszerűsítés és közös nevező' },
  {
    type: 'text',
    body: `Az LNKO és az LKKT a mindennapi törtszámolás motorja — anélkül is használod őket, hogy észrevennéd:

| Művelet törtekkel | Mit keresünk? | Példa |
|---|---|---|
| **Tört egyszerűsítése** egyetlen lépésben | A számláló és a nevező **LNKO**-ját | $\\frac{24}{36} = \\frac{24 : 12}{36 : 12} = \\frac{2}{3}$, mert $\\text{LNKO}(24; 36) = 12$ |
| **Közös nevezőre hozás** összeadáskor | A nevezők **LKKT**-ját (legkisebb közös nevező) | $\\frac{5}{12} + \\frac{7}{18} = \\frac{15}{36} + \\frac{14}{36} = \\frac{29}{36}$, mert $\\text{LKKT}(12; 18) = 36$ |

*Megjegyzés:* ha a számláló és a nevező **relatív prímek** (LNKO = 1), akkor a tört **tovább nem egyszerűsíthető** (legegyszerűbb alakú).`,
  },

  // ── 6. Szöveges feladatok: mikor LNKO és mikor LKKT? ───────
  { type: 'section', title: 'Szöveges feladatok: mikor LNKO és mikor LKKT?' },
  {
    type: 'text',
    body: `Szöveges feladatnál a legfontosabb kérdés: a keresett mennyiség **része (osztója)** a megadott számoknak, vagy **többszöröse** azoknak?

- **LNKO kell, ha szétosztunk, darabolunk, csempézünk:** adott mennyiségekből (pl. 24 alma, 36 körte) szeretnénk a **legtöbb** egyforma csomagot összeállítani, vagy egy téglalapot **legnagyobb** egyforma négyzetekkel lefedni.
- **LKKT kell, ha találkozásra, egyszerre bekövetkező eseményre kérdeznek:** két busz/csengő/lámpa különböző időközönként ismétlődik, és azt keressük, **legközelebb mikor** történnek meg újra egyszerre; vagy téglalapokból **legkisebb négyzetet** akarunk kirakni.`,
  },
  {
    type: 'figure',
    figure: <TilingGridFigure cols={4} rows={3} tileSize={6} unit="cm" />,
    caption: 'Csempézés (LNKO): egy 24 cm × 18 cm-es téglalap lefedése a lehető legnagyobb egyforma négyzetekkel → a négyzet oldala LNKO(24; 18) = 6 cm, így 4 · 3 = 12 négyzet kell.',
  },
  {
    type: 'figure',
    figure: <SimultaneousTimeline stepA={12} stepB={18} meet={36} labelA="1. busz" labelB="2. busz" unit="perc" />,
    caption: 'Találkozás (LKKT): a 12 és 18 percenként induló buszok LKKT(12; 18) = 36 perc múlva indulnak újra egyszerre.',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Maradékos LKKT-feladatok (felvételi klasszikus)',
    body: `Gyakori 8. osztályos kérdés: *„Melyik a legkisebb pozitív egész szám, amelyet 4-gyel, 5-tel és 6-tal elosztva is 2 maradékot kapunk?”*

**Megoldási séma:** ha a keresett $N$ számból levonjuk a közös $2$ maradékot, az $N - 2$ már maradék nélkül osztható $4$-gyel, $5$-tel és $6$-tal is!
1. Számítsuk ki az LKKT-t: $\\text{LKKT}(4; 5; 6) = 60$.
2. Ezért $N - 2$ többszöröse $60$-nak ($0, 60, 120, \\dots$).
3. Ha a $2$ is szóba jöhet (mert $2 = 0 \\cdot 4 + 2$), nézzük meg a feladat feltételét! Gyakran kérik, hogy a szám pl. *kétjegyű* vagy *$100$-nál nagyobb* legyen: $60 + 2 = 62$, $120 + 2 = 122$, stb.

*(Fordított trükk: ha 4-gyel osztva 3, 5-tel osztva 4, 6-tal osztva 5 a maradék, akkor mindegyik osztóhoz **1 hiányzik**! Így $N + 1$ osztható $4$-gyel, $5$-tel és $6$-tal, vagyis $N = 60k - 1 = 59, 119, \\dots$)*`,
  },

  // ── Összefoglalás ──────────────────────────────────────────
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés ───────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Mennyi $\\text{LNKO}(18; 24)$?`,
        options: ['6', '12', '72'],
        correct: 0,
        feedback: `A 18 osztói: 1, 2, 3, 6, 9, 18; a 24 osztói: 1, 2, 3, 4, 6, 8, 12, 24. A legnagyobb közös osztó a **6**.`,
      },
      {
        question: `Mennyi $\\text{LKKT}(12; 15)$?`,
        options: ['3', '60', '180'],
        correct: 1,
        feedback: `$12 = 2^2 \\cdot 3$, $15 = 3 \\cdot 5$. Az LKKT-hoz minden prím nagyobb kitevővel kell: $2^2 \\cdot 3 \\cdot 5 = 60$.`,
      },
      {
        question: `Melyik számpár **relatív prím**?`,
        options: ['12 és 15', '8 és 9', '14 és 21'],
        correct: 1,
        feedback: `A 8 és a 9 legnagyobb közös osztója $1$ (nincs közös prímtényezőjük), ezért **relatív prímek** — annak ellenére, hogy egyikük sem prímszám!`,
      },
      {
        question: `Ha $A = 2^3 \\cdot 3^2 \\cdot 5$ és $B = 2^2 \\cdot 3^4$, mennyi $\\text{LNKO}(A; B)$?`,
        options: ['$2^2 \\cdot 3^2 = 36$', '$2^3 \\cdot 3^4 \\cdot 5 = 3240$', '$2^2 \\cdot 3^2 \\cdot 5 = 180$'],
        correct: 0,
        feedback: `Az LNKO-hoz csak a **közös** prímtényezőket vesszük a **kisebb** kitevővel ($5$ nincs benne a $B$-ben): $2^2 \\cdot 3^2 = 4 \\cdot 9 = 36$.`,
      },
      {
        question: `Egy busz **10 percenként**, egy villamos **14 percenként** indul ugyanabból a megállóból. Ha reggel 8:00-kor egyszerre indulnak, hány perc múlva indulnak újra egyszerre?`,
        options: ['2 perc múlva', '70 perc múlva', '140 perc múlva'],
        correct: 1,
        feedback: `Egyszerre induláshoz az **LKKT** kell: $10 = 2 \\cdot 5$, $14 = 2 \\cdot 7 \\implies \\text{LKKT}(10; 14) = 2 \\cdot 5 \\cdot 7 = 70$ perc.`,
      },
      {
        question: `Két szám LNKO-ja **6**, LKKT-ja **90**. Ha az egyik szám **18**, mennyi a másik?`,
        levels: NYOLCADIK,
        options: ['30', '15', '54'],
        correct: 0,
        feedback: `A szorzattétel szerint $18 \\cdot b = 6 \\cdot 90 = 540 \\implies b = 540 : 18 = 30$.`,
      },
      {
        question: `Melyik a legkisebb **kétjegyű** pozitív egész szám, amelyet **3-mal, 4-gyel és 5-tel** elosztva is **1** maradékot ad?`,
        levels: NYOLCADIK,
        options: ['59', '61', '121'],
        correct: 1,
        feedback: `$N - 1$ osztható $3$-mal, $4$-gyel és $5$-tel. $\\text{LKKT}(3; 4; 5) = 60$, tehát $N = 60 + 1 = 61$.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Lépésenként megoldott feladatok Venn-diagrammal, prímhatvány-táblázattal, csempézéssel, járatokkal és pontozott felvételi mintafeladatokkal.`,
  },
];
