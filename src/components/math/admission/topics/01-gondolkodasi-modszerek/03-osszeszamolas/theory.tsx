import type { ExamType, LessonBlock } from '../../../types';
import { TreeDiagram, uniformTree } from '../../../figures/TreeDiagram';
import { SlotDiagram } from '../../../figures/SlotDiagram';
import { CoinFlipCases, DiceSumGrid, ProductGrid } from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

const SUMMARY_FELSO = [
  `Először döntsd el: **számít-e a sorrend**, és **ismétlődhet-e** egy elem.`,
  `Kevés esetnél: **szótársorrend**, ágrajz vagy táblázat. Minden ágvég, illetve mező egy eset.`,
  `**Szorzási szabály:** egymás utáni döntéseknél a lehetőségek száma összeszorzódik, ha a számuk nem függ a korábbi döntésektől.`,
  `„És” → szorzás; „vagy” (egymást kizáró csoportok) → összeadás.`,
  `Feltételnél a **kényes hellyel** kezdj; ütköző feltételeknél **bonts esetekre**, és add össze őket.`,
];

/**
 * 1.3 Összeszámolás – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const osszeszamolasTheory: LessonBlock[] = [
  {
    type: 'text',
    body: `Az összeszámolási feladatok mind ugyanazt kérdezik: **hányféleképpen** történhet meg valami? Hányféle öltözet, kód, szám, sorrend lehetséges? Ebben a leckében megtanulod, hogyan lehet **biztosan** megszámolni az eseteket úgy, hogy egy se maradjon ki, és egyiket se számold kétszer.`,
  },

  // ── 1. Mit számolunk meg? ──────────────────────────────────
  { type: 'section', title: 'Mit számolunk meg?' },
  {
    type: 'definition',
    term: 'Eset (lehetőség)',
    body: `Egy **teljes** választás, amely a feladat minden kérdésére választ ad. Ha egy pólót és egy nadrágot választunk, akkor egy eset például: *piros póló + farmer*. A „piros póló” önmagában még nem eset, csak egy döntés.`,
  },
  {
    type: 'text',
    body: `Mielőtt számolni kezdesz, döntsd el, **mi számít különböző esetnek**. Ehhez két kérdést kell feltenni:`,
  },
  {
    type: 'rule',
    title: 'A két alapkérdés',
    body: `1. **Számít a sorrend?** A 12 és a 21 két különböző szám, tehát ott a sorrend számít. Egy szendvicsben viszont a „sajt + sonka” ugyanaz, mint a „sonka + sajt”.
2. **Ismétlődhet egy elem?** Egy kódban lehet kétszer ugyanaz a számjegy (pl. 553). Számkártyákból viszont nem, hiszen minden kártyából csak egy van.`,
  },
  {
    type: 'mistake',
    title: '„A 12 és a 21 ugyanaz”',
    wrong: `„Az 1 és 2 számjegyekből csak egy kétjegyű szám készíthető, mert mindkettőben ugyanaz a két számjegy van.”`,
    why: `A számoknál a **helyiérték** miatt a sorrend számít: a 12 tizenkettő, a 21 huszonegy.`,
    right: `Két különböző szám van: **12** és **21**. Ez két külön eset.`,
  },

  // ── 2. Rendszeres felsorolás ───────────────────────────────
  { type: 'section', title: 'Rendszeres felsorolás' },
  {
    type: 'text',
    body: `Ha kevés eset van, a legbiztosabb, ha **mindet felírjuk**. Ha viszont össze-vissza írjuk fel őket, nem tudjuk ellenőrizni, kimaradt-e valami. Ezért úgy dolgozunk, mint egy **szótár**: minden szónak pontosan egy helye van benne, így semmi sem maradhat ki, és semmi sem kerülhet bele kétszer.`,
  },
  {
    type: 'rule',
    title: 'Szótársorrend',
    body: `1. **Rögzítsd az első helyet** a legkisebb (vagy ábécében első) lehetőséggel, és sorold fel hozzá az összes folytatást.
2. Lépj a következő értékre az első helyen, és ismételd.
3. Minden „csoport” (azonos kezdetű sor) egyformán épül fel, így könnyű ellenőrizni.`,
  },
  {
    type: 'text',
    body: `*Szemléltetés:* az **A, B, C** betűkből kétbetűs „szavakat” készítünk, minden betűt egy szóban legfeljebb egyszer használva:

| A-val kezdődők | B-vel kezdődők | C-vel kezdődők |
|---|---|---|
| AB, AC | BA, BC | CA, CB |

Három sor, mindegyikben 2 szó, összesen **6** szó. Látszik, hogy egyik sem maradt ki.`,
  },

  // ── 3. Ágrajz ──────────────────────────────────────────────
  { type: 'section', title: 'Ágrajz' },
  {
    type: 'definition',
    term: 'Ágrajz (döntési fa)',
    body: `Olyan rajz, amely **lépésenként** mutatja a döntéseket. Egy pontból indulunk; minden döntésnél annyi ág indul tovább, ahány lehetőség van.
- Egy **út** az indulóponttól egy ág végéig: **egy eset**.
- Az esetek száma = az **ágvégek** (levelek) száma.`,
  },
  {
    type: 'figure',
    figure: (
      <TreeDiagram
        branches={uniformTree([
          ['piros', 'kék'],
          ['farmer', 'rövid', 'melegítő'],
        ])}
        columnTitles={['póló', 'nadrág']}
        numberLeaves
      />
    ),
    caption: 'Két póló és háromféle nadrág. Minden út egy öltözet, a 6 ágvég 6 öltözetet jelent.',
  },
  {
    type: 'text',
    body: `Az ágrajz különösen akkor hasznos, ha **nem minden ágon ugyanannyi** folytatás van: például ha egy választás kizár egy másikat. Ilyenkor a kizárt ágat egyszerűen áthúzzuk.`,
  },

  // ── 4. Táblázat ────────────────────────────────────────────
  { type: 'section', title: 'Táblázat' },
  {
    type: 'text',
    body: `Ha pontosan **két** döntésünk van, a táblázat még áttekinthetőbb az ágrajznál. A **sorok** az első döntés lehetőségei, az **oszlopok** a másodiké. Minden mező egy eset: egy (sor; oszlop) pár. A mezőbe azt írhatjuk, ami a feladatban érdekes, például két kocka esetén a dobott számok összegét.`,
  },
  {
    type: 'figure',
    figure: <DiceSumGrid />,
    caption: 'Két dobókocka: 6 sor és 6 oszlop, vagyis 36 mező, azaz 36 különböző dobáspár. A mezőkben a dobott számok összege áll.',
  },

  // ── 5. Szorzási szabály ────────────────────────────────────
  { type: 'section', title: 'A szorzási szabály' },
  {
    type: 'text',
    body: `Rendezzük át a pólós ágrajzot táblázattá! A sorok a pólók, az oszlopok a nadrágok, és minden mező egy öltözet.`,
  },
  {
    type: 'figure',
    figure: <ProductGrid rows={['piros', 'kék']} cols={['farmer', 'rövid', 'melegítő']} rowTitle="póló" colTitle="nadrág" />,
    caption: '2 sor és 3 oszlop: a mezők száma $2 \\cdot 3 = 6$, ugyanannyi, mint az ágrajz ágvégeinek száma.',
  },
  {
    type: 'text',
    body: `Egy téglalap alakú táblázat mezőinek számát **szorzással** kapjuk meg: sorok száma × oszlopok száma. Ezért nem kell minden esetet felírni: elég tudni, **hány lehetőség van az egyes döntéseknél**, és ezeket összeszorozni.`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `Három döntésnél ugyanez a helyzet, csak a „táblázat” háromdimenziós, mint egy téglatest: a kis kockák száma $a \\cdot b \\cdot c$.`,
  },
  {
    type: 'rule',
    title: 'Szorzási szabály',
    levels: FELSO,
    body: `Ha egy választás **egymás utáni döntésekből** áll, és az első döntésnél $a$, a másodiknál $b$, a harmadiknál $c$ lehetőség van, akkor az esetek száma:

$$
a \\cdot b \\cdot c
$$`,
  },
  {
    type: 'rule',
    title: 'Ha minden ágon ugyanannyi folytatás van, szorozhatsz',
    levels: NEGYEDIK,
    body: `Ha mindegyik pólóhoz ugyanannyi (3) nadrág választható, akkor az öltözetek száma: pólók száma × nadrágok száma, azaz $2 \\cdot 3 = 6$. Ez ugyanaz, mintha megszámolnád az ágrajz ágvégeit.`,
  },
  {
    type: 'definition',
    term: 'A szorzás feltétele',
    levels: FELSO,
    body: `Szorozni akkor szabad, ha minden döntésnél a lehetőségek **száma** nem függ attól, mit választottunk korábban. A lehetőségek **maguk** lehetnek mások, csak a számuk legyen ugyanannyi!

*Példa:* különböző jegyű háromjegyű számok az 1, 2, 3, 4 jegyekből. Ha elsőnek az 1-est választom, a második helyre a 2, 3, 4 jöhet; ha a 2-est, akkor az 1, 3, 4. Ezek **más** jegyek, de mindig **3** van belőlük. Ezért szorozhatunk: $4 \\cdot 3 \\cdot 2 = 24$.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <SlotDiagram
        slots={[
          { value: '4', label: '1. hely' },
          { value: '3', label: '2. hely' },
          { value: '2', label: '3. hely' },
        ]}
        result="24"
      />
    ),
    caption: '„Helyek” rajz: minden helyre beírjuk, hány lehetőség van ott, és a számokat összeszorozzuk.',
  },
  {
    type: 'text',
    levels: FELSO,
    body: `**Mikor nem működik?** Keressünk **páros**, különböző jegyű kétjegyű számokat a **0, 1, 2** jegyekből! Az ágrajzon látszik, hogy az ágak nem egyformák:`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <TreeDiagram
        branches={[
          { label: '1', children: [{ label: '0' }, { label: '2' }] },
          { label: '2', children: [{ label: '0' }, { label: '1', crossed: true }] },
        ]}
        columnTitles={['tízes', 'egyes']}
        pathSeparator=""
      />
    ),
    caption: 'Ha az első jegy 1, a végére 2 jegy jöhet (10, 12). Ha az első jegy 2, csak 1 (20), mert a 21 páratlan. Ezért nem $2 \\cdot 2$, hanem $2 + 1 = 3$ szám van.',
  },

  // ── 6. És / vagy ───────────────────────────────────────────
  { type: 'section', title: '„És” vagy „vagy”: szorzás vagy összeadás?' },
  {
    type: 'text',
    body: `Az összeszámolás két alapművelete a szorzás és az összeadás. Hogy melyik kell, azt a helyzet dönti el, és sokszor a feladat szövege is elárulja:`,
  },
  {
    type: 'rule',
    title: 'Szorzás vagy összeadás?',
    body: `| Helyzet | Kulcsszó | Művelet |
|---|---|---|
| Több döntést hozunk **egymás után**, és mindegyiket meghozzuk | **és** | **szorzás** |
| **Egymást kizáró** csoportok közül **egyetlen** lehetőséget választunk | **vagy** | **összeadás** |

*Szemléltetés:* egy kosárban 4 alma és 3 körte van.
- **Egy** gyümölcsöt veszek ki (almát **vagy** körtét): $4 + 3 = 7$ lehetőség.
- Egy almát **és** egy körtét is kiveszek: $4 \\cdot 3 = 12$ lehetőség.`,
  },
  {
    type: 'mistake',
    title: 'Összeadás szorzás helyett',
    wrong: `„Katinak 3 szoknyája és 5 blúza van, tehát $3 + 5 = 8$-féle öltözetet állíthat össze.”`,
    why: `Kati egy szoknyát **és** egy blúzt is felvesz: ez két egymás utáni döntés.`,
    right: `Minden szoknyához 5 blúz választható: $3 \\cdot 5 = 15$ öltözet. Az összeadás akkor lenne jó, ha csak **egy** ruhadarabot választana.`,
  },

  // ── 7. Feltételek és esetek ────────────────────────────────
  { type: 'section', title: 'Feltételek és esetek', levels: FELSO },
  {
    type: 'text',
    levels: FELSO,
    body: `A felvételi feladatokban szinte mindig van **feltétel**: a szám legyen páros, ne kezdődjön 0-val, legyen nagyobb 500-nál… Egy feltétel **csökkenti** a lehetőségek számát azon a helyen, amelyre vonatkozik.`,
  },
  {
    type: 'rule',
    title: 'Kényes hely először',
    levels: FELSO,
    body: `Azt a helyet töltsd ki **elsőként**, amelyre a feltétel vonatkozik.

*Miért?* Ha a kényes helyet hagyod utoljára, ott a lehetőségek száma azon múlik, mit használtál el korábban. (Például elfogyott-e már az egyetlen páros jegy?) Ha elsőként töltöd ki, a többi helyen már egyszerűen csak „a maradékból” választasz, és a számuk nem függ a korábbi döntéstől.`,
  },
  {
    type: 'rule',
    title: 'Esetszétválasztás',
    levels: FELSO,
    body: `Ha két feltétel **ütközik** (tipikusan: a 0 páros, tehát állhat a végén, de elöl nem állhat), akkor egyetlen szorzat nem elég. Ilyenkor:
1. bontsd a lehetőségeket **egymást kizáró esetekre** (pl. „0-ra végződik” és „nem 0-ra végződik”);
2. minden eseten belül már működik a szorzási szabály;
3. az eseteket **add össze**, hiszen ez „vagy” helyzet.`,
  },

  // ── 8. Komplementer ────────────────────────────────────────
  { type: 'section', title: '„Legalább egy”: számolj fordítva!', levels: NYOLCADIK },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A „**legalább egy**” sok esetet takar: lehet benne pontosan 1, 2, 3… darab. Ezeket egyenként számolni hosszú és hibalehetőségekkel teli. Az **ellentéte** viszont egyetlen, jól számolható eset: „**egy sem**”.`,
  },
  {
    type: 'definition',
    term: 'Komplementer (ellentett) számolás',
    levels: NYOLCADIK,
    body: `Számold meg az **összes** esetet és a **rossz** eseteket, és vond ki őket egymásból:

$$
\\text{jó esetek} = \\text{összes eset} - \\text{rossz esetek}
$$`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <CoinFlipCases />,
    caption: 'Három pénzfeldobásnál $2 \\cdot 2 \\cdot 2 = 8$ sorozat van. Egy sincs fej csak az III-ban, így legalább egy fej $8 - 1 = 7$ sorozatban van.',
  },

  // ── 9. Melyik módszer? ─────────────────────────────────────
  { type: 'section', title: 'Melyik módszert válasszam?' },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `| Ha… | akkor… |
|---|---|
| kevés eset van, és fel kell írni őket | **rendszeres felsorolás** |
| több lépésben döntünk | **ágrajz** |
| minden ágon ugyanannyi a folytatás | **szorzás** |`,
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `| Ha… | akkor… |
|---|---|
| kevés eset van (kb. 12-ig), vagy fel kell írni őket | **rendszeres felsorolás** vagy **ágrajz** |
| két döntés van, párokat keresünk | **táblázat** |
| sok, egymás utáni döntés, mindig ugyanannyi lehetőséggel | **szorzási szabály** |
| a feltételek miatt az ágak nem egyformák | **esetszétválasztás**, majd összeadás |`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `| Ha… | akkor… |
|---|---|
| kevés eset van (kb. 12-ig), vagy fel kell írni őket | **rendszeres felsorolás** vagy **ágrajz** |
| két döntés van, párokat keresünk | **táblázat** |
| sok, egymás utáni döntés, mindig ugyanannyi lehetőséggel | **szorzási szabály** |
| a feltételek miatt az ágak nem egyformák | **esetszétválasztás**, majd összeadás |
| „legalább egy”, „nem mind” | **komplementer**: összes − rossz |`,
  },

  // ── Összefoglaló, önellenőrzés ─────────────────────────────
  {
    type: 'summary',
    levels: NEGYEDIK,
    items: [
      `Először döntsd el: **számít-e a sorrend**, és **ismétlődhet-e** valami.`,
      `Felsorolásnál haladj **rendben**, mint a szótárban.`,
      `Az ágrajzon minden **ágvég egy eset**.`,
      `Ha minden ágon ugyanannyi a folytatás, **szorozhatsz**.`,
      `„És” → szorzás; „vagy” → összeadás.`,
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
    items: [...SUMMARY_FELSO, `„Legalább egy” → **összes − egy sem**.`],
  },
  {
    type: 'check',
    questions: [
      {
        question: `Mit jelent az ágrajzon egy **ágvég**?`,
        options: ['Egy döntést', 'Egy teljes esetet', 'A lehetőségek számát'],
        correct: 1,
        feedback: `Az indulóponttól egy ágvégig vezető út minden döntést tartalmaz, tehát egy **teljes eset**.`,
      },
      {
        question: `Melyik helyzetben **szorzunk**?`,
        options: ['4 alma és 3 körte közül egy gyümölcsöt választok', '4 alma közül egyet **és** 3 körte közül is egyet választok'],
        correct: 1,
        feedback: `Két döntést hozunk egymás után („és”), ezért szorzunk: $4 \\cdot 3 = 12$. Az első helyzetben összeadunk: $4 + 3 = 7$.`,
      },
      {
        question: `Számkártyákból háromjegyű számokat rakunk ki. Számít a sorrend?`,
        options: ['Igen, mert a 123 és a 321 más szám', 'Nem, mert ugyanazok a kártyák'],
        correct: 0,
        feedback: `A számoknál a helyiérték miatt mindig számít a sorrend.`,
      },
      {
        question: `Mikor **nem** szorozhatunk egyszerűen?`,
        levels: FELSO,
        options: [
          'Ha egy döntésnél a lehetőségek száma attól függ, mit választottunk korábban',
          'Ha a lehetőségek mások, de a számuk mindig ugyanannyi',
        ],
        correct: 0,
        feedback: `A szorzáshoz csak az kell, hogy a lehetőségek **száma** ne változzon. Ha változik (az ágak nem egyformák), bontsunk esetekre.`,
      },
      {
        question: `Mi a „legalább egy hetes van a kódban” állítás ellentéte?`,
        levels: NYOLCADIK,
        options: ['Pontosan egy hetes van', 'Egy hetes sincs', 'Minden jegy hetes'],
        correct: 1,
        feedback: `Ha nem igaz, hogy legalább egy hetes van, akkor **egy sincs**. Ezt számoljuk meg, és vonjuk ki az összesből.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Lépésenként megoldott példák az egyszerűtől a felvételi szintig, tipikus hibákkal és pontozott felvételi feladatokkal.`,
  },
];
