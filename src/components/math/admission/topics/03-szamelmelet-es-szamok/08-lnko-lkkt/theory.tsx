import type { ExamType, LessonBlock } from '../../../types';
import {
  EuclideanDiffFigure,
  GcdLcmExponentTable,
  LcmSquareBuildFigure,
  PrimeVennDiagram,
  SimultaneousTimeline,
  ThreeNumberExponentChart,
  TilingGridFigure,
} from './figures';

// Szintek (ez az altéma a 6. és a 8. osztályos felvételin szerepel)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_HATODIK = [
  `**LNKO (legnagyobb közös osztó):** a közös osztók közül a legnagyobb; **minden közös osztó osztója az LNKO-nak**. Soha nem nagyobb a kisebbik számnál.`,
  `**LKKT (legkisebb közös többszörös):** a pozitív közös többszörösök közül a legkisebb; **minden közös többszörös többszöröse az LKKT-nak**. Soha nem kisebb a nagyobbik számnál.`,
  `**Prímtényezős felbontás és Venn-diagram:** az **LNKO**-hoz a **közös** prímtényezőket vesszük a **kisebb** kitevővel (metszet); az **LKKT**-hoz **minden** előforduló prímtényezőt a **nagyobb** kitevővel (unió).`,
  `**Relatív prímek és különbség osztója:** ha $\\text{LNKO}(a; b) = 1$, akkor $\\text{LKKT}(a; b) = a \\cdot b$. Minden közös osztója $a$-nak és $b$-nek osztója $a - b$-nek is: $\\text{LNKO}(a; b) = \\text{LNKO}(b; a - b)$.`,
  `**Törtek és szöveges feladatok:** törtek egyszerűsítéséhez **LNKO**, közös nevezőhöz **LKKT** kell; szétosztásnál és téglalap felosztásánál **LNKO**, találkozásnál és téglalapokból négyzet kirakásánál **LKKT** a megoldás kulcsa.`,
];

const SUMMARY_NYOLCADIK = [
  ...SUMMARY_HATODIK,
  `**Szorzattétel (csak 2 számra!):** $\\text{LNKO}(a; b) \\cdot \\text{LKKT}(a; b) = a \\cdot b$. Három számra ez az összefüggés **nem** igaz!`,
  `**Visszafelé és maradékos LKKT:** ha $\\text{LNKO}(a; b) = d$, akkor $a = d \\cdot x$, $b = d \\cdot y$ relatív prím $x, y$ számokkal; ha egy szám $a$-val, $b$-vel, $c$-vel osztva is $r$ maradékot ad ($r < \\min(a,b,c)$), akkor a szám $\\text{LKKT}(a; b; c) \\cdot k + r$ alakú.`,
];

/**
 * 3.8 Legnagyobb közös osztó és legkisebb közös többszörös – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const lnkoLkktTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: HATODIK,
    body: `Két számról gyakran szeretnénk tudni, mi a **legnagyobb közös osztójuk** (például ha csomagokat akarunk igazságosan szétosztani, téglalapot négyzetekkel csempézünk, vagy egy törtet legegyszerűbb alakra hozunk), illetve mi a **legkisebb közös többszörösük** (például ha közös nevezőt keresünk, vagy két busz egyszerre induló járatait vizsgáljuk). Ebben a leckében megtanulod mindkettő meghatározását felsorolással, Venn-diagrammal, prímtényezős felbontással és a különbség osztójának gyors trükkjével is.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin az **LNKO** és az **LKKT** egyszerre jelenik meg technikai számolásokban (három szám hatványalakja, szorzattétel, visszafelé számolás adott LNKO-ból és LKKT-ból, törtek közös nevezője) és gondolkodtató szöveges feladatokban (téglalap csempézése vs. legkisebb négyzet kirakása, egyszerre találkozó járatok, közös maradékot adó számok). A gyors és hibamentes munkához itt a prímtényezős szemlélet és az euklideszi gyorsítás a leghatékonyabb eszköz.`,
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
    body: `Nagyobb számoknál az összes osztó vagy többszörös felsorolása lassú és könnyű kihagyni valamit. Sokkal gyorsabb és biztosabb módszer a **prímtényezős felbontás** — ezt vizuálisan egy **prímhatvány-táblázattal** is követhetjük.`,
  },
  {
    type: 'rule',
    title: 'Az LNKO és LKKT meghatározása kanonikus (hatvány) alakból',
    body: `Írjuk fel a számokat prímtényezős hatványalakban!
- **LNKO:** csak a **mindegyik számban előforduló (közös)** prímtényezőket szorozzuk össze, mindegyiket a **legkisebb** előforduló kitevővel. *(Ha nincs közös prímtényező, az LNKO = 1.)*
- **LKKT:** az **összes előforduló** prímtényezőt szorozzuk össze, mindegyiket a **nagyobb** (legnagyobb) előforduló kitevővel.`,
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
  {
    type: 'tip',
    title: 'Közös osztólétra (villámgyors módszer 2 számnál)',
    body: `Ha nem akarod külön-külön felbontani a két számot, írd őket egymás mellé, és addig oszd **mindkettőt** ugyanazzal a közös prímmel (vagy akár közös osztóval!), amíg alul relatív prímek nem maradnak:
- Például **72 és 60**: osztunk $2$-vel ($36; 30$), még egyszer $2$-vel ($18; 15$), aztán $3$-mal ($6; 5$). A $6$ és az $5$ már relatív prímek!
- A bal oldali osztók szorzata az **LNKO**: $2 \\cdot 2 \\cdot 3 = 12$.
- A bal oldali osztók és az alsó két szám szorzata („L-alakban”) az **LKKT**: $12 \\cdot 6 \\cdot 5 = 360$.`,
  },

  // ── 4. Venn-diagramos és halmazos szemléltetés ──────────────
  { type: 'section', title: 'Venn-diagramos és halmazos szemléltetés' },
  {
    type: 'text',
    body: `A két szám prímtényezőit képzelhetjük úgy is, mint két halmaz (két kör) elemeit. Ha egy prímszám többször szerepel (például $24 = 2 \\cdot 2 \\cdot 2 \\cdot 3$), akkor minden egyes példánya külön „golyóként” kerül a körbe. Ami mindkét számban megvan, az a **középső közös részbe (metszetbe)** megy; a többi tényező a bal vagy a jobb oldali „félholdba”.`,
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
    caption: 'A 24 és a 30 prímtényezői Venn-diagramon: a metszet szorzata az LNKO (6), az egész ábra (unió) szorzata az LKKT (120).',
  },
  {
    type: 'rule',
    title: 'Mit árulnak el a Venn-diagram tartományai?',
    body: `Legyen $A$ és $B$ két pozitív egész szám, és jelöljük a metszet szorzatát $d = \\text{LNKO}(A; B)$-vel, a csak bal oldali rész szorzatát $x$-szel, a csak jobb oldali rész szorzatát $y$-nal!
- **A két szám:** $A = d \\cdot x$ és $B = d \\cdot y$.
- **A „kimaradt” részek relatív prímek:** $\\text{LNKO}(x; y) = 1$, mert minden közös prímtényező már középre, a metszetbe került!
- **Az LKKT a három tartomány szorzata:** $\\text{LKKT}(A; B) = d \\cdot x \\cdot y$.
- **Hányadosok a szöveges feladatokban:** a csomagok száma $d$, egy csomagban pedig $x = A : d$ és $y = B : d$ darab jut! (A $24$ és $30$ esetén: $x = 2 \\cdot 2 = 4$ és $y = 5$.)`,
  },
  {
    type: 'text',
    body: `*Visszafelé példa:* ha egy Venn-diagram metszetében a $2$ és a $3$ áll ($\\text{LNKO} = 6$), a bal oldali részben csak az $5$, a jobb oldali részben pedig csak a $7$, akkor a két szám azonnal leolvasható:
- $A = 6 \\cdot 5 = 30$,
- $B = 6 \\cdot 7 = 42$,
- $\\text{LKKT}(30; 42) = 6 \\cdot 5 \\cdot 7 = 210$.

Ha viszont a két halmaznak **üres a metszete** (mint például a $8 = 2^3$ és a $9 = 3^2$ esetén), akkor nincs közös prímtényező: $\\text{LNKO}(8; 9) = 1$, az LKKT pedig egyszerűen a két szám szorzata ($8 \\cdot 9 = 72$).`,
  },
  {
    type: 'figure',
    figure: (
      <PrimeVennDiagram
        labelA="8 = 2·2·2"
        labelB="9 = 3·3"
        leftOnly={['2', '2', '2']}
        common={[]}
        rightOnly={['3', '3']}
        gcdLabel="LNKO = 1 (üres metszet)"
        lcmLabel="LKKT = 8 · 9 = 72"
      />
    ),
    caption: 'Relatív prímek Venn-diagramja: a metszet üres, így LNKO = 1 és LKKT = 8 · 9 = 72.',
  },
  {
    type: 'tip',
    title: 'Visszafejtés adott LNKO-ból és LKKT-ból',
    levels: NYOLCADIK,
    body: `Ha csak az **LNKO** ($d$) és az **LKKT** ($L$) adott, a Venn-diagram azonnal megadja az összes lehetséges $(A; B)$ számpárt:
1. Oszd el az LKKT-t az LNKO-val: így megkapod a két külső tartomány szorzatát, $x \\cdot y = L : d$.
2. Bontsd fel ezt a szorzatot olyan $x, y$ tényezőkre, amelyek **relatív prímek** ($\\text{LNKO}(x; y) = 1$) — vagyis minden prímhatványt egyben adj vagy az egyik, vagy a másik oldalra!
3. Szorozd vissza az LNKO-val: $A = d \\cdot x$, $B = d \\cdot y$.`,
  },

  // ── 5. Különleges esetek és a szorzattétel ──────────────────
  { type: 'section', title: 'Különleges esetek és a szorzattétel' },
  {
    type: 'definition',
    term: 'Relatív prímek',
    body: `Két szám **relatív prím** (egymáshoz képest prím), ha a legnagyobb közös osztójuk **$1$**, azaz nincs $1$-nél nagyobb közös osztójuk:
$$
\\text{LNKO}(a; b) = 1
$$
**Vigyázat:** relatív prímeknek **nem kell** prímszámoknak lenniük! Például a $8 = 2^3$ és a $9 = 3^2$ mindkettő összetett szám, mégis relatív prímek, mert nincs közös prímtényezőjük (a Venn-diagramjuk metszete üres).`,
  },
  {
    type: 'rule',
    title: 'Három gyors eset, amikor fejben is kész vagy',
    body: `- **Ha $a$ osztója $b$-nek** (például $12$ és $36$): akkor $\\text{LNKO}(a; b) = a$ és $\\text{LKKT}(a; b) = b$.
- **Ha $a$ és $b$ relatív prímek** (például $8$ és $15$): akkor $\\text{LNKO}(a; b) = 1$ és $\\text{LKKT}(a; b) = a \\cdot b$.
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
*Miért igaz?* Prímhatványonként a két kitevő közül az egyik a kisebb (ez megy az LNKO-ba), a másik a nagyobb (ez megy az LKKT-ba), így összeszorozva pontosan visszakapjuk mindkét szám összes prímtényezőjét. (Venn-diagrammal: $d \\cdot (d \\cdot x \\cdot y) = (d \\cdot x) \\cdot (d \\cdot y) = a \\cdot b$.)

*Mire használjuk a felvételin?* Ha ismert az egyik szám (pl. $a = 24$), az $\\text{LNKO} = 6$ és az $\\text{LKKT} = 120$, akkor a másik szám:
$$
b = \\frac{\\text{LNKO} \\cdot \\text{LKKT}}{a} = \\frac{6 \\cdot 120}{24} = 30
$$`,
  },

  // ── 6. Relatív prímek és a különbség osztója (euklideszi gyorsítás) ──
  { type: 'section', title: 'Relatív prímek és a különbség osztója (euklideszi gyorsítás)' },
  {
    type: 'text',
    body: `Mit teszel, ha a felvételin két **nagy, közeli szám** legnagyobb közös osztóját kérdezik, például $\\text{LNKO}(2024; 2028)$-at vagy $\\text{LNKO}(315; 330)$-at? Ilyenkor nem kell prímtényezős felbontással bajlódni! Használd ki, hogy **minden közös osztó a két szám különbségét is osztja**.`,
  },
  {
    type: 'figure',
    figure: <EuclideanDiffFigure a={56} b={40} unitSize={8} />,
    caption: 'Geometriai szemléltetés: ha a 8-as egység maradék nélkül kiadja az a = 56 és a b = 40 szakaszt is, akkor az a − b = 16 különbséget is maradék nélkül kiadja.',
  },
  {
    type: 'rule',
    title: 'A különbség szabálya (euklideszi gyorsítás)',
    body: `Ha egy $d$ egész szám osztja az $a$ és a $b$ számot is ($a > b$), akkor $a = k \\cdot d$ és $b = m \\cdot d$, így a különbségük:
$$
a - b = (k - m) \\cdot d
$$
vagyis $d$ osztója az $a - b$ különbségnek is! Emiatt:
$$
\\text{LNKO}(a; b) = \\text{LNKO}(b; a - b)
$$
**Azonnali következmények:**
1. **Szomszédos egészek** ($n$ és $n + 1$, pl. $2025$ és $2026$): különbségük $1$, ezért $\\text{LNKO}(n; n + 1) = 1$ — mindig relatív prímek!
2. **Szomszédos páratlan számok** ($2k - 1$ és $2k + 1$, pl. $99$ és $101$): különbségük $2$, de a $2$ nem oszt páratlan számot, így $\\text{LNKO} = 1$ — mindig relatív prímek!
3. **Közeli nagy számok:** $\\text{LNKO}(2024; 2028) = \\text{LNKO}(2024; 4) = 4$ (mert $2024$ osztható $4$-gyel); $\\text{LNKO}(315; 330) = \\text{LNKO}(315; 15) = 15$ (mert $315 = 21 \\cdot 15$).
4. **Lépésenkénti euklideszi csökkentés:** ha az első különbség még nem osztója a kisebb számnak, megismételhetjük a lépést! Például $\\text{LNKO}(455; 390) = \\text{LNKO}(390; 65) = 65$, mert $390 = 6 \\cdot 65$.`,
  },
  {
    type: 'tip',
    title: 'Mikor használd a különbség-trükköt?',
    body: `Ha két szám **közel van egymáshoz** (különbségük kicsi, pl. $1, 2, 4, 6, 12, 15$), vagy ha **törtek egyszerűsíthetőségét** kell gyorsan ellenőrizned (pl. a $\\frac{2023}{2025}$ tört számlálója és nevezője $2$ különbségű páratlan szám → relatív prímek → nem egyszerűsíthető!), az euklideszi gyorsítással $3$ másodperc alatt kész vagy.`,
  },

  // ── 7. Három szám LNKO-ja és LKKT-ja (a szorzattétel csapdája!) ──
  { type: 'section', title: 'Három szám LNKO-ja és LKKT-ja (a szorzattétel csapdája!)', levels: NYOLCADIK },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `Három (vagy több) szám esetén az LNKO és az LKKT meghatározása prímhatványonként ugyanúgy történik, mint két számnál:
- **LNKO:** csak az a prímtényező szerepelhet benne, amelyik **mindhárom** számban előfordul — mégpedig a **legkisebb** kitevővel. Ha akár egyetlen számból is hiányzik egy prím (azaz a kitevője $0$), akkor az **kimarad** az LNKO-ból!
- **LKKT:** az **összes** előforduló prímtényező a **legnagyobb** kitevővel.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <ThreeNumberExponentChart />,
    caption: 'A 24, 36 és 60 prímhatványai: az 5-ös hiányzik a 24-ből és a 36-ból, így nem kerül az LNKO-ba; a középső kitevők (2² és 3¹) pedig elvesznek az LNKO · LKKT szorzatból.',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Három szám esete lépésről lépésre (és a kivétel)',
    body: `Nézzük meg a $18$, a $30$ és a $45$ esetét!
- $18 = 2^1 \\cdot 3^2$
- $30 = 2^1 \\cdot 3^1 \\cdot 5^1$
- $45 = 3^2 \\cdot 5^1$

Keresd meg minden prímnél a **három** kitevő közül a legkisebbet és a legnagyobbat (ha egy prím hiányzik, a kitevője $0$!):
- $2$-es prím kitevői: $1, 1, 0 \\implies \\min = 0$, $\\max = 1$.
- $3$-as prím kitevői: $2, 1, 2 \\implies \\min = 1$, $\\max = 2$.
- $5$-ös prím kitevői: $0, 1, 1 \\implies \\min = 0$, $\\max = 1$.

Ebből $\\text{LNKO}(18; 30; 45) = 3^1 = \\mathbf{3}$ és $\\text{LKKT}(18; 30; 45) = 2^1 \\cdot 3^2 \\cdot 5^1 = \\mathbf{90}$.
*(Megjegyzés: az $\\text{LNKO}(a; b; c) \\cdot \\text{LKKT}(a; b; c) = a \\cdot b \\cdot c$ összefüggés csak akkor teljesül, ha a három szám **páronként relatív prím** — ekkor $\\text{LNKO} = 1$ és $\\text{LKKT} = a \\cdot b \\cdot c$.)*`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'A szorzattétel használata három számra',
    wrong: `„Három számnál is igaz, hogy $\\text{LNKO}(a; b; c) \\cdot \\text{LKKT}(a; b; c) = a \\cdot b \\cdot c$.”`,
    why: `Két számnál azért működött a szorzattétel, mert a két kitevő közül az egyik a $\\min$, a másik a $\\max$. Három számnál van egy **harmadik, középső** kitevő is, amelyik sem a $\\min$-be, sem a $\\max$-ba nem számolódik bele (a fenti ábrán a $2^2 \\cdot 3^1 = 12$ tényező)! Ezért $\\text{LNKO} \\cdot \\text{LKKT} = 12 \\cdot 360 = 4320$, míg $24 \\cdot 36 \\cdot 60 = 51\\,840$.`,
    right: `Az $\\text{LNKO} \\cdot \\text{LKKT} = a \\cdot b$ képlet **kizárólag két számra** érvényes! Három számnál mindig bontsd fel a számokat prímtényezőkre.`,
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Gyors ellenőrzés három számnál',
    body: `Három számnál az LNKO **osztója** az összes pár LNKO-jának is, azaz $\\text{LNKO}(a; b; c) = \\text{LNKO}(\\text{LNKO}(a; b); c)$ — és ugyanez igaz az LKKT-ra is: előbb számolhatsz kettővel, majd az eredménnyel és a harmadik számmal. Így a szorzattétel nélküli eredményt is könnyen ellenőrizheted!`,
  },

  // ── 8. Kapcsolat a törtekkel: egyszerűsítés és közös nevező ─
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

  // ── 9. Szöveges feladatok: mikor LNKO és mikor LKKT? ───────
  { type: 'section', title: 'Szöveges feladatok: mikor LNKO és mikor LKKT?' },
  {
    type: 'text',
    body: `Szöveges feladatnál a legfontosabb kérdés: a keresett mennyiség **része (osztója)** a megadott számoknak, vagy **többszöröse** azoknak?

- **LNKO kell, ha szétosztunk, darabolunk, csempézünk:** adott mennyiségekből (pl. 24 alma, 36 körte) szeretnénk a **legtöbb** egyforma csomagot összeállítani, vagy egy **nagy téglalapot** szeretnénk felosztani **legnagyobb** egyforma négyzetekkel maradék nélkül.
- **LKKT kell, ha találkozásra vagy kis darabokból építkezésre kérdeznek:** két busz/csengő/lámpa különböző időközönként ismétlődik, és azt keressük, **legközelebb mikor** történnek meg újra egyszerre; vagy **kis téglalapokból** szeretnénk **legkisebb négyzetet** kirakni.

| Helyzet a szöveges feladatban | Mit keresünk? | Miért? |
|---|---|---|
| Csomagolás, szétosztás maradék nélkül | **LNKO** | A csomagok száma **osztója** az adatoknak |
| Nagy téglalap felosztása négyzetekre (csempézés) | **LNKO** | A négyzet oldala $\\le$ a téglalap oldalainál |
| Tört egyszerűsítése | **LNKO** | Mindkét tagot elosztjuk ugyanazzal |
| Járatok, csengők, bolygók újra egyszerre | **LKKT** | A találkozási idő **többszöröse** a ciklusoknak |
| Kis téglalapokból legkisebb négyzet kirakása | **LKKT** | A négyzet oldala $\\ge$ a téglalap oldalainál |
| Közös nevező, közös maradékos számok | **LKKT** | A közös nevező **többszöröse** a nevezőknek |`,
  },
  {
    type: 'figure',
    figure: <TilingGridFigure cols={4} rows={3} tileSize={6} unit="cm" />,
    caption: 'Felosztás / csempézés (LNKO): egy 24 cm × 18 cm-es téglalap lefedése a lehető legnagyobb egyforma négyzetekkel → a négyzet oldala LNKO(24; 18) = 6 cm, így 4 · 3 = 12 négyzet kell.',
  },
  {
    type: 'figure',
    figure: <LcmSquareBuildFigure tileW={12} tileH={18} unit="cm" />,
    caption: 'Összeépítés (LKKT): 12 cm × 18 cm-es téglalapokból kirakott legkisebb négyzet → a négyzet oldala LKKT(12; 18) = 36 cm, így 3 · 2 = 6 téglalap kell.',
  },
  {
    type: 'figure',
    figure: <SimultaneousTimeline stepA={12} stepB={18} meet={36} labelA="1. busz" labelB="2. busz" unit="perc" />,
    caption: 'Találkozás (LKKT): a 12 és 18 percenként induló buszok LKKT(12; 18) = 36 perc múlva indulnak újra egyszerre.',
  },
  {
    type: 'mistake',
    title: 'A „négyzet-csempézés” és a „négyzet-kirakás” összekeverése',
    wrong: `„12 cm × 18 cm-es téglalapokból a legkisebb négyzet oldala $\\text{LNKO}(12; 18) = 6\\text{ cm}$.”`,
    why: `Egy $6\\text{ cm}$-es négyzet kisebb, mint maga a $12 \\times 18\\text{ cm}$-es téglalap, tehát **nem lehet** belőlük kirakni! Mindig ellenőrizd a végeredmény méretét: **daraboláskor** a kis négyzet oldala $\\le$ a téglalap oldalainál (**LNKO**), **építéskor** a nagy négyzet oldala $\\ge$ a téglalap oldalainál (**LKKT**).`,
    right: `Kis téglalapokból nagy négyzet építése: $\\text{LKKT}(12; 18) = 36\\text{ cm}$.`,
  },
  {
    type: 'tip',
    title: 'Mértékegységek egyeztetése és józan ész próba',
    body: `Szöveges feladatnál **mielőtt** LNKO-t vagy LKKT-t számolsz, váltsd az adatokat **közös mértékegységre** (például ha az egyik oldal $1{,}2\\text{ m}$, a másik $80\\text{ cm}$, számolj $120\\text{ cm}$-rel és $80\\text{ cm}$-rel; ha az egyik busz félóránként, a másik $20$ percenként indul, számolj $30$ és $20$ perccel). Ezután ellenőrizd: kisebbet (LNKO) vagy nagyobbat (LKKT) vártál-e?`,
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
        question: `Mennyi $\\text{LNKO}(2024; 2028)$ a különbség osztójának szabályával?`,
        options: ['1', '4', '8'],
        correct: 1,
        feedback: `$2028 - 2024 = 4$, tehát $\\text{LNKO}(2024; 2028) = \\text{LNKO}(2024; 4) = 4$, mivel $2024$ osztható $4$-gyel.`,
      },
      {
        question: `**10 cm × 15 cm**-es téglalapokból forgatás nélkül szeretnénk a **legkisebb** tömör négyzetet kirakni. Mekkora lesz a négyzet oldalhossza?`,
        options: ['5 cm', '30 cm', '150 cm'],
        correct: 1,
        feedback: `Kis téglalapokból nagy négyzetet **építünk**, ezért a négyzet oldala mindkét oldal **többszöröse**: $\\text{LKKT}(10; 15) = 30\\text{ cm}$.`,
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
        question: `Ha $A = 2^3 \\cdot 3$, $B = 2^2 \\cdot 3^2$, $C = 3 \\cdot 5$, mennyi $\\text{LNKO}(A; B; C)$?`,
        levels: NYOLCADIK,
        options: ['3', '6', '12'],
        correct: 0,
        feedback: `A $2$-es nincs benne a $C = 15$ számban, az $5$-ös pedig nincs benne az $A$-ban és a $B$-ben, így mindháromban csak a $3^1 = 3$ közös.`,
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
    body: `Lépésenként megoldott feladatok Venn-diagrammal, prímhatvány-táblázattal, euklideszi gyorsítással, csempézéssel, járatokkal és pontozott felvételi mintafeladatokkal.`,
  },
];
