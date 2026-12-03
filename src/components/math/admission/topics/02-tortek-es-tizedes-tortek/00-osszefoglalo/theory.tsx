import type { ExamType, LessonBlock } from '../../../types';
import { AreaModel, ClockQuarters, DecimalPlaceTable, FractionBars, FractionNumberLine, FractionPies, bar } from '../figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

const SUMMARY_FELSO = [
  `A tört az egész **egyenlő** részeit írja le: a **nevező** a részek fajtája, a **számláló** a darabszámuk. A törtvonal osztást is jelent: $\\frac{3}{4} = 3 : 4$.`,
  `**Bővítés, egyszerűsítés:** a számlálót és a nevezőt **ugyanazzal** a számmal szorozzuk, illetve osztjuk; a tört értéke nem változik.`,
  `**Összeadás, kivonás:** csak **közös nevezővel**; a számlálókkal számolunk, a nevező marad.`,
  `**Szorzás:** számláló · számláló, nevező · nevező (előtte egyszerűsíts). **Osztás:** szorzás az osztó **reciprokával**.`,
  `**Törtrész:** az egész $\\frac{a}{b}$ része = egész $: b \\cdot a$. **Visszafelé:** a rész $: a \\cdot b$ = egész.`,
  `**Tizedes tört:** vessző a vessző alá; 10-zel, 100-zal szorzáskor/osztáskor a vessző jobbra/balra lép.`,
];

/**
 * 2. témakör (összefoglaló, szétbontás alatt) – Törtek és tizedes törtek – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const tortekTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `Fél pizza, negyed óra, a csoki harmada: a **törtekkel** a mindennapokban is folyton találkozol. Ebben a leckében megtanulod, mit jelent egy tört, hogyan lehet törteket összehasonlítani és összeadni, és hogyan számolhatod ki például, mennyi **a 24 háromnegyede**.`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `A törtek és a tizedes törtek a felvételi szinte minden feladatában előkerülnek: a számolási feladatokban közvetlenül, a szöveges feladatokban „a pénzének $\\frac{2}{5}$ részét” formában, a geometriában mérőszámként. Ebben a leckében rendszerezzük, **mit jelent** a tört, **miért** működnek úgy a műveletek, ahogy működnek, és **mikor** melyik alakkal (közönséges tört vagy tizedes tört) érdemes számolni.`,
  },

  // ── 1. Mit jelent a tört? ──────────────────────────────────
  { type: 'section', title: 'Mit jelent a tört?' },
  {
    type: 'definition',
    term: 'Tört',
    body: `Ha egy egészet **egyenlő részekre** osztunk, és ezek közül néhányat veszünk, azt **törttel** írjuk le. A $\\frac{3}{4}$ (háromnegyed) azt jelenti: az egészet **4 egyenlő részre** osztottuk, és ebből **3 részt** vettünk.`,
  },
  {
    type: 'figure',
    figure: <FractionPies pies={[{ parts: 8, filled: 3, label: { n: 3, d: 8 } }, { parts: 4, filled: 3, label: { n: 3, d: 4 } }, { parts: 5, filled: 2, label: { n: 2, d: 5 } }]} />,
    caption: 'Három „pizza”. Mindegyiket egyenlő szeletekre vágtuk; a színes szeletek mutatják a törtet.',
  },
  {
    type: 'rule',
    title: 'Számláló és nevező',
    body: `$$
\\frac{3}{4} \\quad \\begin{array}{l} \\leftarrow \\text{számláló: hány részt veszünk} \\\\ \\leftarrow \\text{nevező: hány egyenlő részre osztottuk az egészet} \\end{array}
$$

A **nevező** megnevezi a rész fajtáját (negyed, ötöd, tized…), a **számláló** megszámlálja, hány ilyen részünk van.`,
  },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `A leggyakoribb törtek neve:

| Tört | $\\frac{1}{2}$ | $\\frac{1}{3}$ | $\\frac{1}{4}$ | $\\frac{1}{5}$ | $\\frac{1}{10}$ | $\\frac{3}{4}$ | $\\frac{2}{3}$ |
|---|---|---|---|---|---|---|---|
| Kiolvasva | egy fél | egyharmad | egynegyed | egyötöd | egytized | háromnegyed | kétharmad |`,
  },
  {
    type: 'mistake',
    title: '„Négy darabra vágtam, tehát egy darab a negyede”',
    wrong: `„A tortát 4 darabra vágtuk: egy nagy és három kicsi szeletre. Mindegyik szelet a torta negyede.”`,
    why: `Negyedről csak akkor beszélhetünk, ha a 4 rész **egyenlő**. A nagy szelet több, a kicsik kevesebbek egy negyednél.`,
    right: `A tört mindig **egyenlő részekre** osztást jelent. Ha a részek nem egyformák, az egyik darab nem „egy negyed”.`,
  },
  {
    type: 'rule',
    title: 'Az egész is felírható törtként',
    body: `Ha minden részt megkapunk, megvan az egész: $\\frac{4}{4} = 1$, $\\frac{3}{3} = 1$, $\\frac{10}{10} = 1$. Ha a számláló a nevezőnek kétszerese, akkor **két** egész van: $\\frac{8}{4} = 2$ (két egész pizza, mindkettő négy szeletben).`,
  },
  {
    type: 'definition',
    term: 'Valódi tört, áltört, vegyes szám',
    levels: FELSO,
    body: `- **Valódi tört:** a számláló kisebb a nevezőnél, az értéke 1-nél kisebb (pl. $\\frac{5}{7}$).
- **Áltört:** a számláló legalább akkora, mint a nevező, az értéke legalább 1 (pl. $\\frac{7}{3}$).
- **Vegyes szám:** egész és valódi tört együtt: $2\\frac{1}{3}$ = „két egész egyharmad” $= 2 + \\frac{1}{3}$.

*Átírás:* $\\frac{7}{3}$-ban hányszor van meg a 3? $7 : 3 = 2$, maradék 1, tehát $\\frac{7}{3} = 2\\frac{1}{3}$. Visszafelé: $2\\frac{1}{3} = \\frac{2 \\cdot 3 + 1}{3} = \\frac{7}{3}$.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <FractionPies r={40} pies={[{ parts: 3, filled: 3 }, { parts: 3, filled: 3 }, { parts: 3, filled: 1 }]} />,
    caption: 'Hét harmad: két teljes kör és még egy harmad, vagyis $\\frac{7}{3} = 2\\frac{1}{3}$.',
  },
  {
    type: 'rule',
    title: 'A törtvonal osztást jelent',
    levels: FELSO,
    body: `$$
\\frac{3}{4} = 3 : 4
$$

*Miért?* Ha 3 egyforma pizzát 4 gyerek között osztunk el igazságosan, mindegyik pizzát negyedekre vágjuk, és mindenki 3 negyedet kap, vagyis $\\frac{3}{4}$ pizzát. Ezért lehet minden törtet osztással tizedes törtté alakítani ($3 : 4 = 0{,}75$), és ezért nem lehet a nevező 0.`,
  },

  // ── 2. Egyenlő törtek ──────────────────────────────────────
  { type: 'section', title: 'Egyenlő törtek: bővítés és egyszerűsítés' },
  {
    type: 'text',
    body: `Ugyanakkora rész többféleképpen is felírható. Ha egy csokit 2 részre vágunk, és az egyiket megesszük, ugyanannyit ettünk, mintha 4 részre vágtuk volna, és 2 részt ettünk volna meg.`,
  },
  {
    type: 'figure',
    figure: (
      <FractionBars
        rows={[bar(2, 1, { label: { n: 1, d: 2 } }), bar(4, 2, { label: { n: 2, d: 4 } }), bar(8, 4, { label: { n: 4, d: 8 } })]}
      />
    ),
    caption: 'Három egyforma szalag: a színes rész mindháromnál ugyanakkora, ezért $\\frac{1}{2} = \\frac{2}{4} = \\frac{4}{8}$.',
  },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `Figyeld meg: ha a részeket kétszer annyi darabra vágjuk, akkor kétszer annyi darabot kell venni, hogy ugyanannyi legyen. Ezért egyenlő például $\\frac{1}{2}$ és $\\frac{5}{10}$ is: egy fél ugyanannyi, mint öt tized.`,
  },
  {
    type: 'rule',
    title: 'Bővítés',
    levels: FELSO,
    body: `Egy tört **bővítése**: a számlálót és a nevezőt is **ugyanazzal** a (0-tól különböző) számmal **szorozzuk**. A tört értéke nem változik.

$$
\\frac{2}{3} = \\frac{2 \\cdot 4}{3 \\cdot 4} = \\frac{8}{12}
$$

*Miért nem változik?* Minden harmadot 4 kisebb részre vágunk: a részek száma is, a kiválasztott részek száma is négyszeres lesz, a színes terület ugyanaz marad.`,
  },
  {
    type: 'rule',
    title: 'Egyszerűsítés',
    levels: FELSO,
    body: `Egy tört **egyszerűsítése**: a számlálót és a nevezőt is **ugyanazzal** a számmal (közös osztójukkal) **osztjuk**.

$$
\\frac{18}{24} = \\frac{18 : 6}{24 : 6} = \\frac{3}{4}
$$

Egy tört **tovább nem egyszerűsíthető** (legegyszerűbb alakú), ha a számlálónak és a nevezőnek az 1-en kívül nincs közös osztója. Ha a **legnagyobb közös osztóval** egyszerűsítesz, egy lépésben célba érsz (az LNKO-t a *Prímszámok, LNKO, LKKT* altémában tanulod). Több kisebb lépés is jó: $\\frac{18}{24} = \\frac{9}{12} = \\frac{3}{4}$.`,
  },
  {
    type: 'mistake',
    title: 'Bővítés hozzáadással',
    levels: FELSO,
    wrong: `„Bővítsük a $\\frac{2}{3}$-ot 1-gyel: $\\frac{2 + 1}{3 + 1} = \\frac{3}{4}$, tehát $\\frac{2}{3} = \\frac{3}{4}$.”`,
    why: `Ha a számlálóhoz és a nevezőhöz ugyanazt a számot **adjuk**, a tört értéke általában megváltozik: $\\frac{2}{3}$ kisebb, mint $\\frac{3}{4}$ (közös nevezővel: $\\frac{8}{12} < \\frac{9}{12}$).`,
    right: `Bővíteni és egyszerűsíteni csak **szorzással** és **osztással** lehet: $\\frac{2}{3} = \\frac{4}{6} = \\frac{6}{9} = \\frac{8}{12}$.`,
  },

  // ── 3. Összehasonlítás ─────────────────────────────────────
  { type: 'section', title: 'Törtek összehasonlítása' },
  {
    type: 'rule',
    title: 'Egyenlő nevezők',
    body: `Ha a nevezők egyenlők, a részek egyforma nagyok, tehát az a nagyobb, amelyikből **több** részünk van: a **nagyobb számlálójú** tört a nagyobb.

*Szemléltetés:* $\\frac{5}{8} > \\frac{3}{8}$, mert 5 nyolcad több, mint 3 nyolcad.`,
  },
  {
    type: 'rule',
    title: 'Egyenlő számlálók',
    body: `Ha a számlálók egyenlők, ugyanannyi részünk van, de a részek mérete más. Minél **több** részre vágjuk az egészet, annál **kisebb** egy rész. Ezért a **kisebb nevezőjű** tört a nagyobb.

*Szemléltetés:* $\\frac{1}{3} > \\frac{1}{5}$, mert ha egy csokit hárman osztanak el, mindenki többet kap, mint ha öten.`,
  },
  {
    type: 'figure',
    figure: <FractionBars rows={[bar(3, 1, { label: { n: 1, d: 3 } }), bar(5, 1, { label: { n: 1, d: 5 } })]} />,
    caption: 'Egyforma szalagok: az egyharmad hosszabb, mint az egyötöd.',
  },
  {
    type: 'rule',
    title: 'Különböző nevezők: közös nevező',
    levels: FELSO,
    body: `Ha a számlálók és a nevezők is különböznek, bővítsük a törteket **azonos nevezőre**, és hasonlítsuk össze a számlálókat.

*Szemléltetés:* $\\frac{3}{4}$ vagy $\\frac{5}{7}$? Közös nevező: 28. $\\frac{3}{4} = \\frac{21}{28}$, $\\frac{5}{7} = \\frac{20}{28}$, tehát $\\frac{3}{4} > \\frac{5}{7}$.`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `**Gyorsabb utak**, ha a számok engedik:
- **Viszonyítás $\\frac{1}{2}$-hez:** $\\frac{4}{9} < \\frac{1}{2}$ (mert a 9 fele 4,5), de $\\frac{5}{8} > \\frac{1}{2}$, tehát $\\frac{4}{9} < \\frac{5}{8}$.
- **Mennyi hiányzik az egészből?** $\\frac{7}{8}$-ból $\\frac{1}{8}$, $\\frac{8}{9}$-ből $\\frac{1}{9}$ hiányzik. Az $\\frac{1}{9}$ a kisebb hiány, tehát a $\\frac{8}{9}$ van közelebb az 1-hez: $\\frac{8}{9} > \\frac{7}{8}$.
- **Tizedes tört alakban:** $\\frac{3}{5} = 0{,}6$ és $\\frac{5}{8} = 0{,}625$, tehát $\\frac{3}{5} < \\frac{5}{8}$.`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `A számegyenesen a nagyobb szám mindig **jobbra** van. Ha a 0 és 1 közötti szakaszt 12 egyenlő részre osztjuk, a feles, harmados, negyedes és hatodos törtek mind pontosan egy-egy osztásponton vannak (mert a 12 osztható 2-vel, 3-mal, 4-gyel és 6-tal is):`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <FractionNumberLine
        from={0}
        to={1}
        ticks={12}
        marks={[
          { value: 1 / 4, label: { n: 1, d: 4 } },
          { value: 1 / 3, label: { n: 1, d: 3 }, below: true },
          { value: 1 / 2, label: { n: 1, d: 2 } },
          { value: 2 / 3, label: { n: 2, d: 3 }, below: true },
          { value: 3 / 4, label: { n: 3, d: 4 } },
          { value: 5 / 6, label: { n: 5, d: 6 }, below: true },
        ]}
      />
    ),
    caption: 'Tizenkettedes beosztás: $\\frac{1}{4} < \\frac{1}{3} < \\frac{1}{2} < \\frac{2}{3} < \\frac{3}{4} < \\frac{5}{6}$.',
  },

  // ── 4. Összeadás, kivonás ──────────────────────────────────
  { type: 'section', title: 'Törtek összeadása és kivonása' },
  {
    type: 'rule',
    title: 'Egyenlő nevezőjű törtek összeadása, kivonása',
    body: `A **számlálókat** összeadjuk (kivonjuk), a **nevező marad**.

$$
\\frac{2}{7} + \\frac{3}{7} = \\frac{5}{7} \\qquad \\frac{6}{7} - \\frac{4}{7} = \\frac{2}{7}
$$

*Miért marad a nevező?* A nevező a darabok **fajtáját** mondja meg (hetedek). 2 hetedhez 3 hetedet adva 5 hetedet kapunk, ahogy 2 almához 3 almát adva 5 almát, és nem „almákból álló valamit”.`,
  },
  {
    type: 'figure',
    figure: <FractionBars rows={[bar(7, 2, { filled2: 3 })]} braces={[{ row: 0, from: 0, to: 5, text: { n: 5, d: 7 }, side: 'bottom' }]} />,
    caption: 'Két heted (lila) és három heted (kék) együtt öt heted.',
  },
  {
    type: 'mistake',
    title: '„A nevezőket is összeadjuk”',
    wrong: `$\\frac{1}{3} + \\frac{1}{3} = \\frac{2}{6}$`,
    why: `A $\\frac{2}{6}$ ugyanannyi, mint $\\frac{1}{3}$: két harmad összege nem lehet ugyanannyi, mint az egyik harmad! A nevező nem darabszám, hanem a darabok mérete, ezért nem adjuk össze.`,
    right: `$\\frac{1}{3} + \\frac{1}{3} = \\frac{2}{3}$ (egy harmad meg egy harmad az két harmad).`,
  },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `**Kivonás az egészből:** írd fel az egészet törtként, ugyanazzal a nevezővel! Ha egy 8 szeletes pizzából 3 szeletet megettünk, maradt:

$$
1 - \\frac{3}{8} = \\frac{8}{8} - \\frac{3}{8} = \\frac{5}{8}
$$`,
  },
  {
    type: 'rule',
    title: 'Különböző nevezőjű törtek összeadása, kivonása',
    levels: FELSO,
    body: `1. Bővítsd a törteket **közös nevezőre** (célszerű a nevezők **legkisebb közös többszörösét**, az LKKT-t választani; lásd a *Prímszámok, LNKO, LKKT* altémát).
2. A számlálókat add össze, illetve vond ki.
3. Ha lehet, **egyszerűsíts**, és az áltörtet írd át vegyes számmá, ha a feladat kéri.

$$
\\frac{1}{4} + \\frac{5}{6} = \\frac{3}{12} + \\frac{10}{12} = \\frac{13}{12} = 1\\frac{1}{12}
$$

*Miért kell közös nevező?* Negyedeket és hatodokat nem lehet közvetlenül összeszámolni, mert különböző méretűek. Ha mindkettőt tizenkettedekre vágjuk, már egyforma darabokat számolunk.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <FractionBars
        rows={[bar(4, 1, { label: { n: 1, d: 4 }, sub: 3 }), bar(6, 5, { label: { n: 5, d: 6 }, sub: 2 })]}
      />
    ),
    caption: 'A szaggatott vonalak mindkét szalagot tizenkettedekre osztják: $\\frac{1}{4} = \\frac{3}{12}$ és $\\frac{5}{6} = \\frac{10}{12}$.',
  },
  {
    type: 'text',
    levels: FELSO,
    body: `**Vegyes számokkal** a legbiztosabb, ha előbb áltörtté írod őket:

$$
3\\frac{1}{2} - 1\\frac{3}{4} = \\frac{7}{2} - \\frac{7}{4} = \\frac{14}{4} - \\frac{7}{4} = \\frac{7}{4} = 1\\frac{3}{4}
$$

Az egészeket és a törtrészeket külön is kezelheted, de kivonásnál vigyázz: itt $\\frac{1}{2} - \\frac{3}{4}$ negatív lenne, ezért egy egészet „fel kellene váltani”.`,
  },

  // ── 5. Szorzás, osztás ─────────────────────────────────────
  { type: 'section', title: 'Törtek szorzása és osztása', levels: FELSO },
  {
    type: 'rule',
    title: 'Tört szorzása egész számmal',
    levels: FELSO,
    body: `A **számlálót** szorozzuk, a nevező marad: $\\frac{3}{8} \\cdot 2 = \\frac{6}{8} = \\frac{3}{4}$. Ez csak ismételt összeadás: $\\frac{3}{8} + \\frac{3}{8} = \\frac{6}{8}$.

Ha a nevező és az egész számnak van közös osztója, **előbb egyszerűsíts**: $\\frac{5}{12} \\cdot 4 = \\frac{5}{3}$ (a 12-t és a 4-et osztottuk 4-gyel).`,
  },
  {
    type: 'rule',
    title: 'Tört osztása egész számmal',
    levels: FELSO,
    body: `Ha a számláló osztható az egész számmal, a **számlálót osztjuk**: $\\frac{6}{7} : 3 = \\frac{2}{7}$ (6 hetedet három felé osztva mindenki 2 hetedet kap).

Ha nem osztható, a **nevezőt szorozzuk**: $\\frac{4}{5} : 3 = \\frac{4}{15}$. *Miért?* A $\\frac{4}{5}$ harmadát keressük: ha minden ötödöt 3 kisebb részre vágunk, tizenötödöket kapunk, és mind a 4 ötödből 1-1 ilyen darab jár, tehát 4 tizenötöd.`,
  },
  {
    type: 'rule',
    title: 'Tört szorzása törttel',
    levels: FELSO,
    body: `A számlálót a számlálóval, a nevezőt a nevezővel szorozzuk:

$$
\\frac{2}{3} \\cdot \\frac{3}{4} = \\frac{2 \\cdot 3}{3 \\cdot 4} = \\frac{6}{12} = \\frac{1}{2}
$$

A szorzás itt azt jelenti: „a $\\frac{3}{4}$-nek a $\\frac{2}{3}$ része”. A téglalap-modellen jól látszik, miért szorzódnak a nevezők is: az egészet $3 \\cdot 4 = 12$ kis téglalapra vágtuk.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <AreaModel rows={3} cols={4} shadeCols={3} shadeRows={2} colLabel={{ n: 3, d: 4 }} rowLabel={{ n: 2, d: 3 }} />,
    caption: 'A világoslila sáv az egész $\\frac{3}{4}$ része. Ennek $\\frac{2}{3}$ része a sötétlila terület: 12 kis téglalapból 6, vagyis $\\frac{6}{12} = \\frac{1}{2}$.',
  },
  {
    type: 'rule',
    title: 'Egyszerűsítés szorzás előtt (keresztben is)',
    levels: FELSO,
    body: `Szorzásnál **bármelyik számlálót bármelyik nevezővel** egyszerűsítheted, mert úgyis egyetlen törtvonalra kerülnek. Így kisebb számokkal számolsz:

$$
\\frac{4}{9} \\cdot \\frac{15}{8} = \\frac{1}{3} \\cdot \\frac{5}{2} = \\frac{5}{6}
$$

(A 4-et és a 8-at 4-gyel, a 15-öt és a 9-et 3-mal osztottuk.)`,
  },
  {
    type: 'definition',
    term: 'Reciprok',
    levels: FELSO,
    body: `Egy tört **reciproka** a „fejre állított” tört: $\\frac{3}{5}$ reciproka $\\frac{5}{3}$, a 4 reciproka $\\frac{1}{4}$. Egy szám és a reciproka szorzata mindig 1: $\\frac{3}{5} \\cdot \\frac{5}{3} = 1$. A 0-nak nincs reciproka.`,
  },
  {
    type: 'rule',
    title: 'Osztás törttel',
    levels: FELSO,
    body: `Törttel úgy osztunk, hogy az osztandót az osztó **reciprokával szorozzuk**:

$$
\\frac{3}{4} : \\frac{3}{8} = \\frac{3}{4} \\cdot \\frac{8}{3} = 2
$$

*Miért jó ez?* Az osztás azt kérdezi: **hányszor van meg** a $\\frac{3}{8}$ a $\\frac{3}{4}$-ben? Mivel $\\frac{3}{4} = \\frac{6}{8}$, és 6 nyolcadban a 3 nyolcad kétszer van meg, az eredmény valóban 2. Hasonlóan: $5 : \\frac{1}{2} = 5 \\cdot 2 = 10$, mert 5 egészben 10 fél van.`,
  },
  {
    type: 'mistake',
    title: '„A szorzás mindig növel, az osztás mindig csökkent”',
    levels: FELSO,
    wrong: `„$12 \\cdot \\frac{1}{3}$ biztosan nagyobb 12-nél, hiszen szoroztunk.”`,
    why: `Ez csak 1-nél nagyobb szorzóra igaz. Az 1-nél kisebb számmal szorzás „részt vesz” az egészből.`,
    right: `$12 \\cdot \\frac{1}{3} = 4$, ami a 12 harmada. Hasonlóan az 1-nél kisebb számmal osztás **növel**: $12 : \\frac{1}{3} = 36$.`,
  },
  {
    type: 'rule',
    title: 'Mikor kell közös nevező?',
    levels: FELSO,
    body: `| Művelet | Közös nevező kell? | Mit csinálunk? |
|---|---|---|
| összeadás, kivonás | **igen** | a számlálókkal számolunk, a nevező marad |
| szorzás | nem | számláló · számláló, nevező · nevező |
| osztás | nem | szorzás az osztó reciprokával |
| összehasonlítás | igen (vagy más ötlet) | a számlálókat hasonlítjuk össze |`,
  },

  // ── 6. Törtrész ────────────────────────────────────────────
  { type: 'section', title: 'Egy mennyiség törtrésze' },
  {
    type: 'rule',
    title: 'A törtrész kiszámítása',
    body: `Mennyi **a 24 háromnegyede**?
1. Egy negyed: osszuk el a 24-et **4** egyenlő részre: $24 : 4 = 6$.
2. Három negyed: vegyünk **3** ilyen részt: $6 \\cdot 3 = 18$.

Röviden: **osztunk a nevezővel, szorzunk a számlálóval.**`,
  },
  {
    type: 'figure',
    figure: (
      <FractionBars
        rows={[bar(4, 3, { texts: ['6', '6', '6', '6'] })]}
        braces={[
          { row: 0, from: 0, to: 4, text: '24', side: 'top' },
          { row: 0, from: 0, to: 3, text: '18', side: 'bottom' },
        ]}
      />
    ),
    caption: 'A 24-et négy egyenlő részre osztjuk (egy rész 6), és ebből hármat veszünk: 18.',
  },
  {
    type: 'text',
    levels: FELSO,
    body: `Ez nem más, mint **szorzás a törttel**: a 24 háromnegyede $= 24 \\cdot \\frac{3}{4} = 18$. A szöveges feladatokban ezért „valaminek a $\\frac{3}{4}$ része” mindig azt jelenti: **szorozz** $\\frac{3}{4}$-del.`,
  },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `**Visszafelé is megy.** Ha tudjuk, hogy egy szám **negyede** 6, akkor az egész szám négy ilyen részből áll: $4 \\cdot 6 = 24$. Ha a **fele** 15, akkor az egész $2 \\cdot 15 = 30$.`,
  },
  {
    type: 'rule',
    title: 'Visszafelé: a részből az egész',
    levels: FELSO,
    body: `Ha tudjuk, hogy egy mennyiség **$\\frac{3}{5}$ része 12**, akkor:
1. egy ötöd: $12 : 3 = 4$ (osztunk a **számlálóval**);
2. az egész, öt ötöd: $4 \\cdot 5 = 20$ (szorzunk a **nevezővel**).

Ez éppen a törtrész számolásának megfordítása. Röviden: $12 : \\frac{3}{5} = 12 \\cdot \\frac{5}{3} = 20$.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <FractionBars
        rows={[bar(5, 3, { texts: ['4', '4', '4', '', ''] })]}
        braces={[
          { row: 0, from: 0, to: 3, text: '12', side: 'top' },
          { row: 0, from: 0, to: 5, text: 'az egész: ?', side: 'bottom' },
        ]}
      />
    ),
    caption: 'Három egyforma rész összesen 12, tehát egy rész 4; az egész öt ilyen rész.',
  },
  {
    type: 'rule',
    title: 'A maradék törtrésze',
    levels: FELSO,
    body: `Figyeld meg a szöveget: **minek** a része? „Hétfőn elolvastam a könyv $\\frac{1}{3}$-át, kedden **a maradék** $\\frac{1}{4}$-ét.” A második tört nem az egész könyvre, hanem a **hétfő után megmaradt** részre vonatkozik.
1. Hétfő után maradt: $1 - \\frac{1}{3} = \\frac{2}{3}$.
2. Kedden: a $\\frac{2}{3}$ negyede, $\\frac{2}{3} \\cdot \\frac{1}{4} = \\frac{1}{6}$ része a könyvnek.
3. Még hátravan: $\\frac{2}{3} - \\frac{1}{6} = \\frac{1}{2}$ része.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <FractionBars
        labelWidth={64}
        rows={[
          { label: 'könyv', parts: 3, tones: ['used', 'off', 'off'], texts: ['hétfő', '', ''], sub: 4 },
          { label: 'maradék', parts: 4, start: 1 / 3, span: 2 / 3, tones: ['on', 'off', 'off', 'off'], texts: ['kedd', '', '', ''], sub: 2 },
        ]}
        braces={[{ row: 1, from: 1, to: 4, text: 'még hátravan', side: 'bottom' }]}
      />
    ),
    caption: 'A kedden elolvasott rész a maradék negyede, de az egész könyvnek csak $\\frac{2}{12} = \\frac{1}{6}$ része.',
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Kapcsolat a százalékkal.** A százalék is tört: 1% $= \\frac{1}{100}$. A leggyakoribbakat érdemes fejből tudni: $\\frac{1}{2} = 50\\%$, $\\frac{1}{4} = 25\\%$, $\\frac{3}{4} = 75\\%$, $\\frac{1}{5} = 20\\%$, $\\frac{1}{10} = 10\\%$. A százalékszámítást részletesen az 5. témakör tárgyalja.`,
  },

  // ── 7. Hétköznapok (4. osztály) ────────────────────────────
  { type: 'section', title: 'Fél, negyed, másfél a hétköznapokban', levels: NEGYEDIK },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `Egy óra 60 perc. A **fél óra** ennek a fele, a **negyed óra** a negyede. A számlapon a nagymutató ilyenkor a kör felét, negyedét, háromnegyedét járja be.`,
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: (
      <ClockQuarters
        items={[
          { quarters: 1, label: 'negyed óra' },
          { quarters: 2, label: 'fél óra' },
          { quarters: 3, label: 'háromnegyed óra' },
        ]}
      />
    ),
    caption: 'A nagymutató a 12-től indul: negyed óra alatt a 3-ig, fél óra alatt a 6-ig, háromnegyed óra alatt a 9-ig jut.',
  },
  {
    type: 'rule',
    title: 'Fél és negyed a mértékegységeknél',
    levels: NEGYEDIK,
    body: `| | egész | fél | negyed | háromnegyed |
|---|---|---|---|---|
| óra | 60 perc | 30 perc | 15 perc | 45 perc |
| kilogramm | 100 dkg | 50 dkg | 25 dkg | 75 dkg |
| méter | 100 cm | 50 cm | 25 cm | 75 cm |

Mindig ugyanúgy számolunk: a **felét** 2-vel, a **negyedét** 4-gyel osztva kapjuk; a háromnegyed három negyed.`,
  },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `**Másfél** = egy egész és még egy fél. A boltban, a mérlegen és az üdítősüvegen ezt gyakran **tizedesvesszővel** írják:
- **1,5 liter** = másfél liter (1 liter és fél liter; a fél liter 5 dl);
- **0,5 kg** = fél kiló;
- **2,5 m** = két és fél méter.

A vessző előtti szám az egészek száma, a vessző utáni **5** itt azt jelenti: még egy fél.`,
  },

  // ── 8. Tizedes törtek ──────────────────────────────────────
  { type: 'section', title: 'Tizedes törtek', levels: FELSO },
  {
    type: 'definition',
    term: 'Tizedes tört',
    levels: FELSO,
    body: `A tizedes tört a helyiérték-rendszer folytatása a vesszőtől jobbra: az egyesek után a **tizedek** ($\\frac{1}{10} = 0{,}1$), a **századok** ($\\frac{1}{100} = 0{,}01$), az **ezredek** ($\\frac{1}{1000} = 0{,}001$) következnek. Minden helyiérték a tőle balra lévőnek a tizede.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <DecimalPlaceTable numbers={['23,407', '5,6', '0,08']} />,
    caption: '$23{,}407$ = 2 tízes + 3 egyes + 4 tized + 0 század + 7 ezred, kiolvasva: huszonhárom egész négyszázhét ezred.',
  },
  {
    type: 'rule',
    title: 'Tizedes törtek összehasonlítása',
    levels: FELSO,
    body: `Írd a számokat egymás alá **vessző a vessző alá**, és balról jobbra haladva hasonlítsd össze a jegyeket. A tört végére írt nullák nem változtatnak az értéken: $0{,}7 = 0{,}70 = 0{,}700$.

*Szemléltetés:* $0{,}7$ vagy $0{,}65$? Írjuk így: $0{,}70$ és $0{,}65$. A tizedeknél $7 > 6$, tehát $0{,}7 > 0{,}65$.`,
  },
  {
    type: 'mistake',
    title: '„Amelyikben több jegy van, az a nagyobb”',
    levels: FELSO,
    wrong: `„$0{,}65 > 0{,}7$, mert $65 > 7$.”`,
    why: `A vessző utáni jegyek nem egy egész számot alkotnak, hanem tizedeket, századokat jelentenek. A $0{,}7$ 7 tized, vagyis 70 század, a $0{,}65$ csak 65 század.`,
    right: `$0{,}7 > 0{,}65$. Hasonlítsd össze a jegyeket **helyiértékenként**, vagy egészítsd ki nullákkal ugyanannyi jegyre.`,
  },
  {
    type: 'rule',
    title: 'Összeadás, kivonás',
    levels: FELSO,
    body: `Ugyanúgy, mint az egész számoknál, csak **vessző a vessző alá** kerüljön (vagyis tized a tized alá, század a század alá). A hiányzó helyekre nyugodtan írj 0-t:

$$
12{,}5 + 3{,}78 = 12{,}50 + 3{,}78 = 16{,}28 \\qquad 7 - 2{,}35 = 7{,}00 - 2{,}35 = 4{,}65
$$`,
  },
  {
    type: 'rule',
    title: 'Szorzás és osztás 10-zel, 100-zal, 1000-rel',
    levels: FELSO,
    body: `- **Szorzáskor** a tizedesvessző annyi hellyel lép **jobbra**, ahány 0 van a szorzóban: $3{,}25 \\cdot 100 = 325$.
- **Osztáskor** annyi hellyel lép **balra**: $4{,}7 : 100 = 0{,}047$ (a hiányzó helyekre 0 kerül).

*Miért?* 10-zel szorozva minden jegy egy helyiértékkel feljebb lép: a tizedekből egyesek, a századokból tizedek lesznek.`,
  },
  {
    type: 'rule',
    title: 'Szorzás tizedes törttel',
    levels: FELSO,
    body: `Szorozd össze a számokat úgy, mintha nem volna bennük vessző, majd az eredményben annyi tizedesjegyet jelölj ki, **ahány a tényezőkben összesen** volt.

*Szemléltetés:* $0{,}3 \\cdot 0{,}4$: $3 \\cdot 4 = 12$, a tényezőkben összesen 2 tizedesjegy van, tehát $0{,}12$. (Ellenőrzés törtekkel: $\\frac{3}{10} \\cdot \\frac{4}{10} = \\frac{12}{100}$.) Hasonlóan $2{,}5 \\cdot 1{,}2$: $25 \\cdot 12 = 300$, két tizedesjegy, tehát $3{,}00 = 3$.`,
  },
  {
    type: 'rule',
    title: 'Osztás tizedes törttel',
    levels: FELSO,
    body: `- **Egész számmal** úgy osztunk, mint az egészeknél; amikor az osztásban a vesszőhöz érünk, a hányadosba is kitesszük a vesszőt: $7{,}2 : 3 = 2{,}4$.
- **Tizedes törttel** osztás előtt szorozd meg az osztandót **és** az osztót is ugyanannyi 10-zel, hogy az osztó egész legyen: $4{,}8 : 0{,}6 = 48 : 6 = 8$.

*Miért szabad?* Ha az osztandót és az osztót ugyanazzal a számmal szorozzuk, a hányados nem változik (ugyanúgy, mint a tört bővítésénél).`,
  },

  // ── 9. Átváltás ────────────────────────────────────────────
  { type: 'section', title: 'Tört és tizedes tört átváltása', levels: FELSO },
  {
    type: 'rule',
    title: 'Tizedes tört → közönséges tört',
    levels: FELSO,
    body: `Olvasd ki a tizedes törtet, és írd fel úgy, ahogy hangzik; utána egyszerűsíts:

$$
0{,}35 = \\frac{35}{100} = \\frac{7}{20} \\qquad 2{,}4 = \\frac{24}{10} = \\frac{12}{5} = 2\\frac{2}{5}
$$`,
  },
  {
    type: 'rule',
    title: 'Közönséges tört → tizedes tört',
    levels: FELSO,
    body: `- **Bővítéssel**, ha a nevező 10, 100, 1000 lehet: $\\frac{3}{4} = \\frac{75}{100} = 0{,}75$; $\\frac{7}{20} = \\frac{35}{100} = 0{,}35$.
- **Osztással** mindig működik (a törtvonal osztás!): $\\frac{3}{8} = 3 : 8 = 0{,}375$.

Ezeket érdemes fejből tudni:

| $\\frac{1}{2}$ | $\\frac{1}{4}$ | $\\frac{3}{4}$ | $\\frac{1}{5}$ | $\\frac{2}{5}$ | $\\frac{1}{8}$ | $\\frac{1}{10}$ |
|---|---|---|---|---|---|---|
| $0{,}5$ | $0{,}25$ | $0{,}75$ | $0{,}2$ | $0{,}4$ | $0{,}125$ | $0{,}1$ |`,
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `Vannak törtek, amelyeknél az osztás **sosem ér véget**: $\\frac{1}{3} = 1 : 3 = 0{,}333\\ldots$ (a 3-as jegy a végtelenségig ismétlődik). Ilyenkor kényelmesebb **közönséges törttel** számolni.`,
  },
  {
    type: 'definition',
    term: 'Véges és végtelen szakaszos tizedes tört',
    levels: NYOLCADIK,
    body: `- **Véges tizedes tört:** véges sok tizedesjegye van, pl. $\\frac{3}{8} = 0{,}375$.
- **Végtelen szakaszos tizedes tört:** a tizedesjegyek egy csoportja (a **szakasz**) a végtelenségig ismétlődik. Jelölése: a szakasz első és utolsó jegye fölé pontot teszünk.

$$
\\frac{1}{3} = 0{,}333\\ldots = 0{,}\\dot{3} \\qquad \\frac{3}{11} = 0{,}2727\\ldots = 0{,}\\dot{2}\\dot{7} \\qquad \\frac{5}{6} = 0{,}8333\\ldots = 0{,}8\\dot{3}
$$

(Létezik végtelen, **nem** szakaszos tizedes tört is, például a $\\pi = 3{,}14159\\ldots$; ilyen szám törtként nem írható fel.)`,
  },
  {
    type: 'rule',
    title: 'Miért ismétlődik a szakasz?',
    levels: NYOLCADIK,
    body: `Nézzük az $1 : 7$ osztást! Minden lépésben a maradék csak 0, 1, 2, 3, 4, 5 vagy 6 lehet. Ha egyszer 0 lesz, az osztás véget ér (véges tizedes tört). Ha soha, akkor legfeljebb 6 lépés után egy maradék **ismétlődik**, és onnan minden elölről kezdődik.

| lépés | osztás | jegy | maradék |
|---|---|---|---|
| 1. | $10 : 7$ | 1 | 3 |
| 2. | $30 : 7$ | 4 | 2 |
| 3. | $20 : 7$ | 2 | 6 |
| 4. | $60 : 7$ | 8 | 4 |
| 5. | $40 : 7$ | 5 | 5 |
| 6. | $50 : 7$ | 7 | **1** |

A 6. lépés maradéka ugyanaz (1), amivel kezdtünk, ezért $\\frac{1}{7} = 0{,}142857142857\\ldots = 0{,}\\dot{1}4285\\dot{7}$.`,
  },
  {
    type: 'rule',
    title: 'Mikor véges a tizedes tört?',
    levels: NYOLCADIK,
    body: `Írd a törtet **legegyszerűbb alakba**, és bontsd a nevezőt prímtényezőkre. A tört akkor és csak akkor **véges** tizedes tört, ha a nevezőnek **csak 2 és 5** prímtényezője van.

- $\\frac{7}{40}$: $40 = 2^3 \\cdot 5$, tehát véges: $\\frac{7}{40} = \\frac{175}{1000} = 0{,}175$.
- $\\frac{7}{30}$: $30 = 2 \\cdot 3 \\cdot 5$, a 3 miatt végtelen szakaszos: $0{,}2\\dot{3}$.

*Miért?* A véges tizedes tört nevezője 10, 100, 1000… lehet, és ezek prímtényezői csak a 2 és az 5. (A prímtényezős felbontást a *Prímszámok, LNKO, LKKT* altéma tanítja.)`,
  },
  {
    type: 'mistake',
    title: 'Egyszerűsítés nélkül döntöttünk',
    levels: NYOLCADIK,
    wrong: `„A $\\frac{9}{12}$ végtelen szakaszos tizedes tört, mert $12 = 2^2 \\cdot 3$, és van benne 3-as.”`,
    why: `A szabály csak a **legegyszerűbb alakú** törtre érvényes. A 9 és a 12 egyszerűsíthető 3-mal.`,
    right: `$\\frac{9}{12} = \\frac{3}{4}$, és $4 = 2^2$, tehát véges: $0{,}75$.`,
  },
  {
    type: 'rule',
    title: 'Szakaszos tizedes tört átírása törtté',
    levels: NYOLCADIK,
    body: `Egyszerű esetekben (ha a szakasz rögtön a vessző után kezdődik):

$$
0{,}\\dot{a} = \\frac{a}{9} \\qquad 0{,}\\dot{a}\\dot{b} = \\frac{ab}{99}
$$

(ahol $ab$ a kétjegyű szakasz). Például $0{,}\\dot{3} = \\frac{3}{9} = \\frac{1}{3}$ és $0{,}\\dot{2}\\dot{7} = \\frac{27}{99} = \\frac{3}{11}$.

*Miért?* Legyen $x = 0{,}2727\\ldots$ Ekkor $100x = 27{,}2727\\ldots$ A kettő különbségében a végtelen „farok” kiesik: $99x = 27$, így $x = \\frac{27}{99}$.`,
  },

  // ── 10. Negatív törtek, összetett kifejezések ──────────────
  { type: 'section', title: 'Negatív törtek és összetett kifejezések', levels: NYOLCADIK },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A negatív törtekkel ugyanazok az **előjelszabályok** érvényesek, mint az egész számoknál (lásd a *Műveletek, műveleti sorrend, egész számok* altémát). Az előjel állhat a tört előtt, a számlálóban vagy a nevezőben, az érték ugyanaz:

$$
-\\frac{3}{4} = \\frac{-3}{4} = \\frac{3}{-4} \\qquad \\frac{-6}{-8} = \\frac{3}{4}
$$`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `*Szemléltetés:* $-\\frac{2}{3} + \\frac{1}{4} = -\\frac{8}{12} + \\frac{3}{12} = -\\frac{5}{12}$; $\\left(-\\frac{3}{4}\\right) \\cdot \\left(-\\frac{2}{9}\\right) = \\frac{6}{36} = \\frac{1}{6}$; $\\left(-\\frac{5}{6}\\right) : \\frac{5}{12} = -\\frac{5}{6} \\cdot \\frac{12}{5} = -2$.

Összehasonlításnál a negatív számok között az a nagyobb, amelyik **közelebb van a 0-hoz**: $-\\frac{2}{3} < -\\frac{1}{2}$, mert $\\frac{2}{3} > \\frac{1}{2}$.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <FractionNumberLine
        from={-1}
        to={1}
        ticks={6}
        marks={[
          { value: -2 / 3, label: { n: 2, d: 3, neg: true } },
          { value: -1 / 2, label: { n: 1, d: 2, neg: true }, below: true },
          { value: 1 / 2, label: { n: 1, d: 2 } },
          { value: 2 / 3, label: { n: 2, d: 3 }, below: true },
        ]}
      />
    ),
    caption: 'A $-\\frac{2}{3}$ balra van a $-\\frac{1}{2}$-től, tehát kisebb; a pozitív oldalon fordítva.',
  },
  {
    type: 'rule',
    title: 'Műveleti sorrend törtekkel is',
    levels: NYOLCADIK,
    body: `1. zárójelek (belülről kifelé);
2. hatványozás;
3. szorzás és osztás balról jobbra;
4. összeadás és kivonás balról jobbra.

*Szemléltetés:* $\\frac{1}{2} + \\frac{1}{2} \\cdot \\frac{1}{3} = \\frac{1}{2} + \\frac{1}{6} = \\frac{2}{3}$, és **nem** $\\left(\\frac{1}{2} + \\frac{1}{2}\\right) \\cdot \\frac{1}{3} = \\frac{1}{3}$.`,
  },
  {
    type: 'definition',
    term: 'Emeletes tört',
    levels: NYOLCADIK,
    body: `Olyan tört, amelynek a számlálójában vagy nevezőjében is tört áll. A **fő törtvonal** zárójelként viselkedik: előbb a számlálót és a nevezőt számoljuk ki külön, végül osztunk.

$$
\\frac{\\frac{1}{2} + \\frac{1}{3}}{\\frac{5}{6} - \\frac{1}{2}} = \\frac{\\frac{5}{6}}{\\frac{1}{3}} = \\frac{5}{6} : \\frac{1}{3} = \\frac{5}{6} \\cdot 3 = \\frac{5}{2}
$$`,
  },
  {
    type: 'rule',
    title: 'Tört vagy tizedes tört alakban számoljak?',
    levels: NYOLCADIK,
    body: `| Ha a kifejezésben… | akkor… |
|---|---|
| csak tizedes törtek vannak, és csak összeadás/kivonás | számolj **tizedes törtekkel** |
| törtek és tizedes törtek **vegyesen** vannak | írd át a tizedes törteket **közönséges törtté** ($0{,}25 = \\frac{1}{4}$) |
| harmadok, hatodok, hetedek… szerepelnek | **közönséges törttel** számolj, mert ezek tizedes alakja végtelen |
| sok szorzás, osztás van | közönséges törttel: így egyszerűsíteni is tudsz |

*Szemléltetés:* $0{,}25 + \\frac{1}{3} = \\frac{1}{4} + \\frac{1}{3} = \\frac{3}{12} + \\frac{4}{12} = \\frac{7}{12}$.`,
  },

  // ── Összefoglaló, önellenőrzés ─────────────────────────────
  {
    type: 'summary',
    levels: NEGYEDIK,
    items: [
      `A tört az egész **egyenlő** részeiről szól: a **nevező** megmondja, hány részre vágtuk, a **számláló**, hogy hány részt veszünk.`,
      `Az egész is tört: $\\frac{4}{4} = 1$. Ugyanaz a rész többféleképpen is felírható: $\\frac{1}{2} = \\frac{2}{4}$.`,
      `Egyenlő nevezőnél a **nagyobb számlálójú**, egyenlő számlálónál a **kisebb nevezőjű** tört a nagyobb.`,
      `Egyenlő nevezőjű törteknél a **számlálókat** adjuk össze, a nevező **marad**.`,
      `A 24 háromnegyede: $24 : 4 = 6$, majd $6 \\cdot 3 = 18$ (osztunk a nevezővel, szorzunk a számlálóval).`,
      `Fél óra = 30 perc, negyed óra = 15 perc, negyed kiló = 25 dkg; 1,5 liter = másfél liter.`,
    ],
  },
  { type: 'summary', levels: HATODIK, items: SUMMARY_FELSO },
  {
    type: 'summary',
    levels: NYOLCADIK,
    items: [
      ...SUMMARY_FELSO,
      `Legegyszerűbb alakban a tört **véges** tizedes tört, ha a nevező prímtényezői csak 2 és 5; különben **végtelen szakaszos**. $0{,}\\dot{a} = \\frac{a}{9}$, $0{,}\\dot{a}\\dot{b} = \\frac{ab}{99}$.`,
      `Negatív törteknél az egész számok **előjelszabályai**, összetett kifejezésekben a **műveleti sorrend** érvényes; vegyes alakban többnyire közönséges törttel érdemes számolni.`,
    ],
  },
  {
    type: 'check',
    questions: [
      {
        question: `Mit mutat meg a tört **nevezője**?`,
        options: ['Hány részt vettünk', 'Hány egyenlő részre osztottuk az egészet', 'Mekkora az egész'],
        correct: 1,
        feedback: `A nevező (a törtvonal alatt) mondja meg, hány **egyenlő** részre osztottuk az egészet; a számláló pedig azt, hány ilyen részt vettünk.`,
      },
      {
        question: `Melyik a nagyobb: $\\frac{1}{3}$ vagy $\\frac{1}{5}$?`,
        options: ['$\\frac{1}{3}$', '$\\frac{1}{5}$', 'Egyenlők'],
        correct: 0,
        feedback: `Ugyanannyi (1) részt veszünk, de harmadokra vágva nagyobbak a darabok, mint ötödökre vágva. Ezért $\\frac{1}{3} > \\frac{1}{5}$.`,
      },
      {
        question: `Hány negyed van egy egészben?`,
        levels: NEGYEDIK,
        options: ['2', '4', '8'],
        correct: 1,
        feedback: `Az egészet 4 egyenlő részre osztva 4 negyedet kapunk: $\\frac{4}{4} = 1$.`,
      },
      {
        question: `Hány perc a negyed óra?`,
        levels: NEGYEDIK,
        options: ['15 perc', '25 perc', '4 perc'],
        correct: 0,
        feedback: `Egy óra 60 perc, ennek negyede $60 : 4 = 15$ perc.`,
      },
      {
        question: `Mit csinálunk egy tört **bővítésekor**?`,
        levels: FELSO,
        options: [
          'A számlálóhoz és a nevezőhöz ugyanazt a számot adjuk',
          'A számlálót és a nevezőt ugyanazzal a számmal szorozzuk',
          'Csak a számlálót szorozzuk',
        ],
        correct: 1,
        feedback: `Bővítéskor a számlálót és a nevezőt is ugyanazzal a (nem 0) számmal szorozzuk, így a tört értéke nem változik.`,
      },
      {
        question: `Melyik műveletnél **kell** közös nevező?`,
        levels: FELSO,
        options: ['Szorzásnál', 'Osztásnál', 'Összeadásnál'],
        correct: 2,
        feedback: `Összeadni és kivonni csak egyforma darabokat (azonos nevezőjű törteket) lehet. Szorzásnál és osztásnál nincs rá szükség.`,
      },
      {
        question: `Melyik tört írható fel **véges** tizedes törtként?`,
        levels: NYOLCADIK,
        options: ['$\\frac{5}{12}$', '$\\frac{7}{40}$', '$\\frac{4}{15}$'],
        correct: 1,
        feedback: `Mindhárom legegyszerűbb alakú. $40 = 2^3 \\cdot 5$, ezért $\\frac{7}{40} = 0{,}175$ véges. A 12 és a 15 nevezőben ott a 3, ezért azok végtelen szakaszosak.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Lépésenként megoldott példák az egyszerűtől a felvételi szintig, tipikus hibákkal és pontozott felvételi feladatokkal.`,
  },
];
