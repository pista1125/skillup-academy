import type { GradLessonBlock, GradLevel } from '../../../types';
import { CaseSplitParity, ComplementBar, SlotDiagram, TreeDiagram, VennSieveTwo } from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 2.1 Összeszámlálás, szorzási szabály – KIDOLGOZOTT FELADATOK.
 * A `basedOn` mezők a Tananyag (theory.tsx) szakaszcímeit hivatkozzák PONTOSAN.
 */
export const osszeszamlalasExamples: GradLessonBlock[] = [
  // ── Alapfeladatok ──────────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Utazás átszállással',
    difficulty: 1,
    basedOn: 'Fadiagram és táblázat',
    levels: KOZEP,
    problem: `Az $A$ városból $B$-be 2 különböző főút, $B$-ből $C$-be 3 különböző mellékút vezet. Hányféleképpen juthatunk el $A$-ból $C$-be $B$-n keresztül?`,
    steps: [
      {
        text: `Minden $A \\to B$ választáshoz 3 különböző $B \\to C$ folytatás tartozik. Rajzoljuk fel fadiagramon:`,
        figure: (
          <TreeDiagram
            rootLabel="A"
            level1={['1. főút', '2. főút']}
            level2={['a út', 'b út', 'c út']}
            summaryText="2 × 3 = 6 útvonal"
          />
        ),
      },
      { text: `A szorzási szabállyal közvetlenül: $2 \\cdot 3 = 6$ különböző útvonal.` },
    ],
    answer: `6-féleképpen juthatunk el $A$-ból $C$-be.`,
  },
  {
    type: 'example',
    title: 'Pénzváltás rendszerezett felsorolással',
    difficulty: 1,
    basedOn: 'Rendszerezett felsorolás',
    levels: KOZEP,
    problem: `Hányféleképpen fizethetünk ki pontosan $50\\text{ Ft}$-ot $5$, $10$ és $20\\text{ Ft}$-os érmékkel (bármelyikből korlátlan darab áll rendelkezésre)?`,
    steps: [
      { text: `Csoportosítsunk a **legnagyobb érme** ($20\\text{ Ft}$) darabszáma szerint, azon belül csökkentsük a $10\\text{ Ft}$-osok számát!` },
      {
        text: `- **2 db 20-as** (marad $10\\text{ Ft}$): $1$ db 10-es; vagy $0$ db 10-es és $2$ db 5-ös $\\rightarrow$ **2 eset**.
- **1 db 20-as** (marad $30\\text{ Ft}$): a 10-esek száma lehet $3, 2, 1$ vagy $0$ (a maradékot mindig egyértelműen kipótoljuk 5-ösökkel) $\\rightarrow$ **4 eset**.
- **0 db 20-as** (marad $50\\text{ Ft}$): a 10-esek száma lehet $5, 4, 3, 2, 1$ vagy $0$ $\\rightarrow$ **6 eset**.`,
      },
      { text: `Az esetek páronként diszjunktak, így összeadjuk őket: $2 + 4 + 6 = 12$.` },
    ],
    answer: `12-féleképpen fizethetjük ki az $50\\text{ Ft}$-ot.`,
  },
  {
    type: 'example',
    title: 'Négyjegyű PIN-kódok',
    difficulty: 1,
    basedOn: 'A szorzási szabály',
    levels: KOZEP,
    problem: `Egy bankkártya PIN-kódja négy számjegyből áll ($0$-tól $9$-ig, és $0$-val is kezdődhet).
a) Hány különböző PIN-kód létezik?
b) Hány olyan PIN-kód van, amelyben minden számjegy különböző?`,
    steps: [
      { text: `**a)** Mind a négy helyre bármelyik számjegy kerülhet a 10 közül: $10 \\cdot 10 \\cdot 10 \\cdot 10 = 10^4 = 10\\,000$.` },
      {
        text: `**b)** Itt a $0$ állhat elöl, tehát az 1. helyen 10, a 2.-on 9, a 3.-on 8, a 4.-en 7 lehetőség van:`,
        figure: (
          <SlotDiagram
            title="4-jegyű PIN-kód különböző számjegyekkel"
            slots={[
              { label: '1. jegy', count: '10', note: '0 is lehet' },
              { label: '2. jegy', count: '9', note: '1 foglalt' },
              { label: '3. jegy', count: '8', note: '2 foglalt' },
              { label: '4. jegy', count: '7', note: '3 foglalt' },
            ]}
            resultText="10 · 9 · 8 · 7 = 5040 db"
          />
        ),
      },
    ],
    answer: `a) $10\\,000$ db; b) $5040$ db.`,
  },

  // ── Közepes feladatok ──────────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Négyjegyű számok adott számjegyekből',
    difficulty: 2,
    basedOn: 'Számképzés: ismétléssel és anélkül',
    problem: `A $0, 1, 2, 3, 4, 5$ számjegyekből négyjegyű számokat készítünk. Hány ilyen szám van, ha:
a) egy számjegy többször is szerepelhet;
b) minden számjegy legfeljebb egyszer szerepelhet?`,
    steps: [
      { text: `Összesen $6$ számjegyünk van, és valódi négyjegyű számnál az első helyre a $0$ **nem** kerülhet.` },
      { text: `**a)** Első helyre $5$ féle ($1..5$), a többi három helyre $6$-féle jegy kerülhet: $5 \\cdot 6 \\cdot 6 \\cdot 6 = 5 \\cdot 216 = 1080$.` },
      { text: `**b)** Első helyre $5$ féle ($0$ tiltva); a másodikra a maradék $5$ jegy bármelyike (már a $0$ is!); a harmadikra $4$, a negyedikre $3$: $5 \\cdot 5 \\cdot 4 \\cdot 3 = 300$.` },
    ],
    answer: `a) $1080$ db; b) $300$ db.`,
  },
  {
    type: 'example',
    title: 'Legfeljebb háromjegyű számok',
    difficulty: 2,
    basedOn: 'Szorzás vagy összeadás?',
    problem: `Az $1, 2, 3, 4, 5$ számjegyek felhasználásával hány **legfeljebb háromjegyű** pozitív egész szám alkotható, ha:
a) a számjegyek ismétlődhetnek;
b) minden számjegy különböző?`,
    steps: [
      { text: `A „legfeljebb háromjegyű” három **diszjunkt** esetet jelent: egyjegyű **vagy** kétjegyű **vagy** háromjegyű. Az eseteken belül szorzunk, a végén összeadunk.` },
      { text: `**a)** Ismétléssel: egyjegyű $5$, kétjegyű $5^2 = 25$, háromjegyű $5^3 = 125$. Összesen: $5 + 25 + 125 = 155$.` },
      { text: `**b)** Különböző jegyekkel: egyjegyű $5$, kétjegyű $5 \\cdot 4 = 20$, háromjegyű $5 \\cdot 4 \\cdot 3 = 60$. Összesen: $5 + 20 + 60 = 85$.` },
    ],
    answer: `a) $155$ db; b) $85$ db.`,
  },
  {
    type: 'example',
    title: 'Négyjegyű számok ismétlődő számjeggyel',
    difficulty: 2,
    basedOn: 'Komplementer összeszámlálás: összes − rossz',
    problem: `Hány olyan négyjegyű pozitív egész szám van, amelyben szerepel **legalább két egyforma** számjegy?`,
    steps: [
      { text: `Közvetlenül nehéz lenne (két egyforma, két pár, három egyforma, négy egyforma). Használjuk a **komplementer elvet**: az ellentettje az, hogy **minden számjegy különböző**!` },
      { text: `Összes négyjegyű szám: $9 \\cdot 10 \\cdot 10 \\cdot 10 = 9000$.` },
      { text: `Minden számjegye különböző: $9 \\cdot 9 \\cdot 8 \\cdot 7 = 4536$.` },
      {
        text: `A jó esetek száma a különbség: $9000 - 4536 = 4464$.`,
        figure: (
          <ComplementBar
            total={9000}
            bad={4536}
            totalLabel="Összes négyjegyű szám: 9000"
            goodLabel="Van egyforma jegy"
            badLabel="Mind különböző: 9·9·8·7"
          />
        ),
      },
    ],
    answer: `$4464$ ilyen négyjegyű szám van.`,
  },

  // ── Nehezebb feladatok ─────────────────────────────────────
  { type: 'section', title: 'Nehezebb feladatok' },
  {
    type: 'example',
    title: 'Öttel osztható négyjegyű számok különböző jegyekkel',
    difficulty: 3,
    basedOn: 'Esetszétválasztás',
    problem: `Hány olyan 5-tel osztható négyjegyű pozitív egész szám van, amelynek minden számjegye különböző?`,
    steps: [
      { text: `Egy szám akkor osztható 5-tel, ha az utolsó számjegye $0$ vagy $5$. Mivel a $0$ nem állhat elöl, az első jegy lehetőségeinek száma függ attól, hogy a $0$ elment-e a végére – **bontsuk két esetre**!` },
      {
        text: `- **1. eset (0-ra végződik):** utolsó jegy $1$ féle ($0$); első jegy $9$ féle ($1..9$); második $8$, harmadik $7$: $9 \\cdot 8 \\cdot 7 \\cdot 1 = 504$.
- **2. eset (5-re végződik):** utolsó jegy $1$ féle ($5$); első jegy nem lehet $0$ és nem lehet $5$ ($8$ féle); a másodikra visszajön a $0$, de két jegy foglalt ($8$ féle); harmadik $7$ féle: $8 \\cdot 8 \\cdot 7 \\cdot 1 = 448$.`,
        figure: (
          <CaseSplitParity
            case1Title="1. eset: 0-ra végződik"
            case1Slots={['9', '8', '7', '1']}
            case1Notes={['1..9', 'marad 8', 'marad 7', 'csak 0']}
            case1Result="504"
            case2Title="2. eset: 5-re végződik"
            case2Slots={['8', '8', '7', '1']}
            case2Notes={['nem 0,5', 'marad 8', 'marad 7', 'csak 5']}
            case2Result="448"
            totalResult="504 + 448 = 952 db"
          />
        ),
      },
      { text: `A két eset diszjunkt: $504 + 448 = 952$.` },
    ],
    answer: `$952$ ilyen négyjegyű szám van.`,
  },
  {
    type: 'example',
    title: 'Hárommal vagy öttel osztható háromjegyűek',
    difficulty: 3,
    basedOn: 'Az összeadási szabály',
    problem: `Hány olyan háromjegyű pozitív egész szám van, amely osztható **3-mal vagy 5-tel**?`,
    steps: [
      { text: `A 3-mal és az 5-tel osztható számok halmaza **nem diszjunkt**: a közös elemek a 15-tel osztható háromjegyű számok. Ezeket egyszer le kell vonnunk!` },
      {
        text: `A $900$ háromjegyű szám ($100$-tól $999$-ig) között:
- 3-mal osztható: $900 / 3 = 300$ db ($102$-től $999$-ig);
- 5-tel osztható: $900 / 5 = 180$ db ($100$-tól $995$-ig);
- 15-tel osztható: $900 / 15 = 60$ db ($105$-től $990$-ig).`,
        figure: (
          <VennSieveTwo
            labelA="3-mal osztható (300)"
            labelB="5-tel osztható (180)"
            onlyA="240"
            both="60"
            onlyB="120"
            formulaText="|A ∪ B| = 300 + 180 − 60 = 420"
          />
        ),
      },
      { text: `Összesen $300 + 180 - 60 = 420$ ilyen háromjegyű szám van.` },
    ],
    answer: `$420$ háromjegyű szám osztható 3-mal vagy 5-tel.`,
  },

  // ── Emelt szintű feladatok ─────────────────────────────────
  { type: 'section', title: 'Emelt szintű feladatok', levels: EMELT },
  {
    type: 'example',
    title: '3000-nél kisebb négyjegyű páros számok',
    difficulty: 3,
    basedOn: 'Összetett esetszétválasztás',
    levels: EMELT,
    problem: `Hány olyan $3000$-nél kisebb négyjegyű **páros** szám létezik, amelynek minden számjegye különböző?`,
    steps: [
      { text: `A $3000$-nél kisebb négyjegyű számok első jegye csak $1$ vagy $2$ lehet. Mivel a $2$ páros, ütközik az utolsó (páros) jeggyel, ezért az első jegy szerint **két esetre** bontunk.` },
      { text: `**1. eset (1-gyel kezdődik):** első jegy $1$ féle; utolsó jegy bármelyik páros számjegy ($0, 2, 4, 6, 8 \\rightarrow 5$ féle); a két középső helyre a maradék $8$, illetve $7$ jegy kerülhet: $1 \\cdot 8 \\cdot 7 \\cdot 5 = 280$.` },
      { text: `**2. eset (2-vel kezdődik):** első jegy $1$ féle; utolsó jegy a $2$-n kívüli páros jegy ($0, 4, 6, 8 \\rightarrow 4$ féle); a két középső helyre $8 \\cdot 7$: $1 \\cdot 8 \\cdot 7 \\cdot 4 = 224$.` },
      { text: `Összesen $280 + 224 = 504$ ilyen szám van.` },
    ],
    answer: `$504$ db.`,
  },
  {
    type: 'example',
    title: 'Néggyel osztható háromjegyű számok különböző jegyekkel',
    difficulty: 3,
    basedOn: 'Számképzés több megkötéssel',
    levels: EMELT,
    problem: `Hány olyan 4-gyel osztható háromjegyű szám létezik, amelynek minden számjegye különböző?`,
    steps: [
      { text: `Egy szám akkor osztható 4-gyel, ha az **utolsó két számjegyéből** álló szám osztható 4-gyel ($00, 04, 08, \\dots, 96$, összesen $25$ db).` },
      { text: `Mivel minden jegy különböző, kiesik a $00, 44, 88$ ($3$ db), marad **$22$** különböző jegyű végződés. Bontsuk ezeket aszerint, hogy szerepel-e bennük a **$0$**:` },
      {
        text: `- **0-t tartalmazó végződések:** $04, 08, 20, 40, 60, 80$ (**6 db**). Mindegyikhez a százasok helyére a maradék $8$ jegy bármelyike írható (a $0$ már foglalt): $6 \\cdot 8 = 48$.
- **0-t nem tartalmazó végződések:** $22 - 6 = 16$ db ($12, 16, 24, \\dots, 96$). Mindegyikhez a százasok helyére sem a $0$, sem a két végződésjegy nem kerülhet ($7$ féle): $16 \\cdot 7 = 112$.`,
      },
      { text: `Összesen $48 + 112 = 160$ ilyen szám van.` },
    ],
    answer: `$160$ db.`,
  },
  {
    type: 'example',
    title: 'Nyelvtanulás: három feltétel szitája',
    difficulty: 3,
    basedOn: 'A logikai szita elve',
    levels: EMELT,
    problem: `Egy $100$ fős évfolyamon $52$-en tanulnak angolt, $40$-en németet, $28$-an franciát. Angolt és németet $18$-an, angolt és franciát $12$-en, németet és franciát $9$-en, mindhárom nyelvet $5$-en tanulnak. Hányan nem tanulnak egyiket sem a három nyelv közül?`,
    steps: [
      { text: `Jelölje $A$, $N$, $F$ az angolul, németül, illetve franciául tanulók halmazát. A logikai szita elvével a legalább egy nyelvet tanulók száma:` },
      {
        text: `$$
|A \\cup N \\cup F| = (52 + 40 + 28) - (18 + 12 + 9) + 5 = 120 - 39 + 5 = 86.
$$`,
      },
      { text: `Komplementer elvvel azok száma, akik egyiket sem tanulják: $100 - 86 = 14$.` },
    ],
    answer: `$14$ diák nem tanul egyiket sem a három nyelv közül.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'Összeadás szorzás helyett („ÉS” esetén)',
    wrong: `„Van 5 ingem és 4 nadrágom, tehát $5 + 4 = 9$-féleképpen tudok felöltözni.”`,
    why: `Egy öltözékhez ingre **ÉS** nadrágra is szükség van. Az összeadás csak akkor jó, ha a kettő közül csak az egyiket választjuk (kizáró VAGY).`,
    right: `Minden inghez mind a 4 nadrág párosítható: $5 \\cdot 4 = 20$-féle öltözék.`,
  },
  {
    type: 'mistake',
    title: 'A 0-val kezdődő számok beleszámolása',
    wrong: `„A $0, 1, 2, 3, 4$ jegyekből $5 \\cdot 4 \\cdot 3 = 60$ háromjegyű szám alkotható ismétlés nélkül.”`,
    why: `Ebben benne vannak a $0$-val kezdődő sorozatok is (pl. $024$), amelyek valójában **kétjegyű** számok!`,
    right: `Az első helyre a $0$ nem kerülhet ($4$ féle), a másodikra a maradék $4$ (már a $0$ is!), a harmadikra $3$: $4 \\cdot 4 \\cdot 3 = 48$ db.`,
  },
  {
    type: 'mistake',
    title: 'A 0 kihagyása a második helyről',
    wrong: `„Háromjegyű számok különböző számjegyekkel: $9 \\cdot 8 \\cdot 7 = 504$.”`,
    why: `Az első helyre azért csak $9$ jegy mehet, mert a $0$ tiltott – de a második helyre a $0$ **visszakerül**, így ott is $9$ lehetőség van, nem $8$!`,
    right: `Százasok: $9$ ($1..9$), tízesek: $9$ (a $0$ visszajön, 1 jegy foglalt), egyesek: $8 \\Rightarrow 9 \\cdot 9 \\cdot 8 = 648$ db.`,
  },
  {
    type: 'mistake',
    title: 'Az átfedés levonásának elmaradása',
    wrong: `„1-től 60-ig a 2-vel vagy 3-mal osztható számok száma $30 + 20 = 50$.”`,
    why: `A két halmaz **nem diszjunkt**: a 6-tal osztható számokat ($6, 12, \\dots, 60$, összesen $10$ db) mindkét csoportban beleszámoltuk.`,
    right: `Le kell vonni az átfedést: $30 + 20 - 10 = 40$ db.`,
  },
  {
    type: 'mistake',
    title: 'Többszörös számolás a „legalább egy” eseteknél',
    wrong: `„Három kockával dobva legalább egy 6-os: az egyik kocka 6-os ($3$ hely), a másik kettő bármi ($6 \\cdot 6$), tehát $3 \\cdot 36 = 108$.”`,
    why: `A $(6;6;2)$ eredményt kétszer, a $(6;6;6)$-ot háromszor számolta bele a képlet.`,
    right: `Komplementer elvvel: összes eset ($6^3 = 216$) mínusz a „nincs 6-os” ($5^3 = 125$) $= 91$ db.`,
  },

  // ── Így jöhet az érettségin ────────────────────────────────
  { type: 'section', title: 'Így jöhet az érettségin' },
  {
    type: 'exam-task',
    title: 'Kódok és kétjegyű számok (I. rész)',
    points: 4,
    levels: KOZEP,
    problem: `a) Egy belépőkód 2 betűből (az angol ábécé 26 betűjéből, a betűk ismétlődhetnek), majd 3 számjegyből ($0$–$9$, ismétlődhetnek) áll, és az első számjegy nem lehet $0$. Hány különböző belépőkód létezik? (2 pont)
b) Hány olyan kétjegyű pozitív egész szám van, amelynek legalább az egyik számjegye $9$-es? (2 pont)`,
    steps: [
      { text: `**a)** A 2 betű $26 \\cdot 26 = 676$-féleképpen, a 3 számjegy $9 \\cdot 10 \\cdot 10 = 900$-féleképpen választható. Összesen $676 \\cdot 900 = 608\\,400$.` },
      { text: `**b)** Összes kétjegyű szám: $90$ db. Amelyikben nincs $9$-es: első jegy $8$ féle ($1..8$), második $9$ féle ($0..8$), azaz $8 \\cdot 9 = 72$ db. A jó számok száma $90 - 72 = 18$.` },
    ],
    answer: `a) $608\\,400$ kód; b) $18$ kétjegyű szám.`,
    scoring: [
      `a) 2 pont: 1 pont a helyes szorzat felírásáért ($26 \\cdot 26 \\cdot 9 \\cdot 10 \\cdot 10$); 1 pont a $608\\,400$ végeredményért. *Ha a vizsgázó az első számjegyet 10-nek veszi ($676\\,000$), 1 pont adható.*`,
      `b) 2 pont: 1 pont a helyes módszerért (komplementer $90 - 72$, vagy diszjunkt felsorolás: $90..99$ az $10$ db, plusz $19, 29, \\dots, 89$ az $8$ db); 1 pont a $18$ válaszért. *Ha a 99-et duplán számolja (19), legfeljebb 1 pont jár.*`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Számkártyák megkötésekkel (II. rész)',
    points: 12,
    levels: KOZEP,
    problem: `Hat számkártyánk van, rajtuk a $0, 1, 2, 3, 5, 6$ számjegyekkel. Minden kártyát egy számban legfeljebb egyszer használhatunk fel.
a) Hány különböző háromjegyű szám rakható ki? (3 pont)
b) Hány különböző háromjegyű **páros** szám rakható ki? (4 pont)
c) Hány különböző négyjegyű, **5-tel osztható** szám rakható ki? (5 pont)`,
    steps: [
      { text: `**a)** Az első helyre $5$ kártya kerülhet (a $0$ nem), a másodikra $5$ (a $0$ visszakerül), a harmadikra $4$: $5 \\cdot 5 \\cdot 4 = 100$.` },
      {
        text: `**b)** Páros végződések a készletből: $0, 2, 6$.
- **0-ra végződik:** $5 \\cdot 4 \\cdot 1 = 20$.
- **2-re vagy 6-ra végződik (2 féle):** az első helyre a $0$ és az utolsó jegy sem kerülhet ($4$ féle), a középsőre a maradék $4$: $4 \\cdot 4 \\cdot 2 = 32$.
Összesen $20 + 32 = 52$.`,
      },
      {
        text: `**c)** 5-tel osztható végződések: $0$ vagy $5$.
- **0-ra végződik:** $5 \\cdot 4 \\cdot 3 \\cdot 1 = 60$.
- **5-re végződik:** az első helyre nem kerülhet $0$ és $5$ ($4$ féle), a másodikra $4$, a harmadikra $3$: $4 \\cdot 4 \\cdot 3 \\cdot 1 = 48$.
Összesen $60 + 48 = 108$.`,
      },
    ],
    answer: `a) $100$ db; b) $52$ db; c) $108$ db.`,
    scoring: [
      `a) 3 pont: 1 pont annak figyelembevételéért, hogy $0$ nem állhat elöl; 1 pont a $5 \\cdot 5 \\cdot 4$ szorzatért; 1 pont a $100$-ért.`,
      `b) 4 pont: 1 pont az esetszétválasztásért ($0$-ra vs. $2, 6$-ra végződő); 1 pont a $20$-ért; 1 pont a $32$-ért; 1 pont az összegért ($52$). *Komplementer út (összes − páratlan $= 100 - 4 \\cdot 4 \\cdot 3 = 100 - 48 = 52$) is teljes pontot ér!*`,
      `c) 5 pont: 1 pont a $0$-ra és $5$-re végződő esetek szétválasztásáért; 1–1 pont a két szorzatért ($5 \\cdot 4 \\cdot 3 = 60$ és $4 \\cdot 4 \\cdot 3 = 48$); 1 pont az összeadásért; 1 pont a $108$ végeredményért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Oszthatósági szita és legalább két négyes',
    points: 14,
    levels: EMELT,
    problem: `a) Az $1$-től $300$-ig terjedő pozitív egész számok közül hány **nem** osztható sem $2$-vel, sem $3$-mal, sem $5$-tel? (6 pont)
b) Hány olyan négyjegyű pozitív egész szám van, amelyben **legalább kétszer** szerepel a $4$-es számjegy? (8 pont)`,
    steps: [
      {
        text: `**a)** Jelölje $A, B, C$ a $2$-vel, $3$-mal, illetve $5$-tel osztható számokat $1$-től $300$-ig:
$|A| = 150$, $|B| = 100$, $|C| = 60$;
$|A \\cap B| = 50$ (6-tal), $|A \\cap C| = 30$ (10-zel), $|B \\cap C| = 20$ (15-tel);
$|A \\cap B \\cap C| = 10$ (30-cal).`,
      },
      { text: `A logikai szita szerint $|A \\cup B \\cup C| = 150 + 100 + 60 - 50 - 30 - 20 + 10 = 220$. Amelyik egyikkel sem osztható: $300 - 220 = 80$.` },
      { text: `**b)** Használjuk a komplementer elvet: **összes − (nincs 4-es) − (pontosan egy 4-es)**.` },
      {
        text: `- **Összes négyjegyű:** $9 \\cdot 10^3 = 9000$.
- **Egyetlen 4-es sincs:** elöl $8$ féle (nem $0$, nem $4$), a másik három helyen $9$-féle $\\Rightarrow 8 \\cdot 9^3 = 8 \\cdot 729 = 5832$.
- **Pontosan egy 4-es van:**
  - a 4-es az 1. helyen: $1 \\cdot 9^3 = 729$;
  - a 4-es a 2., 3. vagy 4. helyen ($3$ féle hely): elöl $8$ féle, a maradék két helyen $9 \\cdot 9 = 81 \\Rightarrow 3 \\cdot 8 \\cdot 81 = 1944$.
  Összesen pontosan egy 4-es: $729 + 1944 = 2673$.`,
      },
      { text: `Legalább két 4-es: $9000 - 5832 - 2673 = 495$.` },
    ],
    answer: `a) $80$ szám; b) $495$ négyjegyű szám.`,
    scoring: [
      `a) 6 pont: 1 pont $|A|, |B|, |C|$ megadásáért; 2 pont a páros és hármas metszetekért ($50, 30, 20, 10$); 2 pont a logikai szita helyes alkalmazásáért ($220$); 1 pont a kivonásért ($300 - 220 = 80$).`,
      `b) 8 pont: 1 pont a komplementer stratégia felírásáért; 1 pont az összes négyjegyűért ($9000$); 2 pont a „nincs 4-es” esetért ($5832$); 1 pont a „4 elöl” esetért ($729$); 2 pont a „4 nem elöl” esetért ($1944$); 1 pont a végeredményért ($495$). *Közvetlen számolás (2 db: $459$, 3 db: $35$, 4 db: $1 \\Rightarrow 495$) ugyanúgy 8 pontot ér.*`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Feltételes számképzés és tiltott pozíciók',
    points: 16,
    levels: EMELT,
    problem: `a) Hány olyan $4000$-nél nagyobb négyjegyű **páratlan** szám létezik, amelynek minden számjegye különböző? (7 pont)
b) Öt különböző ajándékot ($1, 2, 3, 4, 5$) kiosztunk $5$ gyereknek ($1, 2, 3, 4, 5$), mindenkinek pontosan egyet. Hányféleképpen tehetjük meg, ha az $1.$, $2.$ és $3.$ gyerek közül **egyik sem** kaphatja a saját sorszámú ajándékát? (9 pont)`,
    steps: [
      { text: `**a)** A $4000$ páros (és ismétlődő nullákat tartalmaz), így a „$> 4000$” pontosan azt jelenti, hogy az első jegy $\\in \\{4, 5, 6, 7, 8, 9\\}$. Bontsuk az első jegy **paritása** szerint:` },
      {
        text: `- **Páros első jegy ($4, 6, 8 \\rightarrow 3$ féle):** az utolsó jegy bármelyik páratlan jegy lehet ($1, 3, 5, 7, 9 \\rightarrow 5$ féle), a középső két helyre $8 \\cdot 7 = 56$ féle $\\Rightarrow 3 \\cdot 8 \\cdot 7 \\cdot 5 = 840$.
- **Páratlan első jegy ($5, 7, 9 \\rightarrow 3$ féle):** az utolsó jegy a maradék $4$ páratlan jegyből kerül ki, középre $8 \\cdot 7 = 56 \\Rightarrow 3 \\cdot 8 \\cdot 7 \\cdot 4 = 672$.
Összesen $840 + 672 = 1512$.`,
      },
      { text: `**b)** Összes kiosztás: $5! = 120$. Legyen $A_i$ ($i = 1, 2, 3$) azoknak a kiosztásoknak a halmaza, ahol az $i$-edik gyerek a saját sorszámú ajándékát kapja.` },
      {
        text: `- Egy gyerek fixen a sajátját kapja: $|A_1| = |A_2| = |A_3| = 4! = 24$.
- Két adott gyerek a sajátját kapja: $|A_1 \\cap A_2| = |A_1 \\cap A_3| = |A_2 \\cap A_3| = 3! = 6$.
- Mindhárom a sajátját kapja: $|A_1 \\cap A_2 \\cap A_3| = 2! = 2$.`,
      },
      { text: `Logikai szitával a tiltott kiosztások száma: $|A_1 \\cup A_2 \\cup A_3| = 3 \\cdot 24 - 3 \\cdot 6 + 2 = 72 - 18 + 2 = 56$. A jó kiosztások száma: $120 - 56 = 64$.` },
    ],
    answer: `a) $1512$ db; b) $64$-féleképpen.`,
    scoring: [
      `a) 7 pont: 1 pont az első jegy halmazának megállapításáért ($4..9$); 1 pont a paritás szerinti esetszétválasztásért; 2 pont a páros első jegyű esetért ($840$); 2 pont a páratlan első jegyű esetért ($672$); 1 pont az összegért ($1512$).`,
      `b) 9 pont: 1 pont az összes kiosztásért ($5! = 120$); 2 pont az egyes halmazokért ($4! = 24$); 2 pont a páros metszetekért ($3! = 6$); 1 pont a hármas metszetért ($2! = 2$); 2 pont a logikai szita helyes alkalmazásáért ($56$); 1 pont a végeredményért ($120 - 56 = 64$).`,
    ],
  },
];
