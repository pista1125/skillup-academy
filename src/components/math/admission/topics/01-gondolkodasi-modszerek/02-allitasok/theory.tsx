import type { ExamType, LessonBlock } from '../../../types';
import {
  AndOrSwitches,
  IfThenArrow,
  NegationPairs,
  NegationSets,
  QuantifierSets,
  RangeLines,
  StatementCards,
  SubsetWithCounterexample,
  TruthTable,
} from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

const SUMMARY_FELSO = [
  `**Állítás** az a kijelentő mondat, amelyről egyértelműen eldönthető, hogy igaz vagy hamis. A kérdés, a felszólítás és a vélemény nem állítás.`,
  `Egy állítás és a **tagadása** közül mindig **pontosan az egyik** igaz.`,
  `„A **és** B” akkor igaz, ha mindkettő igaz. „A **vagy** B” akkor igaz, ha **legalább az egyik** igaz (lehet mindkettő is).`,
  `„Minden” cáfolatához **egy ellenpélda** elég; igazolásához egy példa **nem** elég. „Van olyan” igazolásához egy példa elég.`,
  `„Minden … igaz” tagadása: „**van olyan**, amelyre **nem** igaz”. „Van olyan” tagadása: „**egyik sem**”.`,
];

/**
 * 1.2 Állítások és a logika nyelve – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const allitasokTheory: LessonBlock[] = [
  {
    type: 'text',
    body: `A matematikában nagyon fontos, hogy **pontosan** fogalmazzunk. Egy feladat szövegében az „és”, a „vagy”, a „nem”, a „minden” vagy a „van olyan” szó egészen mást jelenthet, mint amit elsőre gondolnánk. Ebben a leckében megtanulod, mikor **igaz** és mikor **hamis** egy állítás, és hogyan kell helyesen **tagadni**.`,
  },

  // ── 1. Mi az állítás? ──────────────────────────────────────
  { type: 'section', title: 'Mi az állítás?' },
  {
    type: 'definition',
    term: 'Állítás',
    levels: NEGYEDIK,
    body: `Olyan mondat, amelyről **eldönthető**, hogy **igaz** vagy **hamis**. Például: „A 8 páros szám.” (igaz), „Egy hétben 5 nap van.” (hamis).`,
  },
  {
    type: 'definition',
    term: 'Állítás',
    levels: FELSO,
    body: `Olyan **kijelentő** mondat, amelyről **egyértelműen** eldönthető, hogy igaz vagy hamis. Azt, hogy igaz vagy hamis, az állítás **igazságértékének** nevezzük. Röviden: **I** (igaz) vagy **H** (hamis).`,
  },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `Állításokat nemcsak a matematikában mondunk, hanem a hétköznapokban is: „Ma hétfő van.”, „Kati magasabb Petinél.” Ezekről is el lehet dönteni, hogy igazak-e, csak ehhez meg kell nézni a naptárt, illetve meg kell mérni a gyerekeket.`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `**Nem állítás** a kérdés („Hány éves vagy?”) és a felszólítás („Nyisd ki az ablakot!”), hiszen ezekre nem mondhatjuk, hogy igazak vagy hamisak. A **vélemény** sem állítás, mert az igazsága attól függ, ki mondja: „A foci a legjobb sport.” Az egyiknek igaz, a másiknak nem.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <StatementCards
        items={[
          { text: 'A 15 osztható 3-mal.', tag: 'I' },
          { text: 'Minden négyzetnek 5 oldala van.', tag: 'H' },
          { text: 'Hány oldala van egy ötszögnek?', tag: '–', note: 'kérdés' },
          { text: 'Rajzolj egy háromszöget!', tag: '–', note: 'felszólítás' },
          { text: 'A kék a legszebb szín.', tag: '–', note: 'vélemény' },
        ]}
      />
    ),
    caption: 'Az első két mondat állítás: az egyik igaz, a másik hamis. A hamis állítás is állítás! A többi mondatnak nincs igazságértéke.',
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: (
      <StatementCards
        items={[
          { text: 'A 15 nagyobb, mint a 9.', tag: 'I' },
          { text: 'A háromszögnek 4 csúcsa van.', tag: 'H' },
          { text: 'Egy órában 60 perc van.', tag: 'I' },
          { text: 'A 7 páros szám.', tag: 'H' },
        ]}
      />
    ),
    caption: 'Mindegyik mondatról eldönthető, hogy igaz (I) vagy hamis (H).',
  },
  {
    type: 'mistake',
    title: '„A hamis mondat nem állítás”',
    levels: FELSO,
    wrong: `„A »7 páros szám« nem állítás, mert nem igaz.”`,
    why: `Az állítás attól állítás, hogy **eldönthető** az igazsága, nem attól, hogy igaz.`,
    right: `A „7 páros szám” **állítás**, és az igazságértéke **hamis**.`,
  },

  // ── 2. Tagadás ─────────────────────────────────────────────
  { type: 'section', title: 'Az állítás tagadása' },
  {
    type: 'definition',
    term: 'Tagadás',
    body: `Egy állítás **tagadása** azt mondja, hogy az eredeti állítás **nem igaz**. A legegyszerűbb tagadás: beírjuk a „**nem**” szót. Például: „A 15 páros.” tagadása: „A 15 **nem** páros.”`,
  },
  {
    type: 'rule',
    title: 'Állítás és tagadása',
    body: `Egy állítás és a tagadása közül **mindig pontosan az egyik igaz**: ha az állítás igaz, a tagadása hamis, és ha az állítás hamis, a tagadása igaz.

*Szemléltetés:* „A 15 páros.” (H) → „A 15 nem páros.” (I).`,
  },
  {
    type: 'text',
    body: `Vigyázz: a tagadás **nem ugyanaz**, mint az ellentét! Ha Kati **nem** magasabb Petinél, attól még nem biztos, hogy alacsonyabb: lehetnek **egyforma** magasak is. Ugyanígy egy szám, amely **nem nagyobb** 5-nél, lehet éppen 5 is.`,
  },
  {
    type: 'figure',
    figure: (
      <NegationPairs
        pairs={[
          { statement: 'A 12 páros.', negation: 'A 12 nem páros.' },
          { statement: 'Kati magasabb Petinél.', negation: 'Kati nem magasabb Petinél.' },
          { statement: 'A szám nagyobb 5-nél.', negation: 'A szám legfeljebb 5.' },
        ]}
      />
    ),
    caption: 'Tagadás-párok. A „nem magasabb” jelentheti azt is, hogy egyformák; a „nem nagyobb 5-nél” azt, hogy 5 vagy annál kisebb.',
  },
  {
    type: 'mistake',
    title: 'Tagadás helyett ellentét',
    wrong: `„A 8 nagyobb, mint a 3.” tagadása: „A 8 kisebb, mint a 3.”`,
    why: `A „nagyobb” és a „kisebb” **egyszerre is lehet hamis**: két egyenlő számnál (például 5 és 5) egyik sem igaz. A tagadásnál viszont mindig pontosan az egyik igaz.`,
    right: `A tagadás: „A 8 **nem nagyobb**, mint a 3.”, vagyis „A 8 **kisebb a 3-nál vagy egyenlő vele**.”`,
  },

  // ── 3. És, vagy ────────────────────────────────────────────
  { type: 'section', title: '„És” és „vagy”' },
  {
    type: 'text',
    body: `Két állításból az „**és**”, illetve a „**vagy**” szóval új állítást készíthetünk. Az új állítás igazsága a két rész igazságától függ.`,
  },
  {
    type: 'rule',
    title: 'Mikor igaz?',
    body: `- „A **és** B” akkor igaz, ha **mindkét** rész igaz. Ha akár csak az egyik is hamis, az egész hamis.
- „A **vagy** B” akkor igaz, ha **legalább az egyik** rész igaz. Csak akkor hamis, ha mindkét rész hamis.

*Szemléltetés:* „A 6 páros **és** osztható 3-mal.” igaz. „A 7 páros **vagy** osztható 3-mal.” hamis, mert egyik rész sem igaz.`,
  },
  {
    type: 'figure',
    figure: <AndOrSwitches />,
    caption: 'Gondolj kapcsolókra! „És”: két kapcsoló egymás után, a lámpa csak akkor ég, ha mindkettő be van kapcsolva. „Vagy”: két kapcsoló egymás mellett, elég az egyik.',
  },
  {
    type: 'text',
    levels: FELSO,
    body: `**A matematikai „vagy” megengedő.** A hétköznapokban a „vagy” sokszor azt jelenti, hogy „az egyik, de nem mindkettő” („Fagyit kérsz vagy sütit?”). A matematikában viszont a „vagy” megengedi, hogy **mindkét rész igaz legyen**. A „12 páros vagy osztható 3-mal” állítás tehát **igaz**, pedig mindkét része igaz.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `Az összes lehetőséget egy **igazságtáblázatba** gyűjthetjük. Két állításnak négyféle igazság-párosítása lehet; a táblázat soronként megmutatja, hogy mi lesz ilyenkor az „és”, illetve a „vagy” értéke.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <TruthTable
        columns={[
          { head: 'A', values: ['I', 'I', 'H', 'H'] },
          { head: 'B', values: ['I', 'H', 'I', 'H'] },
          { head: 'A és B', values: ['I', 'H', 'H', 'H'] },
          { head: 'A vagy B', values: ['I', 'I', 'I', 'H'] },
        ]}
      />
    ),
    caption: 'Az „és” csak az első sorban igaz, a „vagy” csak az utolsó sorban hamis.',
  },

  // ── 4. Minden, van olyan, egyik sem ────────────────────────
  { type: 'section', title: '„Minden”, „van olyan”, „egyik sem”' },
  {
    type: 'text',
    body: `Sok állítás nem egyetlen dologról szól, hanem **egy egész csoportról**: a páros számokról, a téglalapokról, az osztály tanulóiról. Ilyenkor nagyon fontos, melyik szót használjuk.`,
  },
  {
    type: 'rule',
    title: 'Három fontos szó',
    body: `| Szó | Jelentése | Mikor igaz? |
|---|---|---|
| **minden** | kivétel nélkül mindegyik | ha **egyetlen kivétel sincs** |
| **van olyan** | legalább egy | ha **találunk egy** ilyet |
| **egyik sem** | egyetlen egy sem | ha **egyetlen ilyen sincs** |

*Szemléltetés:* „Minden páros szám osztható 2-vel.” igaz. „Van olyan páros szám, amely osztható 5-tel.” igaz (pl. a 10). „Egyik páros szám sem páratlan.” igaz.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <QuantifierSets />,
    caption: 'Halmazokkal: „minden A B” – az A halmaz a B-n belül van; „van olyan A, ami B” – van közös elemük (piros pötty); „egyik A sem B” – nincs közös részük.',
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: <QuantifierSets a="kutya" b="barna" />,
    caption: 'Három különböző kép. Balra minden kutya a barna dolgok között van. Középen van legalább egy barna kutya (piros pötty). Jobbra egyik kutya sem barna: a két körnek nincs közös része.',
  },
  {
    type: 'text',
    levels: FELSO,
    body: `A „**van olyan**” helyett mondhatjuk azt is, hogy „**létezik**” vagy „**legalább egy**”. A „van olyan” akkor is igaz, ha **több** ilyen is van: „Van olyan szám, amely páros” igaz, pedig végtelen sok páros szám van.`,
  },

  // ── 5. Ellenpélda ──────────────────────────────────────────
  { type: 'section', title: 'Ellenpélda: hogyan cáfolunk?' },
  {
    type: 'definition',
    term: 'Ellenpélda',
    body: `Egy olyan eset, amelyre a „minden”-es állítás **nem igaz**. Egyetlen ellenpélda elég ahhoz, hogy megmutassuk: az állítás **hamis**.

*Szemléltetés:* „Minden páratlan szám 3-mal osztható.” Ellenpélda: az **5** páratlan, de nem osztható 3-mal. Tehát az állítás hamis.`,
  },
  {
    type: 'rule',
    title: 'Egy példa nem bizonyít',
    levels: FELSO,
    body: `- „**Minden**”-es állítás **cáfolatához** egy ellenpélda **elég**.
- „**Minden**”-es állítás **igazolásához** viszont egy, két vagy akár száz példa **sem elég**: meg kell mutatni, **miért** igaz mindig.
- „**Van olyan**” állítás **igazolásához** egy példa **elég**.

*Szemléltetés:* „Minden szám kisebb, mint a négyzete.” A 2-re, 3-ra, 10-re igaz ($4$, $9$, $100$), mégis hamis: az **1**-re $1 \\cdot 1 = 1$, ami nem nagyobb az 1-nél.`,
  },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `Ha egy állítás azt mondja, hogy „minden”, akkor **kivétel nélkül** mindenre igaznak kell lennie. Ha egyetlen kivételt is találsz, az állítás hamis. A „van olyan” állításhoz elég **egy** példát mutatnod.`,
  },

  // ── 6. Minden / van olyan tagadása ─────────────────────────
  { type: 'section', title: '„Minden” és „van olyan” tagadása', levels: FELSO },
  {
    type: 'text',
    levels: FELSO,
    body: `Mit jelent az, hogy „**nem igaz**, hogy minden gyerek szereti a spenótot”? Nem azt, hogy egyik gyerek sem szereti! Csak annyit, hogy **van legalább egy** gyerek, aki nem szereti. Elég egy kivétel.`,
  },
  {
    type: 'rule',
    title: 'Tagadás „minden” és „van olyan” esetén',
    levels: FELSO,
    body: `| Állítás | Tagadása |
|---|---|
| **Minden** A tulajdonságú. | **Van olyan** A, amelyik **nem** ilyen. |
| **Van olyan** A, amelyik ilyen. | **Egyik** A **sem** ilyen. |
| **Egyik** A **sem** ilyen. | **Van olyan** A, amelyik ilyen. |

Röviden: a tagadásnál a „minden” és a „van olyan” **helyet cserél**, a tulajdonság pedig az ellenkezőjére vált.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <NegationSets
        left={{ kind: 'subset', title: 'Minden A B' }}
        right={{ kind: 'notall', title: 'Van olyan A, ami nem B' }}
      />
    ),
    caption: 'Ha nem igaz, hogy az A halmaz teljesen a B-n belül van, akkor van az A-nak olyan eleme (piros pötty), amely a B-n kívül esik.',
  },
  {
    type: 'mistake',
    title: '„Minden” tagadása: „egyik sem”',
    levels: FELSO,
    wrong: `„Minden tanuló megírta a házit.” tagadása: „Egyik tanuló sem írta meg a házit.”`,
    why: `Ha 25 tanulóból 24 megírta, 1 nem, akkor az eredeti állítás hamis, de az „egyik sem” is hamis. A tagadásnál viszont pontosan az egyiknek igaznak kell lennie.`,
    right: `„**Van olyan** tanuló, aki **nem** írta meg a házit.” (Vagy: „Nem minden tanuló írta meg a házit.”)`,
  },

  // ── 7. További tagadások ───────────────────────────────────
  { type: 'section', title: 'További tagadások: „és”, „vagy”, „legalább”, „legfeljebb”', levels: NYOLCADIK },
  {
    type: 'rule',
    title: '„És” és „vagy” tagadása',
    levels: NYOLCADIK,
    body: `- „A **és** B” tagadása: „**nem A vagy nem B**”. (Elég, ha az egyik rész nem teljesül.)
- „A **vagy** B” tagadása: „**nem A és nem B**”, vagyis „**egyik sem**”.

*Szemléltetés:* „A szám páros és nagyobb 10-nél.” tagadása: „A szám páratlan **vagy** legfeljebb 10.” A 7 például ilyen, és a 4 is.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `Miért cserélődik az „és” „vagy”-ra? Gondolj a kapcsolókra! A soros („és”) körben a lámpa akkor **nem** ég, ha **az egyik vagy a másik** kapcsoló ki van kapcsolva. A párhuzamos („vagy”) körben akkor nem ég, ha **mindkettő** ki van kapcsolva.`,
  },
  {
    type: 'definition',
    term: 'Legalább, legfeljebb, pontosan',
    levels: NYOLCADIK,
    body: `- **legalább 3**: 3 vagy több ($\\geq 3$);
- **legfeljebb 3**: 3 vagy kevesebb ($\\leq 3$);
- **pontosan 3**: se több, se kevesebb, éppen 3.`,
  },
  {
    type: 'rule',
    title: 'A tagadásuk',
    levels: NYOLCADIK,
    body: `| Állítás | Tagadása |
|---|---|
| **legalább** 3 | **legfeljebb** 2 |
| **legfeljebb** 3 | **legalább** 4 |
| **pontosan** 3 | **legfeljebb 2 vagy legalább 4** |
| **legalább egy** | **egy sem** |

Darabszámoknál (egész számoknál) a határ **eggyel elcsúszik**: ami nem „legalább 3”, az legfeljebb 2.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <RangeLines
        max={8}
        rows={[
          { label: 'legalább 3', values: [3, 4, 5, 6, 7, 8] },
          { label: 'legfeljebb 2', values: [0, 1, 2], color: 'red' },
          { label: 'pontosan 3', values: [3] },
          { label: 'tagadása', values: [0, 1, 2, 4, 5, 6, 7, 8], color: 'red' },
        ]}
      />
    ),
    caption: 'Egy állítás és a tagadása együtt minden lehetőséget lefed, és nincs közös pontjuk.',
  },

  // ── 8. Ha…, akkor… ─────────────────────────────────────────
  { type: 'section', title: '„Ha …, akkor …” állítások', levels: NYOLCADIK },
  {
    type: 'definition',
    term: '„Ha A, akkor B”',
    levels: NYOLCADIK,
    body: `Azt állítja, hogy **valahányszor A teljesül, B is teljesül**. Az A a **feltétel**, a B a **következmény**.

Az állítás **csak egyféleképpen lehet hamis**: ha A igaz, de B hamis. Ha A nem teljesül, az állítás nem mond semmit, ezért ilyenkor nem sérül.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `*Szemléltetés:* Anya azt mondja: „**Ha** jó idő lesz, **akkor** kirándulunk.” Mikor szegte meg az ígéretét? **Csak** akkor, ha jó idő volt, és mégsem mentek kirándulni. Ha esett az eső, bármit csináltak, nem mondott valótlant.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <TruthTable
        columns={[
          { head: 'A', values: ['I', 'I', 'H', 'H'] },
          { head: 'B', values: ['I', 'H', 'I', 'H'] },
          { head: 'ha A, akkor B', values: ['I', 'H', 'I', 'I'] },
        ]}
      />
    ),
    caption: 'A „ha A, akkor B” csak a második sorban hamis: a feltétel teljesül, a következmény nem.',
  },
  {
    type: 'definition',
    term: 'Megfordítás',
    levels: NYOLCADIK,
    body: `A „ha A, akkor B” **megfordítása**: „ha B, akkor A”. A megfordítás egy **másik állítás**, amely lehet igaz is, hamis is, akármilyen az eredeti.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <IfThenArrow premise="négyzet" conclusion="téglalap" converse="H" />,
    caption: '„Ha egy négyszög négyzet, akkor téglalap.” igaz. A megfordítása („ha téglalap, akkor négyzet”) hamis: egy 2 cm × 5 cm-es téglalap ellenpélda.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <SubsetWithCounterexample inner="négyzetek" outer="téglalapok" counter="2 cm × 5 cm" />,
    caption: 'Halmazokkal: a négyzetek mind a téglalapok között vannak, ezért „ha négyzet, akkor téglalap”. A téglalapok között viszont van olyan, amely nem négyzet (piros pötty): ez a megfordítás ellenpéldája.',
  },
  {
    type: 'mistake',
    title: 'A megfordítás „automatikusan” igaz',
    levels: NYOLCADIK,
    wrong: `„Ha egy szám osztható 4-gyel, akkor páros. Tehát ha egy szám páros, akkor osztható 4-gyel.”`,
    why: `Az első állítás igaz, de ebből a megfordításáról semmi sem következik.`,
    right: `A megfordítás hamis, ellenpélda: a **6** páros, de nem osztható 4-gyel.`,
  },

  // ── 9. Kisszótár ───────────────────────────────────────────
  { type: 'section', title: 'Tagadások kisszótára' },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `| Állítás | Tagadása |
|---|---|
| A szám **páros**. | A szám **nem páros** (páratlan). |
| A 9 **nagyobb** 5-nél. | A 9 **nem nagyobb** 5-nél. |
| **Minden** kártya piros. | **Nem minden** kártya piros. (**Van olyan**, amelyik nem piros.) |
| **Van olyan** kártya, amelyik piros. | **Egyik** kártya **sem** piros. |`,
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `| Állítás | Tagadása |
|---|---|
| A szám **páros**. | A szám **nem páros**. |
| A szám **nagyobb** 5-nél. | A szám **legfeljebb** 5 (kisebb vagy egyenlő). |
| **Minden** A ilyen. | **Van olyan** A, amelyik **nem** ilyen. |
| **Van olyan** A, amelyik ilyen. | **Egyik** A **sem** ilyen. |
| **Egyik** A **sem** ilyen. | **Van olyan** A, amelyik ilyen. |`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `| Állítás | Tagadása |
|---|---|
| **Minden** A ilyen. | **Van olyan** A, amelyik **nem** ilyen. |
| **Van olyan** A, amelyik ilyen. | **Egyik** A **sem** ilyen. |
| A **és** B | **nem** A **vagy nem** B |
| A **vagy** B | **nem** A **és nem** B |
| **legalább** $n$ | **legfeljebb** $n - 1$ |
| **legfeljebb** $n$ | **legalább** $n + 1$ |
| **pontosan** $n$ | **legfeljebb** $n - 1$ **vagy legalább** $n + 1$ |
| **ha** A, **akkor** B | A teljesül, **és mégsem** B |`,
  },
  {
    type: 'tip',
    title: 'A tagadás próbája',
    body: `Ha nem vagy biztos a tagadásodban, gondolj végig egy esetet: igaz, hogy az eredeti állítás és a te mondatod közül **mindig pontosan az egyik** igaz? Ha találsz olyan helyzetet, amikor **mindkettő hamis** (vagy mindkettő igaz), akkor a tagadás rossz.`,
  },

  // ── Összefoglaló, önellenőrzés ─────────────────────────────
  {
    type: 'summary',
    levels: NEGYEDIK,
    items: [
      `Az **állítás** olyan mondat, amelyről eldönthető, hogy **igaz** vagy **hamis**.`,
      `A **tagadás** azt mondja, hogy az állítás nem igaz. Az állítás és a tagadása közül pontosan az egyik igaz.`,
      `„**És**”: mindkettőnek igaznak kell lennie. „**Vagy**”: legalább az egyiknek.`,
      `„**Minden**”: kivétel nélkül. „**Van olyan**”: legalább egy. „**Egyik sem**”: egy sem.`,
      `Egy **ellenpélda** elég ahhoz, hogy egy „minden”-es állítás hamis legyen.`,
    ],
  },
  {
    type: 'summary',
    levels: HATODIK,
    items: SUMMARY_FELSO,
  },
  {
    type: 'summary',
    levels: NYOLCADIK,
    items: [
      ...SUMMARY_FELSO,
      `„És” tagadása: „nem … vagy nem …”; „vagy” tagadása: „egyik sem”. „Legalább 3” tagadása: „legfeljebb 2”.`,
      `„Ha A, akkor B” csak akkor hamis, ha A igaz és B hamis. A **megfordítás** külön állítás, külön kell vizsgálni.`,
    ],
  },
  {
    type: 'check',
    questions: [
      {
        question: `Igaz vagy hamis: „A 6 páros szám, **és** a 7 is páros szám.”`,
        options: ['Igaz', 'Hamis'],
        correct: 1,
        feedback: `Az „és” csak akkor igaz, ha **mindkét** rész igaz. A 7 nem páros, ezért az egész állítás hamis.`,
      },
      {
        question: `Hány ellenpélda kell ahhoz, hogy egy „minden”-es állításról megmutassuk, hogy hamis?`,
        options: ['Egy is elég', 'Legalább kettő', 'Az összes esetet meg kell nézni'],
        correct: 0,
        feedback: `Egyetlen kivétel elég: ha egy esetre nem igaz, akkor nem igaz **mindenre**.`,
      },
      {
        question: `Igaz vagy hamis: „A 7 páros szám, **vagy** nagyobb 5-nél.”`,
        levels: NEGYEDIK,
        options: ['Igaz', 'Hamis'],
        correct: 0,
        feedback: `A „vagy” akkor igaz, ha **legalább az egyik** rész igaz. A 7 nem páros, de nagyobb 5-nél, ezért az egész állítás igaz.`,
      },
      {
        question: `Melyik a tagadása: „A 9 nagyobb 5-nél.”?`,
        levels: NEGYEDIK,
        options: ['A 9 kisebb 5-nél.', 'A 9 nem nagyobb 5-nél.', 'Az 5 nagyobb 9-nél.'],
        correct: 1,
        feedback: `A tagadás azt mondja, hogy az állítás **nem igaz**: „A 9 **nem** nagyobb 5-nél.” A „kisebb” nem jó tagadás, mert két szám egyenlő is lehet.`,
      },
      {
        question: `Melyik **állítás**?`,
        levels: FELSO,
        options: ['Hány éves vagy?', 'A 4 prímszám.', 'Oldd meg a feladatot!'],
        correct: 1,
        feedback: `„A 4 prímszám.” állítás, igazságértéke **hamis**. A kérdésnek és a felszólításnak nincs igazságértéke.`,
      },
      {
        question: `Mi a tagadása: „Minden gyerek szereti a csokit.”?`,
        levels: FELSO,
        options: ['Egyik gyerek sem szereti a csokit.', 'Van olyan gyerek, aki nem szereti a csokit.', 'Minden gyerek utálja a csokit.'],
        correct: 1,
        feedback: `A „minden” tagadásához egy kivétel elég: **van olyan**, aki **nem** szereti.`,
      },
      {
        question: `Mikor **hamis** a „ha A, akkor B” állítás?`,
        levels: NYOLCADIK,
        options: ['Ha A hamis', 'Ha A igaz és B hamis', 'Ha B igaz'],
        correct: 1,
        feedback: `Csak akkor, ha a feltétel teljesül, a következmény mégsem. Ha A hamis, az állítás nem sérül.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Lépésenként megoldott feladatok: igaz-hamis döntések, tagadások, ellenpéldák és logikai fejtörők, a felvételi szintjéig.`,
  },
];
