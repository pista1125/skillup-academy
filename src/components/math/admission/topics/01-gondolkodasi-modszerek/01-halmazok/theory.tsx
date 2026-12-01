import type { ExamType, LessonBlock } from '../../../types';
import { TwoSetLayout, VennDiagram, VennPanels } from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

const SUMMARY_FELSO = [
  `A **halmaz** jól meghatározott dolgok összessége; minden dologról el kell tudni dönteni, hogy **eleme-e**.`,
  `**Metszet** ($A \\cap B$): a közös elemek („és”). **Unió** ($A \\cup B$): ami legalább az egyikben benne van („vagy”). **Különbség** ($A \\setminus B$): ami $A$-ban benne van, de $B$-ben nincs.`,
  `$B$ **részhalmaza** $A$-nak, ha $B$ minden eleme $A$-nak is eleme. Az **üres halmaznak** nincs eleme.`,
  `A Venn-diagramot **belülről kifelé** töltsd ki: először a közös részt, aztán a „csak” részeket, végül a körökön kívüli részt.`,
  `Az unió elemszámánál a közös részt **egyszer le kell vonni**, mert a két halmaz elemszámában kétszer szerepel.`,
];

/**
 * 1.1 Halmazok – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const halmazokTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `Sokszor kell dolgokat **csoportokba** rendezni: kik sportolnak, kik zenélnek, melyik szám páros, melyik nagyobb 10-nél. Ilyenkor nagyon sokat segít egy egyszerű rajz: a **Venn-diagram**. Ebben a leckében megtanulod, hogyan kell elemeket beírni a diagramba, és hogyan lehet róla adatokat leolvasni.`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `A halmazok a matematika „rendszerező dobozai”. Segítségükkel pontosan le tudjuk írni, mi tartozik egy csoportba és mi nem, mi a közös két csoportban, és mi van csak az egyikben. A felvételin a halmazos feladatok többnyire **szöveges helyzetek**: egy osztály tanulói, szakkörök, nyelvek. A kulcs mindig ugyanaz: egy jól kitöltött **Venn-diagram**.`,
  },

  // ── 1. Halmaz és elem ──────────────────────────────────────
  { type: 'section', title: 'Halmaz és elem' },
  {
    type: 'definition',
    term: 'Csoport (halmaz)',
    levels: NEGYEDIK,
    body: `Dolgok egy csoportja, amelyeket valamilyen **közös tulajdonság** fog össze. Például: *az osztály szemüveges tanulói*, *a páros számok*, *a piros golyók*.
A csoportba tartozó dolgokat a csoport **elemeinek** hívjuk.`,
  },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `Egy csoport akkor jó, ha **minden dologról egyértelműen eldönthető**, hogy beletartozik-e. Ehhez egyetlen kérdést kell feltenni: *„Igaz rá a tulajdonság?”* Ha igen, a csoportba kerül; ha nem, kimarad.

*Szemléltetés:* „páros számok” csoportja: a 8 benne van (8 páros), a 7 nincs benne.`,
  },
  {
    type: 'definition',
    term: 'Halmaz, elem',
    levels: FELSO,
    body: `A **halmaz** jól meghatározott dolgok összessége. A halmazhoz tartozó dolgok a halmaz **elemei**. „Jól meghatározott” azt jelenti, hogy bármiről **egyértelműen eldönthető**, hogy eleme-e a halmaznak, vagy nem.
A halmazokat nagybetűvel jelöljük: $A$, $B$, $H$…`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Jelölés:** ha $3$ eleme az $A$ halmaznak, azt így írjuk: $3 \\in A$. Ha a $4$ nem eleme: $4 \\notin A$.`,
  },
  {
    type: 'mistake',
    title: '„A szép számok halmaza”',
    levels: FELSO,
    wrong: `„Legyen $A$ a szép számok halmaza.”`,
    why: `Az, hogy egy szám „szép”-e, ízlés kérdése: nem dönthető el **egyértelműen**, hogy a 7 eleme-e. Ezért ez nem halmaz.`,
    right: `Pontos tulajdonság kell, például: „a 20-nál kisebb prímszámok halmaza”. Erről bármely számnál eldönthető, hogy benne van-e.`,
  },

  // ── 2. Megadás és ábrázolás ────────────────────────────────
  { type: 'section', title: 'Halmazok megadása és ábrázolása' },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `Egy csoportot kétféleképpen mondhatunk meg:
- **Felsoroljuk** az elemeit: *2, 4, 6, 8*.
- Megmondjuk a **közös tulajdonságot**: *a 10-nél kisebb páros számok*.

Rajzban a csoportot egy **zárt vonallal** (körrel) jelöljük: ami a csoportba tartozik, a körön **belülre** kerül, ami nem, az **kívülre**.`,
  },
  {
    type: 'rule',
    title: 'Kétféle megadás',
    levels: FELSO,
    body: `1. **Elemek felsorolásával**, kapcsos zárójelben: $A = \\{2;\\ 4;\\ 6;\\ 8\\}$. Az elemek sorrendje nem számít, és minden elemet csak egyszer írunk le.
2. **Tulajdonsággal:** $A$ = a 10-nél kisebb pozitív páros számok halmaza.

Kevés elemnél a felsorolás áttekinthető, sok (vagy végtelen sok) elemnél a tulajdonság a jobb.`,
  },
  {
    type: 'figure',
    figure: <VennDiagram sets={['10-nél kisebb páros számok']} universe="" values={{ A: [2, 4, 6, 8], none: [3, 7, 12] }} maxWidth={320} />,
    caption: 'A kör belsejében a csoport (halmaz) elemei vannak. A 3, a 7 és a 12 nem tartozik bele, ezért a körön kívül áll.',
  },
  {
    type: 'text',
    levels: FELSO,
    body: `Ezt a rajzot **Venn-diagramnak** hívjuk. A téglalap azt mutatja, **milyen dolgok közül** válogatunk (például: az 1 és 12 közötti egész számok közül), a kör a halmazt.`,
  },

  // ── 3. Két halmaz Venn-diagramja ───────────────────────────
  { type: 'section', title: 'Két halmaz Venn-diagramja' },
  {
    type: 'text',
    body: `Ha **két tulajdonságot** vizsgálunk egyszerre, két kört rajzolunk, amelyek **egymásba nyúlnak** (metszik egymást). Így a rajz négy részre bomlik, és minden dolog pontosan az egyik részbe kerül.`,
  },
  {
    type: 'figure',
    figure: (
      <VennDiagram
        sets={['sportol', 'zenél']}
        universe="az osztály tanulói"
        regionNames={{ A: 'csak sportol', AB: 'mindkettő', B: 'csak zenél', none: 'egyik sem' }}
        highlight={['AB']}
      />
    ),
    caption: 'A két kör négy részre osztja a téglalapot. A kiemelt közös részben azok vannak, akik sportolnak **és** zenélnek is.',
  },
  {
    type: 'rule',
    title: 'Hova kerül egy elem? Két kérdés',
    levels: NEGYEDIK,
    body: `Minden elemnél tedd fel a két kérdést: *„Igaz rá az első tulajdonság?”* és *„Igaz rá a második?”*

| 1. tulajdonság | 2. tulajdonság | Hova kerül? |
|---|---|---|
| igen | igen | a **közös részbe** (mindkét körbe) |
| igen | nem | az első körbe, de a közös részen kívülre |
| nem | igen | a második körbe, de a közös részen kívülre |
| nem | nem | **mindkét körön kívülre** |`,
  },
  {
    type: 'rule',
    title: 'Hova kerül egy elem? Két kérdés',
    levels: FELSO,
    body: `Minden elemnél két kérdés: eleme-e $A$-nak, és eleme-e $B$-nek?

| eleme $A$-nak? | eleme $B$-nek? | tartomány |
|---|---|---|
| igen | igen | közös rész (**mindkettő**) |
| igen | nem | **csak $A$** |
| nem | igen | **csak $B$** |
| nem | nem | **egyik sem** (a körökön kívül) |

Mivel minden elemre pontosan egy sor igaz, minden elem **pontosan egy** tartományba kerül.`,
  },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `**Az „és” szó** a közös részt jelenti: aki sportol **és** zenél, az mindkét körben benne van.
**A „nem” szó** azt jelenti, hogy a körön **kívül** keresünk: aki **nem** sportol, az a „sportol” körön kívül van. Ő vagy csak zenél, vagy egyiket sem csinálja!

*Szemléltetés:* „sportol, de nem zenél” = a „sportol” kör, a közös rész nélkül.`,
  },
  {
    type: 'mistake',
    title: '„Aki sportol, az nem lehet a közös részben”',
    levels: NEGYEDIK,
    wrong: `„Lili sportol és zenél is. A »sportol« körbe kell írni, nem a közepére, mert sportol.”`,
    why: `A közös rész **mindkét körhöz** hozzátartozik. Aki ott van, az sportol is, zenél is.`,
    right: `Lili a **közös részbe** kerül. Ha megszámoljuk, kik sportolnak, a közös részben állókat is be kell számolni.`,
  },

  // ── 4. Részhalmaz és üres halmaz ───────────────────────────
  { type: 'section', title: 'Részhalmaz és üres halmaz', levels: FELSO },
  {
    type: 'definition',
    term: 'Részhalmaz',
    levels: FELSO,
    body: `$B$ **részhalmaza** $A$-nak, ha $B$ **minden eleme** $A$-nak is eleme.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Jelölés:** $B \\subseteq A$. Minden halmaz részhalmaza önmagának, és az üres halmaz minden halmaznak részhalmaza. Ha $B$ részhalmaza $A$-nak, de nem egyenlő vele, akkor **valódi részhalmaz**: $B \\subset A$.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <TwoSetLayout mode="subset" a={{ label: 'A: 12 osztói', elements: [3, 6, 12] }} b={{ label: 'B: 4 osztói', elements: [1, 2, 4] }} />,
    caption: 'A 4 osztói (1, 2, 4) mind osztói a 12-nek is, ezért a $B$ kör teljesen az $A$-n belül van. Az $A$ többi eleme: 3, 6, 12.',
  },
  {
    type: 'text',
    levels: FELSO,
    body: `*Szemléltetés:* a szemüveges lányok halmaza részhalmaza az osztály lányai halmazának. Fordítva nem igaz: nem minden lány szemüveges.`,
  },
  {
    type: 'definition',
    term: 'Üres halmaz',
    levels: FELSO,
    body: `Az a halmaz, amelynek **nincs egyetlen eleme sem**. Jele: $\\emptyset$ vagy $\\{\\ \\}$.

*Szemléltetés:* a 10-nél nagyobb egyjegyű számok halmaza üres.`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `Ha két halmaznak **nincs közös eleme**, akkor a Venn-diagramon a közös rész üres. Ilyenkor a két kört rajzolhatjuk külön is:`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <TwoSetLayout mode="disjoint" a={{ label: 'páros számok', elements: [2, 4, 6] }} b={{ label: 'páratlan számok', elements: [1, 3, 5] }} />,
    caption: 'Az 1–6 számok közül a párosak és a páratlanok: nincs olyan szám, amely egyszerre páros és páratlan.',
  },

  // ── 5. Halmazműveletek ─────────────────────────────────────
  { type: 'section', title: 'Halmazműveletek', levels: FELSO },
  {
    type: 'text',
    levels: FELSO,
    body: `Két halmazból újabb halmazokat készíthetünk. Mindegyik a Venn-diagram egy-egy **színezett részének** felel meg, és mindegyikhez tartozik egy hétköznapi szó.`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: (
      <VennPanels
        panels={[
          { venn: { sets: ['A', 'B'], highlight: ['AB'] }, caption: 'metszet: A ∩ B' },
          { venn: { sets: ['A', 'B'], highlight: ['A', 'AB', 'B'] }, caption: 'unió: A ∪ B' },
          { venn: { sets: ['A', 'B'], highlight: ['A'] }, caption: 'különbség: A \\ B' },
        ]}
      />
    ),
    caption: 'A három művelet a Venn-diagramon.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <VennPanels
        columns={2}
        panels={[
          { venn: { sets: ['A', 'B'], universe: '', highlight: ['AB'] }, caption: 'A ∩ B' },
          { venn: { sets: ['A', 'B'], universe: '', highlight: ['A', 'AB', 'B'] }, caption: 'A ∪ B' },
          { venn: { sets: ['A', 'B'], universe: '', highlight: ['A'] }, caption: 'A \\ B' },
          { venn: { sets: ['A', 'B'], universe: '', highlight: ['B', 'none'] }, caption: 'Ā (A komplementere)' },
        ]}
      />
    ),
    caption: 'A négy művelet a Venn-diagramon; a téglalap az alaphalmaz.',
  },
  {
    type: 'rule',
    title: 'Metszet, unió, különbség',
    levels: FELSO,
    body: `| Művelet | Jele | Mit tartalmaz? | Hétköznapi szó |
|---|---|---|---|
| **metszet** | $A \\cap B$ | a **közös** elemeket | „$A$ **és** $B$”, „mindkettő” |
| **unió** | $A \\cup B$ | azokat, amelyek **legalább az egyikben** benne vannak | „$A$ **vagy** $B$”, „legalább az egyik” |
| **különbség** | $A \\setminus B$ | $A$ azon elemeit, amelyek **nincsenek** $B$-ben | „$A$, **de nem** $B$”, „csak $A$” |

*Szemléltetés:* $A = \\{1;\\ 2;\\ 3;\\ 4\\}$, $B = \\{3;\\ 4;\\ 5\\}$. Ekkor $A \\cap B = \\{3;\\ 4\\}$, $A \\cup B = \\{1;\\ 2;\\ 3;\\ 4;\\ 5\\}$, $A \\setminus B = \\{1;\\ 2\\}$, $B \\setminus A = \\{5\\}$.`,
  },
  {
    type: 'mistake',
    title: 'A „vagy” kizárja a „mindkettőt”?',
    levels: FELSO,
    wrong: `„Az unióba azok tartoznak, akik vagy sportolnak, vagy zenélnek. Aki mindkettőt csinálja, az nincs benne.”`,
    why: `A matematikában a „vagy” **megengedő**: legalább az egyik teljesül, de teljesülhet mindkettő is.`,
    right: `Az unióban a közös rész is benne van. Ha valóban „csak az egyiket” keressük, azt a feladat így mondja: „**pontosan az egyiket**”. Ez a két „csak” rész együtt.`,
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `**Figyelj a sorrendre a különbségnél!** Az $A \\setminus B$ és a $B \\setminus A$ más halmaz: az első a „csak $A$”, a második a „csak $B$” rész.`,
  },
  {
    type: 'definition',
    term: 'Alaphalmaz és komplementer',
    levels: NYOLCADIK,
    body: `Az **alaphalmaz** ($U$) azoknak a dolgoknak a halmaza, amelyek közül a feladatban válogatunk (pl. az osztály tanulói, vagy az 1 és 20 közötti egészek). A Venn-diagramon ez a **téglalap**.

Az $A$ halmaz **komplementere** ($\\overline{A}$) az alaphalmaz azon elemeinek halmaza, amelyek **nem** elemei $A$-nak: $\\overline{A} = U \\setminus A$. Hétköznapi szóval: „**nem** $A$”.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A komplementer **az alaphalmaztól függ**. Ha $A$ a páros számok halmaza, akkor az $U = \\{1;\\ 2;\\ …;\\ 10\\}$ alaphalmazban $\\overline{A} = \\{1;\\ 3;\\ 5;\\ 7;\\ 9\\}$; ha viszont az alaphalmaz az 1–20 számok, akkor $\\overline{A}$-nak 10 eleme van. Ezért kell mindig tudni, mi az alaphalmaz.

Gyakran használt kapcsolat: az „egyik sem” tartomány az unió komplementere, $\\overline{A \\cup B}$.`,
  },
  {
    type: 'rule',
    title: 'Jelölések egy helyen',
    levels: NYOLCADIK,
    body: `| Jelölés | Kiolvasva |
|---|---|
| $x \\in A$ / $x \\notin A$ | $x$ eleme / nem eleme $A$-nak |
| $B \\subseteq A$ | $B$ részhalmaza $A$-nak |
| $B \\subset A$ | $B$ valódi részhalmaza $A$-nak |
| $A \\cap B$ | $A$ és $B$ metszete |
| $A \\cup B$ | $A$ és $B$ uniója |
| $A \\setminus B$ | $A$ és $B$ különbsége |
| $\\overline{A}$ | $A$ komplementere (az alaphalmazra nézve) |
| $\\emptyset$ | üres halmaz |
| $\\lvert A \\rvert$ | $A$ elemeinek száma |`,
  },

  // ── 6. Kitöltés belülről kifelé ────────────────────────────
  { type: 'section', title: 'A Venn-diagram kitöltése: belülről kifelé' },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `Ha **elemeket** kell beírni, menj végig rajtuk egyenként, és mindegyiknél tedd fel a két kérdést (lásd fent). Egy elemet csak **egy helyre** írj!

Sokszor azonban nem elemeket, hanem **számokat** kapunk: „12-en járnak énekkarra, 9-en focira, 4-en mindkettőre.” Ilyenkor az a fontos, hogy a 12 **nem** a „csak énekkar” rész, hiszen a 12 énekkaros között ott van az a 4 is, aki focizik is.`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `A szöveges feladatok adatai általában **egész köröket** adnak meg („12-en járnak énekkarra”), a diagram tartományaiba viszont a „**csak**” értékek kerülnek. A közös rész mindkét körhöz hozzátartozik, ezért azt kell először tudni.`,
  },
  {
    type: 'rule',
    title: 'Belülről kifelé',
    body: `1. **A közös rész** (mindkettő) kerül be elsőként.
2. Utána a **„csak” részek:** a kör teljes számából vond le a közös részt.
3. Végül a **körökön kívüli rész** (egyik sem): az összes létszámból vond le a körökben lévőket.`,
  },
  {
    type: 'figure',
    figure: (
      <VennPanels
        panels={[
          { venn: { sets: ['ének: 10', 'foci: 7'], universe: '', values: { AB: 3 }, highlight: ['AB'] }, caption: '1. közös rész' },
          { venn: { sets: ['ének: 10', 'foci: 7'], universe: '', values: { A: 7, AB: 3, B: 4 }, highlight: ['A', 'B'] }, caption: '2. „csak” részek' },
          { venn: { sets: ['ének: 10', 'foci: 7'], universe: '', values: { A: 7, AB: 3, B: 4, none: 6 }, highlight: ['none'] }, caption: '3. egyik sem' },
        ]}
      />
    ),
    caption: '20 tanuló: 10 énekkaros, 7 focista, 3 mindkettő. Csak ének: $10 - 3 = 7$; csak foci: $7 - 3 = 4$; egyik sem: $20 - (7 + 3 + 4) = 6$.',
  },
  {
    type: 'text',
    body: `**Miért nem fordítva?** Ha a 10-et írnád a „csak ének” részbe, a 3 közös tanulót kétszer írnád be: egyszer a 10-ben, egyszer középen. A diagram minden tanulót **pontosan egyszer** tartalmazzon!`,
  },

  // ── 7. Megszámolás ─────────────────────────────────────────
  { type: 'section', title: 'Megszámolás: ne számold kétszer a közös részt!' },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `Ha a diagram ki van töltve, a kérdésekre **a részek összeadásával** válaszolunk:
- „Hányan járnak énekkarra?” → a teljes „ének” kör: csak ének **+ közös rész**.
- „Hányan járnak valamelyikre?” → mindhárom körbeli rész összeadva, a közös részt **egyszer**.
- „Hányan nem járnak focira?” → ami a „foci” körön kívül van: csak ének + egyik sem.
- „Hányan vannak összesen?” → mind a négy rész.`,
  },
  {
    type: 'figure',
    figure: <VennDiagram sets={['ének: 10', 'foci: 7']} universe="20 tanuló" values={{ A: 7, AB: 3, B: 4, none: 6 }} highlight={['AB']} />,
    caption: 'Az énekesek 10-en, a focisták 7-en vannak, de $10 + 7 = 17$ nem a körökben lévők száma: a középső 3 tanulót mindkét számban megszámoltuk. A körökben valójában $17 - 3 = 14$ tanuló van.',
  },
  {
    type: 'rule',
    title: 'Ha összeadod a két kört, a közös részt kétszer számolod',
    levels: HATODIK,
    body: `Azok száma, akik **legalább az egyik** csoportba tartoznak:

**első csoport + második csoport − mindkettő**

*Miért?* A közös részben lévők mindkét csoport létszámában benne vannak, tehát az összegben kétszer szerepelnek. Egyszer le kell vonni őket.`,
  },
  {
    type: 'rule',
    title: 'Az unió elemszáma',
    levels: NYOLCADIK,
    body: `Két halmaz uniójának elemszáma:

$$
|A \\cup B| = |A| + |B| - |A \\cap B|
$$

*Miért?* $|A| + |B|$ a metszet elemeit **kétszer** számolja (egyszer $A$-ban, egyszer $B$-ben), ezért egyszer le kell vonni.

Ha az alaphalmaz elemszáma ismert, az „egyik sem” rész:

$$
|\\overline{A \\cup B}| = |U| - |A \\cup B|
$$`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `A képletben négy szám szerepel. Bármelyik hármat ismerve a negyedik kiszámolható. Ezért kérdezhet a feladat a metszetre is: ha 30 tanulóból mindenki jár legalább az egyik szakkörre, 18-an az egyikre, 15-en a másikra, akkor $18 + 15 = 33$ „jelentkezés” jut 30 tanulóra: a $33 - 30 = 3$ többletet azok adják, akik mindkettőre járnak.`,
  },

  // ── 8. Három halmaz ────────────────────────────────────────
  { type: 'section', title: 'Három halmaz Venn-diagramja', levels: NYOLCADIK },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `Három tulajdonságnál három kört rajzolunk, úgy, hogy **mindegyik metssze mindegyiket**, és legyen egy mindhármukhoz tartozó rész is. Így $2 \\cdot 2 \\cdot 2 = 8$ tartomány keletkezik (minden halmaznál: benne van vagy nincs), a körökön kívüli részt is beleértve.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <VennDiagram
        sets={['A', 'B', 'C']}
        universe="U"
        values={{ ABC: '1.', AB: '2.', AC: '2.', BC: '2.', A: '3.', B: '3.', C: '3.', none: '4.' }}
        highlight={['ABC']}
      />
    ),
    caption: 'A kitöltés sorrendje: 1. a mindhárom rész; 2. a pontosan két halmazhoz tartozó részek; 3. a „csak” részek; 4. a körökön kívüli rész.',
  },
  {
    type: 'rule',
    title: 'Belülről kifelé, három körrel',
    levels: NYOLCADIK,
    body: `1. Írd be a **mindhárom** halmazhoz tartozók számát a középre.
2. A páronkénti adatokból („$A$-hoz és $B$-hez is tartozik”) **vond le a középső számot**: ez a „pontosan $A$ és $B$” rész.
3. Egy kör teljes számából vond le a körön belül már beírt **három** számot: ez a „csak $A$” rész.
4. Az összes létszámból vond le a körökben lévő hét szám összegét: ez az „egyik sem”.`,
  },
  {
    type: 'mistake',
    title: 'A páronkénti adat nem a „pontosan kettő”',
    levels: NYOLCADIK,
    wrong: `„6-an tanulnak angolt és németet is, tehát az angol–német részbe 6-ot írok.”`,
    why: `A 6 tanuló között ott vannak azok is, akik **franciát is** tanulnak: ők a középső, mindhárom körhöz tartozó részben vannak.`,
    right: `Ha 2-en tanulják mindhármat, akkor a „csak angol és német” részbe $6 - 2 = 4$ kerül.`,
  },

  // ── 9. Áttekintés ──────────────────────────────────────────
  { type: 'section', title: 'Szavakból tartomány: áttekintés' },
  {
    type: 'text',
    body: `A feladat szövegéből mindig azt kell kiolvasni, **melyik részt** keressük a diagramon. Ezt a táblázatot érdemes fejben tartani:`,
  },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `| A feladatban ez áll… | a diagramon ez a rész |
|---|---|
| „sportol **és** zenél” | a **közös rész** |
| „sportol” | az egész „sportol” kör (a közös résszel együtt) |
| „sportol, de **nem** zenél” | a „sportol” kör a közös rész nélkül |
| „**nem** sportol” | minden, ami a „sportol” körön kívül van |
| „**egyiket sem**” | mindkét körön kívül |`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `| A feladatban ez áll… | tartomány | jelöléssel |
|---|---|---|
| „mindkettő”, „és” | közös rész | $A \\cap B$ |
| „legalább az egyik”, „vagy” | a két kör együtt | $A \\cup B$ |
| „csak $A$”, „$A$, de nem $B$” | $A$ a közös rész nélkül | $A \\setminus B$ |
| „pontosan az egyik” | a két „csak” rész együtt | $(A \\setminus B) \\cup (B \\setminus A)$ |
| „egyik sem” | a körökön kívül | $\\overline{A \\cup B}$ |
| „nem $A$” | ami $A$-n kívül van | $\\overline{A}$ |`,
  },

  // ── Összefoglaló, önellenőrzés ─────────────────────────────
  {
    type: 'summary',
    levels: NEGYEDIK,
    items: [
      `Egy csoport (halmaz) elemeit egy **közös tulajdonság** fogja össze.`,
      `Két tulajdonságnál két egymásba metsző kört rajzolunk: így **négy rész** keletkezik.`,
      `**„És”** → a közös rész. **„Nem”** → a körön kívül.`,
      `Minden elem **pontosan egy** helyre kerül.`,
      `Számoknál **belülről kifelé** dolgozz: először a közös rész, aztán a „csak” részek, végül az „egyik sem”.`,
    ],
  },
  { type: 'summary', levels: HATODIK, items: SUMMARY_FELSO },
  {
    type: 'summary',
    levels: NYOLCADIK,
    items: [
      ...SUMMARY_FELSO,
      `$|A \\cup B| = |A| + |B| - |A \\cap B|$; az „egyik sem” rész $|U| - |A \\cup B|$.`,
      `Három halmaznál 8 tartomány van; itt is **a közepétől** kezdünk.`,
    ],
  },
  {
    type: 'check',
    questions: [
      {
        question: `Két kör Venn-diagramján melyik részbe kerülnek azok, akikre **mindkét** tulajdonság igaz?`,
        options: ['Az első körbe, a közös részen kívül', 'A két kör közös részébe', 'A körökön kívülre'],
        correct: 1,
        feedback: `A közös rész mindkét körhöz hozzátartozik, ezért ott vannak azok, akikre mindkét tulajdonság igaz.`,
      },
      {
        question: `Hol keresed azokat, akik **nem** sportolnak?`,
        levels: NEGYEDIK,
        options: ['A „sportol” körön kívül', 'A közös részben', 'Csak a két körön kívüli részben'],
        correct: 0,
        feedback: `Aki nem sportol, az a „sportol” körön kívül van. Ide tartozik az is, aki csak zenél, és az is, aki egyiket sem csinálja.`,
      },
      {
        question: `Benne vannak-e az $A \\cup B$ unióban azok az elemek, amelyek $A$-nak és $B$-nek is elemei?`,
        levels: FELSO,
        options: ['Igen', 'Nem, mert az unió a „vagy”'],
        correct: 0,
        feedback: `A matematikai „vagy” megengedő: az unióban az is benne van, ami mindkét halmazban szerepel.`,
      },
      {
        question: `Miért kell a $|A| + |B|$ összegből levonni a metszet elemszámát, ha az unió elemszámát keressük?`,
        levels: FELSO,
        options: ['Mert a metszet elemeit az összeg kétszer számolja', 'Mert a metszet elemei nem tartoznak az unióba'],
        correct: 0,
        feedback: `A közös elemek $A$-ban is, $B$-ben is benne vannak, így az összegben kétszer szerepelnek. Egyszer levonjuk őket, és így pontosan egyszer maradnak benne.`,
      },
      {
        question: `Egy szöveges feladatban 12-en járnak énekkarra, és közülük 4-en focira is. Mi kerül a „csak énekkar” részbe?`,
        levels: NEGYEDIK,
        options: ['12', '8', '16'],
        correct: 1,
        feedback: `A 12 énekkaros között ott van a 4 focizó is, ők a közös részbe kerülnek. Csak énekkarra $12 - 4 = 8$-an járnak.`,
      },
      {
        question: `Hány tartományra osztja az alaphalmazt három, „általános helyzetű” kör?`,
        levels: NYOLCADIK,
        options: ['6', '7', '8'],
        correct: 2,
        feedback: `Minden elemnél három igen/nem kérdés van (eleme-e $A$-nak, $B$-nek, $C$-nek): $2 \\cdot 2 \\cdot 2 = 8$ lehetőség. A körökön kívüli rész is ezek közé tartozik.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Lépésenként megoldott példák: elemek beírása, adatok leolvasása, Venn-diagram kitöltése szövegből, és pontozott felvételi feladatok.`,
  },
];
