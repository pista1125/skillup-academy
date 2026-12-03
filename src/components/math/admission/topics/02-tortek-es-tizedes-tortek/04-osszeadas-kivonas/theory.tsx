import type { ExamType, LessonBlock } from '../../../types';
import { AddSubBar, BorrowOneBar, CommonDenomAdd } from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

const SUMMARY_HATODIK = [
  `**Egyenlő nevezőnél** csak a számlálókat adjuk össze / vonjuk ki, a **nevező változatlan marad** ($\\frac{3}{8} + \\frac{2}{8} = \\frac{5}{8}$).`,
  `**Különböző nevezőnél** előbb **közös nevezőre** (lehetőleg az LKKT-ra) bővítjük a törteket, csak utána számolunk.`,
  `**Egészből való kivonás:** egy egészet bonts fel törtre ($4 - \\frac{3}{5} = 3\\frac{5}{5} - \\frac{3}{5} = 3\\frac{2}{5}$).`,
  `**Vegyes számok:** az egészeket az egészekkel, a törteket a törtekkel számold (kivonásnál ha kell, bonts fel 1 egészet!), vagy írd át áltörtté.`,
  `**Mindig egyszerűsíts** a végén (és írd át vegyes számra, ha a feladat kéri).`,
];

/**
 * 2.4 Törtek összeadása és kivonása – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const osszeadasKivonasTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `Ha megeszel 2 szeletet egy 8 szeletes pizzából, aztán még 3 szeletet, összesen 5 nyolcad pizzát ettél meg – a szeletek mérete közben nem változott! Ebben a leckében megtanulod, hogyan adj össze és vonj ki **egyenlő nevezőjű** törteket, és hogyan számold ki, mennyi hiányzik az **egészhez**.`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `A törtek összeadása és kivonása a felvételi 1. számolási feladatának alapköve. Az alapszabály egyszerű: **csak azonos méretű részeket (egyenlő nevezőjű törteket)** lehet közvetlenül összeadni vagy kivonni. Ha a nevezők különbözők, a **2.2**-ben tanult bővítéssel hozzuk őket közös nevezőre.`,
  },

  // ── 1. Egyenlő nevezőjű törtek összeadása ──────────────────
  { type: 'section', title: 'Egyenlő nevezőjű törtek összeadása' },
  {
    type: 'rule',
    title: 'A számlálókat add össze, a nevező marad!',
    body: `Ha két tört **nevezője egyenlő**, akkor a **számlálókat összeadjuk**, a **nevezőt pedig változatlanul** hagyjuk:

$$
\\frac{a}{c} + \\frac{b}{c} = \\frac{a + b}{c}
$$

*Szemléltetés:* $\\frac{2}{8} + \\frac{3}{8} = \\frac{5}{8}$ (2 nyolcad meg 3 nyolcad az 5 nyolcad).`,
  },
  {
    type: 'figure',
    figure: <AddSubBar parts={8} a={2} b={3} mode="add" label="2/8 + 3/8 = 5/8" />,
    caption: 'A lila (2 nyolcad) és az indigó (3 nyolcad) együtt 5 nyolcad – a nevező továbbra is 8.',
  },
  {
    type: 'mistake',
    title: 'A nevezőket is összeadja',
    wrong: `$\\frac{2}{8} + \\frac{3}{8} = \\frac{5}{16}$`,
    why: `A nevező a szelet fajtáját mutatja (nyolcad). Ha 2 nyolcadhoz hozzáadsz 3 nyolcadot, attól nem lesznek feleakkora tizenhatod szeletek!`,
    right: `Csak a számlálókat add össze: $\\frac{2}{8} + \\frac{3}{8} = \\frac{5}{8}$.`,
  },

  // ── 2. Egyenlő nevezőjű törtek kivonása és az egész ────────
  { type: 'section', title: 'Egyenlő nevezőjű törtek kivonása és az egész' },
  {
    type: 'rule',
    title: 'Kivonás és kiegészítés az egészre',
    body: `Egyenlő nevezőjű törtek kivonásakor a **számlálókat vonjuk ki**, a nevező marad:

$$
\\frac{a}{c} - \\frac{b}{c} = \\frac{a - b}{c}
$$

**1 egészből való kivonás:** írd fel az 1 egészet olyan törtként, amelynek a nevezője megegyezik a kivonandóéval ($1 = \\frac{8}{8}$):

$$
1 - \\frac{3}{8} = \\frac{8}{8} - \\frac{3}{8} = \\frac{5}{8}
$$`,
  },
  {
    type: 'figure',
    figure: <AddSubBar parts={8} a={7} b={3} mode="sub" label="7/8 − 3/8 = 4/8 = 1/2" />,
    caption: '7 nyolcadból elveszünk 3 nyolcadot: marad 4 nyolcad (ami egyszerűsítve 1/2).',
  },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `Ha a végeredményben a számláló és a nevező egyenlő (például $\\frac{3}{6} + \\frac{3}{6} = \\frac{6}{6}$), akkor pontosan **1 egészet** kaptál. Ha pedig a végeredmény egyszerűsíthető (például $\\frac{4}{8} = \\frac{1}{2}$), érdemes egyszerűbb alakban is megnézni!`,
  },

  // ── 3. Különböző nevezőjű törtek: közös nevező ─────────────
  { type: 'section', title: 'Különböző nevezőjű törtek: közös nevező', levels: FELSO },
  {
    type: 'rule',
    levels: FELSO,
    title: 'Közös nevezőre hozás 3 lépésben',
    body: `1. Keresd meg a nevezők **legkisebb közös többszörösét** (ez lesz a közös nevező).
2. **Bővítsd** mindegyik törtet a közös nevezőre!
3. Add össze (vagy vond ki) a számlálókat, a végén pedig **egyszerűsíts**!

*Szemléltetés:* $\\frac{1}{2} + \\frac{1}{3} = \\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <CommonDenomAdd a={1} b={2} c={1} d={3} common={6} />,
    caption: 'A feleket 3-mal, a harmadokat 2-vel bővítjük hatodokra: 3/6 + 2/6 = 5/6.',
  },
  {
    type: 'text',
    levels: FELSO,
    body: `**Tipp:** Ha az egyik nevező többszöröse a másiknak (pl. 4 és 12), akkor a nagyobbik már rögtön a közös nevező – csak a másik törtet kell bővíteni! Ha nincs közös osztójuk (pl. 3 és 5), a szorzatuk (15) a legkisebb közös nevező.`,
  },

  // ── 4. Egész szám és tört összeadása, kivonása ─────────────
  { type: 'section', title: 'Egész szám és tört összeadása, kivonása', levels: FELSO },
  {
    type: 'rule',
    levels: FELSO,
    title: 'Egész + tört és egész − tört',
    body: `- **Összeadás:** egész és valódi tört összege egyszerűen vegyes szám: $3 + \\frac{2}{5} = 3\\frac{2}{5}$.
- **Kivonás:** bonts fel **1 egészet** a megfelelő nevezőjű törtre!

$$
3 - \\frac{2}{5} = 2\\frac{5}{5} - \\frac{2}{5} = 2\\frac{3}{5}
$$`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <BorrowOneBar wholes={3} parts={5} take={2} />,
    caption: 'A 3 egészből az utolsót 5 ötödre vágjuk, elveszünk 2 ötödöt: marad 2 egész és 3 ötöd (2 3/5).',
  },
  {
    type: 'mistake',
    levels: FELSO,
    title: 'Elfelejt 1-et levonni az egészből',
    wrong: `$4 - \\frac{2}{5} = 4\\frac{3}{5}$`,
    why: `Ha 4-ből elveszünk valamit, az eredmény **kisebb** lesz 4-nél, nem nagyobb!`,
    right: `Bontsd fel az egyik egészet: $4 - \\frac{2}{5} = 3\\frac{5}{5} - \\frac{2}{5} = 3\\frac{3}{5}$.`,
  },

  // ── 5. Vegyes számok összeadása és kivonása ────────────────
  { type: 'section', title: 'Vegyes számok összeadása és kivonása', levels: FELSO },
  {
    type: 'rule',
    levels: FELSO,
    title: 'Két megbízható út vegyes számokra',
    body: `- **Külön az egészek, külön a törtek (gyorsabb):**
  - Összeadásnál, ha a törtek összege áltört lesz, vidd át az egészet: $2\\frac{3}{4} + 1\\frac{3}{4} = 3\\frac{6}{4} = 4\\frac{2}{4} = 4\\frac{1}{2}$.
  - Kivonásnál, ha az első törtrész kisebb, **kölcsönözz 1 egészet**: $4\\frac{1}{5} - 1\\frac{3}{5} = 3\\frac{6}{5} - 1\\frac{3}{5} = 2\\frac{3}{5}$.
- **Átírás áltörtbe (mindig működik):** nagyobb hibabiztonságot ad bonyolultabb kivonásnál és negatív számoknál.`,
  },

  // ── 6. Több tag, zárójelek és ügyes csoportosítás ──────────
  { type: 'section', title: 'Több tag, zárójelek és ügyes csoportosítás', levels: FELSO },
  {
    type: 'text',
    levels: FELSO,
    body: `Több tört összeadásakor szabad **cserélni és csoportosítani** a tagokat! Ha látsz azonos nevezőjű törteket, előbb azokat vond össze:

$$
\\frac{2}{7} + \\frac{3}{4} + \\frac{5}{7} + \\frac{1}{4} = \\left(\\frac{2}{7} + \\frac{5}{7}\\right) + \\left(\\frac{3}{4} + \\frac{1}{4}\\right) = 1 + 1 = 2
$$

**Zárójel előtti mínuszjel:** ha zárójelben lévő összeget vonsz ki, **mindkét tagot** ki kell vonni: $5 - \\left(1\\frac{1}{3} + \\frac{2}{3}\\right) = 5 - 2 = 3$, vagy bontva $5 - 1\\frac{1}{3} - \\frac{2}{3}$.`,
  },

  // ── 7. Negatív törtek összeadása és kivonása ───────────────
  { type: 'section', title: 'Negatív törtek összeadása és kivonása', levels: NYOLCADIK },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Előjelek törtekkel',
    body: `Ugyanazok az előjelszabályok érvényesek, mint egész számoknál – csak közös nevezőre hozás után a **számlálókra** alkalmazzuk őket (a nevező mindig maradjon pozitív!):
- $-\\frac{a}{c} + \\frac{b}{c} = \\frac{-a + b}{c}$
- Kivonás = az ellentett hozzáadása: $a - (-b) = a + b$.

*Szemléltetés:* $-\\frac{5}{6} - \\left(-\\frac{1}{4}\\right) = -\\frac{10}{12} + \\frac{3}{12} = \\frac{-10 + 3}{12} = -\\frac{7}{12}$.`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Negatív vegyes szám hibás bontása',
    wrong: `$-2\\frac{1}{3} = -2 + \\frac{1}{3} = -1\\frac{2}{3}$`,
    why: `A negatív előjel az **egész vegyes számra** vonatkozik: $-2\\frac{1}{3} = -\\left(2 + \\frac{1}{3}\\right) = -2 - \\frac{1}{3} = -\\frac{7}{3}$!`,
    right: `Negatív vegyes számokkal való számoláskor mindig írd át áltörtbe ($-2\\frac{1}{3} = -\\frac{7}{3}$), így elkerülöd az előjelhibát.`,
  },

  // ── 8. Törtek és tizedes törtek vegyesen, hiányzó tagok ────
  { type: 'section', title: 'Törtek és tizedes törtek vegyesen, hiányzó tagok', levels: NYOLCADIK },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin gyakran szerepel együtt közönséges tört és tizedes tört (pl. $\\frac{5}{6} - 0{,}25 + \\frac{1}{3}$). Ha van benne harmad, hatod, heted vagy kilenced (végtelen tizedes), **írd át a tizedes törtet közönséges törtbe** ($0{,}25 = \\frac{1}{4}$, $0{,}4 = \\frac{2}{5}$, $0{,}75 = \\frac{3}{4}$), és számolj közönséges törtekkel!

**Hiányzó tag (egyszerű egyenlet):** ha $x + \\frac{2}{3} = \\frac{5}{4}$, akkor $x = \\frac{5}{4} - \\frac{2}{3} = \\frac{15 - 8}{12} = \\frac{7}{12}$.`,
  },

  // ── 9. Összefoglaló lépésrend ──────────────────────────────
  { type: 'section', title: 'Összefoglaló lépésrend' },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `| Mit számolsz? | Mit csinálj? | Példa |
|---|---|---|
| Egyenlő nevezőjű összeadás | Számlálókat add össze, nevező marad | $\\frac{3}{8} + \\frac{2}{8} = \\frac{5}{8}$ |
| Egyenlő nevezőjű kivonás | Számlálókat vond ki, nevező marad | $\\frac{7}{10} - \\frac{4}{10} = \\frac{3}{10}$ |
| 1 egészből kivonás | Írd át $1$-et törtre ($\\frac{n}{n}$) | $1 - \\frac{3}{7} = \\frac{7}{7} - \\frac{3}{7} = \\frac{4}{7}$ |`,
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `| Lépés | Feladat | Mire figyelj? |
|---|---|---|
| 1. Alakrendezés | Vegyes szám / egész kezelése | Kivonásnál kell-e 1 egészet felbontani? |
| 2. Közös nevező | LKKT keresése és bővítés | Mindkét tagot (számlálót is!) szorozd |
| 3. Művelet | Számlálók összeadása / kivonása | Nevező marad! |
| 4. Végső alak | Egyszerűsítés (+ vegyes szám) | Maradt-e közös osztó? |`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `| Helyzet | Legbiztosabb stratégia | Példa |
|---|---|---|
| Több tag, vegyes nevezők | Azonos nevezőjűek előre csoportosítása | $\\frac{2}{7} + \\frac{5}{7} = 1$ |
| Negatív vegyes szám | Átírás áltörtbe | $-2\\frac{1}{3} = -\\frac{7}{3}$ |
| Tört + tizedes tört (pl. hatoddal) | Tizedes → közönséges tört | $0{,}25 = \\frac{1}{4}$ |
| Zárójel előtt mínusz | Mindkét belső tag előjele fordul | $a - (b - c) = a - b + c$ |`,
  },

  // ── Összefoglaló kártyák ───────────────────────────────────
  {
    type: 'summary',
    levels: NEGYEDIK,
    items: [
      `Egyenlő nevezőjű törtek **összeadásakor** a számlálókat adjuk össze, a nevező marad ($\\frac{2}{7} + \\frac{3}{7} = \\frac{5}{7}$).`,
      `Egyenlő nevezőjű törtek **kivonásakor** a számlálókat vonjuk ki, a nevező marad ($\\frac{6}{8} - \\frac{2}{8} = \\frac{4}{8} = \\frac{1}{2}$).`,
      `**1 egészből való kivonás:** írd át az 1-et törtre ($1 = \\frac{5}{5} \\Rightarrow 1 - \\frac{2}{5} = \\frac{3}{5}$).`,
      `**Soha ne add össze a nevezőket!**`,
    ],
  },
  {
    type: 'summary',
    levels: HATODIK,
    items: SUMMARY_HATODIK,
  },
  {
    type: 'summary',
    levels: NYOLCADIK,
    items: [
      ...SUMMARY_HATODIK,
      `**Negatív törtek:** pozitív közös nevező, a műveletet az előjeles számlálókkal végezd ($a - (-b) = a + b$).`,
      `**Negatív vegyes szám:** $-2\\frac{1}{3} = -\\frac{7}{3}$ (először mindig írd át áltörtbe!).`,
      `**Tört + tizedes:** végtelen tizedesnél váltsd a tizedes törtet közönséges törtbe.`,
    ],
  },

  // ── Gyors önellenőrzés (5 kérdés) ──────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Mennyi $\\frac{3}{10} + \\frac{4}{10}$?`,
        options: ['$\\frac{7}{20}$', '$\\frac{7}{10}$', '$\\frac{1}{10}$'],
        correct: 1,
        feedback: `A számlálókat összeadjuk ($3 + 4 = 7$), a nevező (10) változatlan marad: $\\frac{7}{10}$.`,
      },
      {
        question: `Mennyi $1 - \\frac{3}{7}$?`,
        options: ['$\\frac{4}{7}$', '$\\frac{2}{7}$', '$\\frac{4}{6}$'],
        correct: 0,
        feedback: `$1 = \\frac{7}{7}$, így $\\frac{7}{7} - \\frac{3}{7} = \\frac{4}{7}$.`,
      },
      {
        question: `A pizza $\\frac{5}{8}$ része elfogyott. Hányad része maradt?`,
        levels: NEGYEDIK,
        options: ['$\\frac{5}{8}$', '$\\frac{2}{8}$', '$\\frac{3}{8}$'],
        correct: 2,
        feedback: `$\\frac{8}{8} - \\frac{5}{8} = \\frac{3}{8}$ pizza maradt.`,
      },
      {
        question: `Mennyi $\\frac{1}{2} + \\frac{1}{3}$?`,
        levels: HATODIK,
        options: ['$\\frac{2}{5}$', '$\\frac{5}{6}$', '$\\frac{1}{6}$'],
        correct: 1,
        feedback: `Közös nevező a 6: $\\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$.`,
      },
      {
        question: `Mennyi $-2\\frac{1}{4}$ áltört alakban?`,
        levels: NYOLCADIK,
        options: ['$-\\frac{7}{4}$', '$-\\frac{9}{4}$', '$-\\frac{3}{4}$'],
        correct: 1,
        feedback: `$2\\frac{1}{4} = \\frac{9}{4}$, ezért a mínuszjellel $-\\frac{9}{4}$ (a $-\\frac{7}{4}$ a $-2 + \\frac{1}{4}$ hibás bontásból jönne).`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Lépésenként megoldott feladatok: egyenlő és különböző nevezők, vegyes számok kölcsönzéssel, negatív törtek, zárójelek és felvételi mintapéldák.`,
  },
];
