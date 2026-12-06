import type { ExamType, LessonBlock } from '../../../types';
import {
  DivisionLadder,
  DivisorCountMatrix,
  FactorTreeDiagram,
  PrimePowerBoxes,
  TenPowerStripDiagram,
  TrailingZerosPairs,
} from './figures';

const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_HATODIK = [
  `**Prímtényezős felbontás:** minden 1-nél nagyobb egész szám felírható **prímszámok szorzataként** (az 1 nem prímszám, ezért nem szerepel a szorzatban).`,
  `**A számelmélet alaptétele:** ez a felbontás a tényezők sorrendjétől eltekintve **egyértelmű**.`,
  `**Osztólétra:** a számot addig osztjuk a legkisebb lehetséges prímszámokkal ($2, 3, 5, 7, 11, \\dots$), amíg **1**-hez nem jutunk; a jobb oldalon álló prímek szorzata adja a felbontást.`,
  `**Oszthatóság:** egy szám pontosan akkor osztható egy másikkal, ha az osztó **minden prímtényezője** legalább ugyanannyiszor szerepel benne.`,
  `**Négyzetszám:** a prímtényezős felbontásban minden prím **páros** darabszor (párban) szerepel; a hiányzó tényezőkkel kiegészíthetjük négyzetszámmá.`,
];

const SUMMARY_NYOLCADIK = [
  `**Kanonikus alak:** a prímtényezős felbontás növekvő prímek hatványainak szorzataként: $N = p_1^{k_1} \\cdot p_2^{k_2} \\cdots p_r^{k_r}$.`,
  `**Osztók száma:** a $p_1^{k_1} \\cdot p_2^{k_2} \\cdots p_r^{k_r}$ alakból $(k_1+1)(k_2+1)\\cdots(k_r+1)$.`,
  `**Oszthatóság és hányados:** $A \\mid B$ pontosan akkor teljesül, ha $A$ minden prímtényezője $B$-ben legalább akkora kitevővel szerepel; a $B : A$ hányadoshoz a kitevőket **kivonjuk**.`,
  `**Négyzetszám és köbszám:** négyzetszámnál minden kitevő **2-vel**, köbszámnál minden kitevő **3-mal** osztható.`,
  `**Szorzat végén lévő nullák:** minden záró 0-hoz egy $2 \\cdot 5 = 10$ pár kell; mivel 2-esből általában több van, a nullák számát az **5-ös tényezők** száma határozza meg.`,
];

/**
 * 3.7 Prímtényezős felbontás – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const felbontasTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: HATODIK,
    body: `A **prímszámok** a számok „építőkövei”. Ahogyan egy legóvár felépíthető kis alapkockákból, úgy minden összetett szám is felírható prímszámok szorzataként — például $60 = 2 \\cdot 2 \\cdot 3 \\cdot 5$. Ebben a leckében megtanulod a **prímtényezős felbontás** két gyors módszerét (az **osztólétrát** és a **faktorfát**), és meglátod, hogyan olvasható le a felbontásból az **oszthatóság** vagy éppen az, hogyan tehetünk egy számot **négyzetszámmá**.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A **prímtényezős felbontás** a számelmélet egyik legerősebb eszköze a 8. osztályos felvételin is. Ha ismered két szám **kanonikus hatványalakját**, akkor osztás nélkül azonnal eldöntheted az **oszthatóságot** és leolvashatod a **hányadost**, egyetlen szorzattal megadhatod egy szám **összes osztójának számát**, kiegészíthetsz számokat **négyzet- vagy köbszámmá**, sőt azt is könnyedén megszámolhatod, hány **nullára végződik** egy hatalmas szorzat.`,
  },

  // ── 1. Mi a prímtényezős felbontás? ─────────────────────────
  { type: 'section', title: 'Mi a prímtényezős felbontás?' },
  {
    type: 'definition',
    term: 'Prímtényezős felbontás',
    body: `Egy 1-nél nagyobb természetes szám **prímtényezős felbontása** azt jelenti, hogy a számot kizárólag **prímszámok szorzataként** írjuk fel.
- A **prímszám** önmaga a saját prímtényezős felbontása: például $17 = 17$.
- Az **1** nem prímszám, ezért **soha** nem írjuk be prímtényezőnek! (Különben a $12 = 2 \\cdot 2 \\cdot 3 = 1 \\cdot 2 \\cdot 2 \\cdot 3 = 1 \\cdot 1 \\cdot 2 \\cdot 2 \\cdot 3$ végtelen sokféleképpen volna felírható.)`,
  },
  {
    type: 'rule',
    title: 'A számelmélet alaptétele',
    body: `Minden 1-nél nagyobb természetes szám felírható prímszámok szorzataként, és ez a felbontás a tényezők **sorrendjétől eltekintve egyértelmű**.

Például a 60 felbontható így is: $60 = 6 \\cdot 10 = (2 \\cdot 3) \\cdot (2 \\cdot 5)$, és így is: $60 = 4 \\cdot 15 = (2 \\cdot 2) \\cdot (3 \\cdot 5)$. Bár két különböző úton indultunk el, a végén pontosan ugyanazok a prímtényezők jönnek ki: **két 2-es, egy 3-as és egy 5-ös**.`,
  },
  {
    type: 'text',
    body: `Szokás szerint a prímtényezőket **növekvő sorrendben** írjuk fel:

$$
60 = 2 \\cdot 2 \\cdot 3 \\cdot 5
$$

Mivel a felbontás egyértelmű, ha két számnak **ugyanazok** a prímtényezői (ugyanannyiszor), akkor a két szám **egyenlő**.`,
  },

  // ── 2. A számelmélet alaptétele (egyértelműség) és gyors trükkök ──
  {
    type: 'section',
    title: 'A számelmélet alaptétele (egyértelműség) és gyors trükkök: 10-esek, 100-asok leválasztása',
  },
  {
    type: 'text',
    body: `Az egyértelműség nem csupán elméleti érdekesség: a felvételin sokszor azért működnek a trükkös feladatok, mert **egyetlen** számot sem lehet kétféleképpen prímszámok szorzatára bontani.
- Ha például tudjuk, hogy $a \\cdot b \\cdot c = 231$, és $a, b, c$ prímszámok, akkor a $231 = 3 \\cdot 7 \\cdot 11$ felbontásból **biztosan** ez a három prímszám adja az oldalakat vagy tényezőket.
- Ha két nagy szorzat egyenlőségét kell ellenőrizni (például $12 \\cdot 35 \\stackrel{?}{=} 15 \\cdot 28$), **nem kell kiszámolni** a szorzatokat: bontsd fel mindkét oldalt prímtényezőkre ($2^2 \\cdot 3 \\cdot 5 \\cdot 7$ mindkét oldal), és ha a prímtényezők darabszáma megegyezik, a két szám egyenlő!`,
  },
  {
    type: 'rule',
    title: 'Gyors trükk: 10, 100, 1000 azonnali leválasztása',
    body: `Ha egy szám $0$-ra végződik, **soha ne osztogasd egyesével 2-vel az osztólétrán** a legelejétől! Válaszd le rögtön a végét alkotó $10$-es hatványt:
- $10 = 2 \\cdot 5$
- $100 = 10 \\cdot 10 = 2 \\cdot 2 \\cdot 5 \\cdot 5 = 2^2 \\cdot 5^2$
- $1000 = 2 \\cdot 2 \\cdot 2 \\cdot 5 \\cdot 5 \\cdot 5 = 2^3 \\cdot 5^3$

Például: $3600 = 36 \\cdot 100$. A $36 = 4 \\cdot 9 = 2 \\cdot 2 \\cdot 3 \\cdot 3$, a $100 = 2 \\cdot 2 \\cdot 5 \\cdot 5$. Összevonva egyből megvan: $3600 = 2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 3 \\cdot 3 \\cdot 5 \\cdot 5 = 2^4 \\cdot 3^2 \\cdot 5^2$.`,
  },
  {
    type: 'figure',
    figure: (
      <TenPowerStripDiagram
        numberLabel="3600"
        nonZeroPart="36"
        nonZeroFactors="2 · 2 · 3 · 3  (2² · 3²)"
        zeroCount={2}
        finalCanonical="2⁴ · 3² · 5²"
        caption="Minden leválasztott 0 egy (2 · 5) párt ad: két 0 → 100 = 2² · 5²."
      />
    ),
    caption: 'A záró nullák leválasztása után már csak a sokkal kisebb nemnulla részt (itt a 36-ot) kell felbontani.',
  },
  {
    type: 'tip',
    title: 'Szorzatot se szorozz ki felbontás előtt!',
    body: `Ugyanígy működik két szám szorzatánál is: ha például a $18 \\cdot 350$ prímtényezős felbontását kérik, bontsd fel külön a $18$-at ($2 \\cdot 3 \\cdot 3$), a $35$-öt ($5 \\cdot 7$) és a $10$-et ($2 \\cdot 5$), majd rendezd sorba a prímeket: $2 \\cdot 2 \\cdot 3 \\cdot 3 \\cdot 5 \\cdot 5 \\cdot 7$. Így sosem téveszted el a nagy szorzást!`,
  },
  {
    type: 'mistake',
    title: 'A 100-at nem bontja tovább, vagy rosszul bontja',
    wrong: `„$4500 = 45 \\cdot 100 = 3 \\cdot 3 \\cdot 5 \\cdot 100$, vagy $100 = 2 \\cdot 5^2$.”`,
    why: `A $100$ összetett szám, nem maradhat a felbontásban; ráadásul $100 = 10 \\cdot 10$-ben **két** darab $2$-es és **két** darab $5$-ös van ($2 \\cdot 5^2$ csak $50$ lenne!).`,
    right: `Ahány $0$ áll a szám végén, **annyi $2$-es és annyi $5$-ös** jár érte: $4500 = (3^2 \\cdot 5) \\cdot (2^2 \\cdot 5^2) = 2^2 \\cdot 3^2 \\cdot 5^3$.`,
  },

  // ── 2. Felbontás osztólétrával és faktorfával ───────────────
  { type: 'section', title: 'Felbontás osztólétrával és faktorfával' },
  {
    type: 'text',
    body: `Kisebb számokat fejben is felbonthatunk ($18 = 2 \\cdot 9 = 2 \\cdot 3 \\cdot 3$), nagyobbaknál viszont két biztos, áttekinthető módszerünk van: a **faktorfa** és a **függőleges osztólétra**.`,
  },
  {
    type: 'rule',
    title: '1. módszer: Faktorfa',
    body: `A számot felbontjuk két nála kisebb tényező szorzatára, majd minden **összetett** tényezőt tovább bontunk addig, amíg az ágak végén már csak **prímszámok** maradnak. A végén a „leveleken” álló prímeket összeszorozzuk.`,
  },
  {
    type: 'figure',
    figure: (
      <FactorTreeDiagram
        root={{
          label: '60',
          children: [
            {
              label: '6',
              children: [
                { label: '2', isPrime: true },
                { label: '3', isPrime: true },
              ],
            },
            {
              label: '10',
              children: [
                { label: '2', isPrime: true },
                { label: '5', isPrime: true },
              ],
            },
          ],
        }}
        caption="60 = 2 · 2 · 3 · 5"
      />
    ),
    caption: 'A faktorfa bármilyen két jó osztóval indulhat (pl. 6 · 10 vagy 4 · 15), a prímszám-levelek mindig ugyanazok lesznek.',
  },
  {
    type: 'rule',
    title: '2. módszer: Osztólétra (függőleges vonallal)',
    body: `1. Írd le a számot, és húzz mellé jobbra egy **függőleges vonalat**.
2. Keresd meg a **legkisebb prímszámot** ($2, 3, 5, 7, 11, \\dots$), amely osztja a számot, és írd a vonal **jobb oldalára**.
3. Végezd el az osztást fejben vagy írásban, a hányadost írd a szám **alá**, a vonal bal oldalára.
4. Ismételd addig, amíg a bal oldalon **1** nem marad.
5. A vonal **jobb oldalán** álló prímek szorzata a keresett felbontás.`,
  },
  {
    type: 'figure',
    figure: (
      <DivisionLadder
        rows={[
          { left: '84', right: '2' },
          { left: '42', right: '2' },
          { left: '21', right: '3' },
          { left: '7', right: '7' },
        ]}
        caption="84 = 2 · 2 · 3 · 7"
      />
    ),
    caption: 'Osztólétra a 84-hez: a jobb oldalon végig csak prímszámok állnak, a sor alján az 1 zárja a létrát.',
  },
  {
    type: 'tip',
    title: 'Nem muszáj sorrendben haladni!',
    body: `Ha ránézésre látsz egy szembetűnő prímosztót (például a $3500$ végén két $0$ van, tehát osztható $2 \\cdot 5 = 10$-zel, sőt $100 = 2 \\cdot 2 \\cdot 5 \\cdot 5$-tel), nyugodtan kezdhetsz $5$-tel is az osztólétrán! A lényeg két dolog: a jobb oldalra **csak prímszám** kerülhet, a végeredményben pedig **rendezd növekvő sorrendbe** a prímeket.`,
  },
  {
    type: 'mistake',
    title: 'Összetett szám a jobb oldalon',
    wrong: `„$72 : 4 = 18$, ezért a jobb oldalra $4$-et írok: $72 = 4 \\cdot 2 \\cdot 3 \\cdot 3$.”`,
    why: `A $4$ **nem prímszám**, hanem összetett szám ($4 = 2 \\cdot 2$). Ha $4$-et hagysz a szorzatban, az még nem prímtényezős felbontás!`,
    right: `A $4$-et tovább kell bontani $2 \\cdot 2$-re: $72 = 2 \\cdot 2 \\cdot 2 \\cdot 3 \\cdot 3$. Az osztólétra jobb oldalára csak prím ($2, 3, 5, 7, \\dots$) írható.`,
  },

  // ── 3. Szorzat visszaállítása és kanonikus hatványalak ──────
  { type: 'section', title: 'Szorzat visszaállítása és kanonikus hatványalak' },
  {
    type: 'text',
    body: `Ha egy szám meg van adva a prímtényezős felbontásával, a tényezők összeszorzásával visszakapjuk magát a számot. Ilyenkor érdemes **ügyesen csoportosítani**: minden $2 \\cdot 5 = 10$ pár azonnal egy nullát ad a szorzat végére!`,
  },
  {
    type: 'rule',
    title: 'Ügyes szorzás visszaállításkor',
    body: `Állítsuk vissza a $2 \\cdot 2 \\cdot 2 \\cdot 3 \\cdot 5 \\cdot 7$ számot!
- Párosítsunk össze egy 2-est és egy 5-öst: $2 \\cdot 5 = 10$.
- A maradék: $(2 \\cdot 2) \\cdot (3 \\cdot 7) = 4 \\cdot 21 = 84$.
- Így az egész szorzat: $84 \\cdot 10 = 840$.

Nagy szorzat felbontásakor sem kell előbb összeszorozni a számokat! Például a $12 \\cdot 15$ felbontásához bontsd fel külön-külön: $12 = 2 \\cdot 2 \\cdot 3$ és $15 = 3 \\cdot 5$, így egyből $12 \\cdot 15 = 2 \\cdot 2 \\cdot 3 \\cdot 3 \\cdot 5$.`,
  },
  {
    type: 'definition',
    term: 'Kanonikus hatványalak',
    levels: NYOLCADIK,
    body: `Ha az azonos prímtényezőket **hatványként** foglaljuk össze és a prímeket növekvő sorrendbe rendezzük, a szám **kanonikus alakját** kapjuk:

$$
N = p_1^{k_1} \\cdot p_2^{k_2} \\cdots p_r^{k_r}
$$

Például: $360 = 2 \\cdot 2 \\cdot 2 \\cdot 3 \\cdot 3 \\cdot 5 = 2^3 \\cdot 3^2 \\cdot 5^1 = 2^3 \\cdot 3^2 \\cdot 5$. (Az 1-es kitevőt általában nem írjuk ki, de számoláskor ne feledkezz meg róla, hogy ott van!)`,
  },
  {
    type: 'rule',
    title: 'Számok összeszorzása kanonikus alakban',
    levels: NYOLCADIK,
    body: `Ha $A = 2^3 \\cdot 3^2 \\cdot 5$ és $B = 2 \\cdot 3^3 \\cdot 7$, akkor a szorzatuknál az azonos alapú hatványok kitevőit egyszerűen **összeadjuk**:

$$
A \\cdot B = 2^{3+1} \\cdot 3^{2+3} \\cdot 5^1 \\cdot 7^1 = 2^4 \\cdot 3^5 \\cdot 5 \\cdot 7
$$

Ugyanígy egy négyzetre emeléskor ($A^2$) minden kitevő **megduplázódik**, köbre emeléskor ($A^3$) **megháromszorozódik**: $(2^3 \\cdot 3^2)^2 = 2^6 \\cdot 3^4$.`,
  },

  // ── 4. Oszthatóság eldöntése a felbontásból ─────────────────
  { type: 'section', title: 'Oszthatóság eldöntése a felbontásból' },
  {
    type: 'rule',
    title: 'Mikor osztja egyik szám a másikat?',
    body: `Egy $B$ szám pontosan akkor osztható $A$-val (más szóval $A$ osztója $B$-nek, jelölése $A \\mid B$), ha **$A$ minden prímtényezője** szerepel $B$-ben is, mégpedig **legalább ugyanannyiszor** (legalább akkora kitevővel).

- Ha $A$-ban van olyan prímtényező, amely $B$-ből **hiányzik**, vagy $A$-ban **többször** szerepel, mint $B$-ben, akkor $B$ **nem osztható** $A$-val.`,
  },
  {
    type: 'figure',
    figure: (
      <PrimePowerBoxes
        topLabel="B = 360"
        bottomLabel="A = 24"
        columns={[
          { prime: '2', topExp: '2 · 2 · 2', bottomExp: '2 · 2 · 2', status: 'ok' },
          { prime: '3', topExp: '3 · 3', bottomExp: '3', status: 'ok' },
          { prime: '5', topExp: '5', bottomExp: '—', status: 'ok' },
        ]}
        note="24 osztója a 360-nak, a hányados a kimaradt tényezők szorzata: 3 · 5 = 15"
      />
    ),
    caption: 'A 360 tartalmazza a 24 összes prímtényezőjét (három 2-est és egy 3-ast), ezért 360 osztható 24-gyel.',
  },
  {
    type: 'text',
    body: `Nézzünk egy ellenpéldát is! Osztható-e $B = 2 \\cdot 2 \\cdot 3 \\cdot 5 \\cdot 5$ ($= 300$) az $A = 2 \\cdot 2 \\cdot 2 \\cdot 3$ ($= 24$) számmal?
- A 24-ben **három** darab 2-es van, a 300-ban viszont csak **két** darab 2-es!
- Tehát a 300 **nem osztható** 24-gyel.`,
  },
  {
    type: 'rule',
    title: 'A hányados és az utolsó jegyek leolvasása',
    levels: NYOLCADIK,
    body: `Ha $A \\mid B$, akkor a $B : A$ **hányadost** azonos alapú hatványoknál a kitevők **kivonásával** kapjuk meg:

$$
B = 2^5 \\cdot 3^4 \\cdot 5^2 \\cdot 7, \\qquad A = 2^2 \\cdot 3^4 \\cdot 5 \\quad\\implies\\quad \\frac{B}{A} = 2^{5-2} \\cdot 3^{4-4} \\cdot 5^{2-1} \\cdot 7 = 2^3 \\cdot 5 \\cdot 7 = 280
$$

Különösen hasznos felismerni a 10 hatványait a felbontásban:
- Ha egy számban van legalább egy $2$-es és egy $5$-ös, akkor osztható $10$-zel.
- Ha van benne $2^2 \\cdot 5^2 = 100$, akkor a végén **legalább két nulla** van.`,
  },

  // ── 5. Az osztók száma a felbontásból (8. osztály) ──────────
  { type: 'section', title: 'Az osztók száma a felbontásból', levels: NYOLCADIK },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `Hány pozitív osztója van a $12$-nek? A felbontása: $12 = 2^2 \\cdot 3^1$.
Minden osztójában a $2$-es kitevője $0, 1$ vagy $2$ lehet (ez **3 lehetőség**: $1, 2, 4$), a $3$-as kitevője pedig $0$ vagy $1$ lehet (ez **2 lehetőség**: $1, 3$). A két választás független egymástól, így egy szorzótáblával az **összes** osztót megkapjuk:`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <DivisorCountMatrix
        cornerLabel="12 osztói"
        colHeaders={['2⁰ = 1', '2¹ = 2', '2² = 4']}
        rowHeaders={['3⁰ = 1', '3¹ = 3']}
        cells={[
          ['1', '2', '4'],
          ['3', '6', '12'],
        ]}
        summaryText="(2 + 1) · (1 + 1) = 3 · 2 = 6 pozitív osztó"
      />
    ),
    caption: 'A 12 = 2² · 3¹ összes osztója egy 2 × 3-as rácsban: minden kitevőhöz +1-et adunk (a 0. hatvány miatt).',
  },
  {
    type: 'rule',
    title: 'Az osztók számának képlete',
    levels: NYOLCADIK,
    body: `Ha egy $N > 1$ szám kanonikus alakja $N = p_1^{k_1} \\cdot p_2^{k_2} \\cdots p_r^{k_r}$, akkor a pozitív osztóinak száma:

$$
d(N) = (k_1 + 1) \\cdot (k_2 + 1) \\cdots (k_r + 1)
$$

*Szemléltetés:* hány pozitív osztója van a $360$-nak?
Mivel $360 = 2^3 \\cdot 3^2 \\cdot 5^1$, az osztók száma:

$$
(3 + 1) \\cdot (2 + 1) \\cdot (1 + 1) = 4 \\cdot 3 \\cdot 2 = 24
$$`,
  },
  {
    type: 'mistake',
    title: 'Elfelejtett 1-es kitevő vagy +1',
    levels: NYOLCADIK,
    wrong: `„A $360 = 2^3 \\cdot 3^2 \\cdot 5$ osztóinak száma $3 \\cdot 2 \\cdot 1 = 6$, vagy $(3+1)(2+1) = 12$.”`,
    why: `Két tipikus hiba egyben: egyrészt a kitevőkhöz hozzá kell adni $1$-et (mert a $p^0 = 1$ is lehetséges), másrészt az önmagában álló $5$ valójában $5^1$, ami $(1+1) = 2$-es szorzót jelent!`,
    right: `Mindig írd ki fejben az $1$-es kitevőket is ($5^1$), és minden kitevőhöz adj $1$-et: $(3+1)(2+1)(1+1) = 24$.`,
  },

  // ── 6. Négyzetszámok, köbszámok és szorzat végi nullák ───────
  { type: 'section', title: 'Négyzetszámok, köbszámok és szorzat végi nullák' },
  {
    type: 'rule',
    title: 'Négyzetszám a prímtényezős felbontásban',
    body: `Egy szám akkor **négyzetszám** ($k^2 = k \\cdot k$), ha a prímtényezői két egyforma csoportba (párba) rendezhetők. Ez pontosan azt jelenti, hogy minden prímtényező **páros darabszor** fordul elő (hatványalakban minden kitevő **páros**).

*Példa:* A $12 = 2 \\cdot 2 \\cdot 3$ nem négyzetszám, mert a $3$-asnak nincs párja. Ha megszorozzuk $3$-mal, $12 \\cdot 3 = 36 = (2 \\cdot 3) \\cdot (2 \\cdot 3) = 6^2$, ami már négyzetszám!`,
  },
  {
    type: 'figure',
    figure: (
      <PrimePowerBoxes
        topLabel="72 = 2³ · 3²"
        bottomLabel="· 2 = 144"
        columns={[
          { prime: '2', topExp: '2 · 2 · 2', bottomExp: '+ 2  →  2⁴', status: 'add' },
          { prime: '3', topExp: '3 · 3', bottomExp: 'rendben (3²)', status: 'ok' },
        ]}
        note="A 72-ben páratlan számú 2-es van; egyetlen 2-essel szorozva 144 = 12² lesz."
      />
    ),
    caption: 'Négyzetszámmá kiegészítés: minden páratlan darabszámú (páratlan kitevőjű) prímtényezőt pótlunk egy újabbal.',
  },
  {
    type: 'rule',
    title: 'Köbszámok és a legkisebb osztó/szorzó (8. osztály)',
    levels: NYOLCADIK,
    body: `- **Köbszám ($k^3$):** akkor és csak akkor köbszám egy szám, ha kanonikus alakjában minden prímtényező kitevője **osztható 3-mal** ($0, 3, 6, 9, \\dots$).
- **Legkisebb szorzó:** a kitevőket felfelé egészítjük ki a legközelebbi $2$-vel (négyzetszám) vagy $3$-mal (köbszám) osztható számra.
  *Példa:* $72 = 2^3 \\cdot 3^2$. Ahhoz, hogy köbszám legyen, a $3^2$-t $3^3$-ra kell növelni, ezért a legkisebb pozitív egész szorzó a $3$ ($72 \\cdot 3 = 216 = 6^3$).
- **Legkisebb osztó:** a „fölösleges” kitevőmaradékot osztjuk ki.
  *Példa:* Melyik a legkisebb pozitív egész, amellyel $72 = 2^3 \\cdot 3^2$-t elosztva négyzetszámot kapunk? A $2$-esből páratlan van ($2^3$), ha egy $2$-essel elosztjuk, $72 : 2 = 36 = 6^2$.`,
  },
  {
    type: 'rule',
    title: 'Hány 0-ra végződik egy nagy szorzat? (8. osztály)',
    levels: NYOLCADIK,
    body: `Egy szorzat végén pontosan annyi **0** áll, ahány $10 = 2 \\cdot 5$ pár alakítható ki a prímtényezőiből. Mivel egy szorzatban a $2$-es és $5$-ös prímtényezők száma meghatározza a $10$-esek számát:

$$
\\text{záró nullák száma} = \\min(\\text{2-esek száma},\\ \\text{5-ösök száma})
$$

*Klasszikus felvételi példa:* Hány 0-ra végződik az $1 \\cdot 2 \\cdot 3 \\cdots 15$ szorzat?
- $2$-es sok van (minden páros szám ad legalább egyet), $5$-ös viszont sokkal ritkábban fordul elő!
- Nézzük csak az $5$-tel osztható tényezőket $1$-től $15$-ig: $5$, $10 = 2 \\cdot 5$, $15 = 3 \\cdot 5$.
- Mindegyikben egy-egy $5$-ös van, összesen **3 darab 5-ös** (és bőven több mint 3 darab 2-es). Tehát a szorzat pontosan **3 darab 0-ra** végződik! (Figyelem: a $25 = 5 \\cdot 5$ két 5-öst ad!)`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <TrailingZerosPairs
        twosCount={8}
        fivesCount={3}
        productLabel="1 · 2 · … · 15  (nyolc+ 2-es, három 5-ös)"
        highlightDoubleFive
        note="Csak annyi 10-es keletkezik, ahány (2 · 5) pár összeáll: itt 3 darab 0."
      />
    ),
    caption: 'A szorzat végi nullákat a (2 · 5) = 10 párok adják; az egymás utáni számok szorzatában mindig az 5-ösök a szűk keresztmetszet.',
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Vigyázz a „saját kézzel adott” hatványszorzatoknál!',
    body: `Ha nem $1 \\cdot 2 \\cdots n$ szorzatról van szó, hanem például $15^4 \\cdot 24^3$-ról, akkor **nem szabad** automatikusan csak az $5$-ösöket számolni! Bontsd fel az alapokat prímekre ($15^4 = 3^4 \\cdot 5^4$, $24^3 = 2^9 \\cdot 3^3$), és vedd a két kitevő közül a **kisebbet**: $\\min(9, 4) = 4$ záró $0$.`,
  },

  // ── 8. Hogyan lesz egy számból a legkisebb szorzóval négyzetszám vagy köbszám? ──
  {
    type: 'section',
    title: 'Hogyan lesz egy számból a legkisebb szorzóval négyzetszám vagy köbszám?',
  },
  {
    type: 'text',
    body: `A felvételi egyik leggyakoribb kérdéstípusa: *„Melyik a legkisebb pozitív egész szám, amellyel az adott számot megszorozva (vagy elosztva) négyzetszámot / köbszámot kapunk?”* A módszer kulcsa mindkét esetben a **csoportosítás** (6. o.) vagy a **kitevők oszthatósága** (8. o.).`,
  },
  {
    type: 'rule',
    title: 'Lépésről lépésre: legkisebb szorzó és legkisebb osztó',
    body: `1. **Bontsd fel** a számot prímtényezőkre (ha vannak záró nullák, válaszd le a $10, 100$-at!).
2. **Négyzetszámhoz ($k^2$):** minden prímtényezőből **páros** darab kell (6. o.: rendezzük **kettesével** párba a prímeket; 8. o.: minden kitevő legyen **2-vel osztható**).
   - *Legkisebb szorzó:* minden páratlan darabszámú (páratlan kitevőjű) prímből pótolunk **egy-egy** darabot.
   - *Legkisebb osztó:* ugyanezeket a páratlanul maradt „árva” prímeket osztjuk ki.
3. **Köbszámhoz ($k^3$):** minden prímtényezőből **3-mal osztható** darab kell (rendezzük **hármasával** a prímeket; minden kitevő legyen **3-mal osztható**).
   - *Legkisebb szorzó:* minden nem 3-mal osztható kitevőt felfelé egészítünk ki a következő $3$-as többszörösre ($1 \\to 3$-hoz kell $+2$; $2 \\to 3$-hoz kell $+1$; $4 \\to 6$-hoz kell $+2$).
   - *Legkisebb osztó:* a $3$-mal való osztási maradékot osztjuk ki (pl. $4 \\to 3$-hoz $: p^1$, $2 \\to 0$-hoz $: p^2$).`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <PrimePowerBoxes
        topLabel="540 = 2² · 3³ · 5¹"
        bottomLabel="· 50 = 30³"
        columns={[
          { prime: '2', topExp: '2²', bottomExp: '+ 2¹ → 2³', status: 'add' },
          { prime: '3', topExp: '3³', bottomExp: 'rendben (3³)', status: 'ok' },
          { prime: '5', topExp: '5¹', bottomExp: '+ 5² → 5³', status: 'add' },
        ]}
        note="Köbszámhoz minden kitevőnek 3-mal oszthatónak kell lennie: 2¹ · 5² = 50."
      />
    ),
    caption: 'Köbszámmá kiegészítés: a 2²-höz egy 2-es, az 5¹-hez két 5-ös hiányzik, így a legkisebb szorzó 2 · 25 = 50.',
  },
  {
    type: 'tip',
    title: 'Melyik szám négyzete vagy köbe lett az eredmény?',
    body: `Ha azt is kérdezik, **melyik szám négyzete** (vagy köbe) lett a kapott szám, nem kell gyököt vonni a hatalmas szorzatból!
- **Négyzetszámnál:** minden prím kitevőjét **felezd meg** (vagy minden párból vegyél **egyet**), és szorozd össze! Pl. $2^4 \\cdot 3^2 \\cdot 5^2 = (2^2 \\cdot 3 \\cdot 5)^2 = 60^2$.
- **Köbszámnál:** minden prím kitevőjét **oszd el 3-mal** (minden hármasból vegyél **egyet**)! Pl. $2^3 \\cdot 3^3 \\cdot 5^3 = (2 \\cdot 3 \\cdot 5)^3 = 30^3$.`,
  },
  {
    type: 'mistake',
    title: 'Összekeveri a legkisebb szorzót és osztót, vagy megfeledkezik a 2-szeres pótlásról',
    wrong: `„A $180 = 2^2 \\cdot 3^2 \\cdot 5^1$ számhoz köbszámhoz elég $2 \\cdot 3 \\cdot 5 = 30$-cal szorozni.”`,
    why: `A $30 = 2 \\cdot 3 \\cdot 5$ megszorzása $2^3 \\cdot 3^3 \\cdot 5^2$-t adna, ahol az $5$-ös kitevője csak $2$ — márpedig köbszámhoz az $5$-ösből is **3 darab** kell ($5^1$-hez még $5^2 = 25$ hiányzik)!`,
    right: `Mindig ellenőrizd a végeredmény minden kitevőjét! $180 \\cdot (2 \\cdot 3 \\cdot 5^2) = 180 \\cdot 150 = 2^3 \\cdot 3^3 \\cdot 5^3 = 30^3 = 27\\,000$.`,
  },

  // ── Összefoglaló, önellenőrzés ─────────────────────────────
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },
  {
    type: 'check',
    questions: [
      {
        question: `Melyik a **90** helyes prímtényezős felbontása?`,
        options: ['$2 \\cdot 3 \\cdot 3 \\cdot 5$', '$2 \\cdot 5 \\cdot 9$', '$1 \\cdot 2 \\cdot 3 \\cdot 3 \\cdot 5$'],
        correct: 0,
        feedback: `A 9 összetett szám ($9 = 3 \\cdot 3$), az 1 pedig nem prímszám, ezért egyik sem szerepelhet a prímtényezős felbontásban. Helyesen: $90 = 2 \\cdot 3 \\cdot 3 \\cdot 5$.`,
      },
      {
        question: `Melyik szám prímtényezős felbontása a $2 \\cdot 2 \\cdot 3 \\cdot 5 \\cdot 7$?`,
        options: ['210', '420', '840'],
        correct: 1,
        feedback: `Csoportosíts ügyesen: $(2 \\cdot 5) = 10$, a többi $(2 \\cdot 3 \\cdot 7) = 42$, így $42 \\cdot 10 = 420$.`,
      },
      {
        question: `Osztható-e a $B = 2 \\cdot 2 \\cdot 3 \\cdot 5 \\cdot 7$ szám a $12$-vel?`,
        options: ['Igen, mert $12 = 2 \\cdot 2 \\cdot 3$ benne van', 'Nem, mert nincs benne 12', 'Nem, mert a 7 nem osztja a 12-t'],
        correct: 0,
        feedback: `A $12 = 2 \\cdot 2 \\cdot 3$ minden prímtényezője (két 2-es és egy 3-as) megvan $B$-ben is, tehát $B$ osztható $12$-vel (a hányados $5 \\cdot 7 = 35$).`,
      },
      {
        question: `Melyik a legkisebb pozitív egész szám, amellyel a $2 \\cdot 3 \\cdot 3 \\cdot 5$ számot megszorozva **négyzetszámot** kapunk?`,
        options: ['$2$', '$5$', '$10$'],
        correct: 2,
        feedback: `A $3$-asból pár van ($3 \\cdot 3$), viszont a $2$-esből és az $5$-ösből csak egy-egy van. Mindkettőt pótolni kell: $2 \\cdot 5 = 10$. (Ellenőrzés: $90 \\cdot 10 = 900 = 30^2$.)`,
      },
      {
        question: `Hány osztólétra-lépés (prímtényező) van a **32** felbontásában?`,
        levels: HATODIK,
        options: ['4', '5', '6'],
        correct: 1,
        feedback: `$32 = 2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2$, vagyis öt darab 2-es prímtényező áll az osztólétra jobb oldalán.`,
      },
      {
        question: `Hány pozitív osztója van a $2^3 \\cdot 3^1 \\cdot 5^2$ számnak?`,
        levels: NYOLCADIK,
        options: ['$6$', '$12$', '$24$'],
        correct: 2,
        feedback: `A kitevőkhöz $1$-et adunk, és összeszorozzuk: $(3+1) \\cdot (1+1) \\cdot (2+1) = 4 \\cdot 2 \\cdot 3 = 24$.`,
      },
      {
        question: `Melyik a legkisebb pozitív egész, amellyel a $2^4 \\cdot 3^2 \\cdot 5$ számot **megszorozva** köbszámot kapunk?`,
        levels: NYOLCADIK,
        options: ['$2 \\cdot 3 \\cdot 5 = 30$', '$2^2 \\cdot 3 \\cdot 5^2 = 300$', '$3 \\cdot 5^2 = 75$'],
        correct: 1,
        feedback: `Köbszámnál minden kitevőnek oszthatónak kell lennie $3$-mal: a $2^4$-hez kell $2^2$ (hogy $2^6$ legyen), a $3^2$-hez kell $3^1$ ($3^3$), az $5^1$-hez kell $5^2$ ($5^3$). Így $2^2 \\cdot 3 \\cdot 5^2 = 300$.`,
      },
      {
        question: `Hány darab $0$-ra végződik az $1 \\cdot 2 \\cdot 3 \\cdots 25$ szorzat?`,
        levels: NYOLCADIK,
        options: ['$5$', '$6$', '$7$'],
        correct: 1,
        feedback: `Az $5$-ös prímtényezők az $5, 10, 15, 20, 25$ számokban vannak: az első négyben $1-1$ darab, a $25 = 5 \\cdot 5$-ben pedig **két** darab $5$-ös van! Ez összesen $4 + 2 = 6$ darab $5$-ös, tehát $6$ darab $0$-ra végződik.`,
      },
      {
        question: `Melyik a **4500** helyes prímtényezős felbontása a $100$-as leválasztásával?`,
        options: ['$2 \\cdot 3^2 \\cdot 5^2$', '$2^2 \\cdot 3^2 \\cdot 5^3$', '$2^2 \\cdot 3 \\cdot 5^3$'],
        correct: 1,
        feedback: `Válasszuk le a két nullát: $4500 = 45 \\cdot 100 = (3^2 \\cdot 5) \\cdot (2^2 \\cdot 5^2) = 2^2 \\cdot 3^2 \\cdot 5^3$.`,
      },
      {
        question: `Ha $N = 2^a \\cdot 3^2$ számnak pontosan **12** pozitív osztója van, mennyi az $a$ kitevő értéke?`,
        levels: NYOLCADIK,
        options: ['$2$', '$3$', '$4$'],
        correct: 1,
        feedback: `Az osztók száma $(a+1) \\cdot (2+1) = (a+1) \\cdot 3 = 12$, ahonnan $a+1 = 4$, tehát $a = 3$.`,
      },
      {
        question: `Melyik a legkisebb pozitív egész, amellyel a $180 = 2 \\cdot 2 \\cdot 3 \\cdot 3 \\cdot 5$ számot **elosztva** négyzetszámot kapunk, és melyik szám négyzete lesz?`,
        levels: HATODIK,
        options: ['$5$-tel, és $6^2 = 36$', '$4$-gyel, és $9^2 = 81$', '$15$-tel, és $3^2 = 9$'],
        correct: 0,
        feedback: `A $180$-ban a $2$-esből és a $3$-asból is van pár ($2 \\cdot 2$ és $3 \\cdot 3$), csak az egyedül álló $5$-öst kell elosztani: $180 : 5 = 36 = 6^2$.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Kidolgozott példák az osztólétrától és az oszthatóságtól az osztók számán át a felvételi feladatokig.`,
  },
];
