import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  AdditionSplit,
  CaseSplitParity,
  ComplementBar,
  DiceGrid,
  SlotDiagram,
  TreeDiagram,
  VennSieveThree,
  VennSieveTwo,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 2.1 Összeszámlálás, szorzási szabály – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const osszeszamlalasTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `Az összeszámlálási feladatok szinte minden középszintű érettségin megjelennek – sokszor még a valószínűségszámítás alapkérdéseiben is, hiszen a klasszikus valószínűséghez a **kedvező** és az **összes** esetet kell megszámolni. Az I. részben 2–3 pontos rövid kérdésként jön a **szorzási szabály** (PIN-kód, rendszám, számképzés, öltözködés) vagy a **rendszerezett felsorolás**. A II. részben gyakori a **számképzés megkötéssel** (pl. páros, 5-tel osztható, különböző számjegyek) és a **komplementer elv** („legalább egy” típusú kérdések).`,
    typicalTasks: [
      'Hány különböző háromjegyű szám képezhető a 0, 1, 2, 3, 4 számjegyekből, ha egy számjegy többször is szerepelhet, illetve ha mind különböző?',
      'Egy étteremben 3 leves, 5 főétel és 4 desszert közül lehet választani. Hányféle menü állítható össze?',
      'Három dobókockával dobunk. Hányféle eredményben szerepel legalább egy hatos?',
      'Hány olyan háromjegyű páros szám van, amelynek minden számjegye különböző?',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten az összeszámlálás gyakran **több, egymást befolyásoló feltételt** tartalmaz (pl. adott számnál nagyobb, páros, és különböző számjegyekből áll), ahol a helyes **esetszétválasztás** kulcsfontosságú. Kiemelt téma a **logikai szita elve** (2 és 3 feltétel átfedése: oszthatósági feladatok, tiltott pozíciók, több feltétel együttes megsértése), valamint az összeszámlálás összekapcsolása kombinatorikai képletekkel és valószínűségszámítással.`,
    typicalTasks: [
      'Hány 500-nál nagyobb háromjegyű páros szám létezik, amelynek minden számjegye különböző?',
      'Az 1-től 120-ig terjedő egész számok közül hány osztható 2-vel, 3-mal vagy 5-tel?',
      'Hány négyjegyű számban szerepel pontosan egyszer a 7-es számjegy?',
      'Hányféleképpen állítható sorba 5 különböző könyv úgy, hogy a matek ne legyen az 1., a fizika pedig ne legyen a 2. helyen?',
    ],
  },
  {
    type: 'text',
    body: `A kombinatorika alapkérdése egyszerűen hangzik: **hányféleképpen** történhet valami? Amíg csak néhány eset van, elég őket okosan felsorolni. Amikor már százak vagy milliók jönnek ki, két alapszabályra – a **szorzási** és az **összeadási szabályra** – és két okos trükkre – a **komplementer elvre** és az **esetszétválasztásra** – támaszkodunk. Ezek minden további kombinatorikai képlet (permutáció, variáció, kombináció) alapjai.`,
  },

  // ── 1. Rendszerezett felsorolás ────────────────────────────
  { type: 'section', title: 'Rendszerezett felsorolás' },
  {
    type: 'text',
    body: `Ha kevés a lehetőség (általában legfeljebb 15–20), a **felsorolás** a legbiztosabb módszer – de csak akkor, ha **rendszerben** írod fel az eseteket. Ha összevissza gyűjtögeted őket, szinte biztosan kihagysz egyet vagy kétszer írsz fel valamit.`,
  },
  {
    type: 'rule',
    title: 'A rendszerezett felsorolás két alapszabálya',
    body: `- **Minden eset pontosan egyszer** szerepeljen: se kihagyás, se dupla számolás!
- **Rögzíts egy sorrendet** (növekvő számsorrend, ábécérend, vagy az első elem szerinti csoportosítás), és azon belül haladj végig minden al-eseten.`,
  },
  {
    type: 'text',
    body: `**Példa.** Hányféleképpen bontható fel a $6$ pozitív egész számok összegére, ha a tagok sorrendje nem számít? Haladjunk a **legnagyobb tag** csökkenő sorrendjében:
- legnagyobb tag $6$: $6$ (1 eset)
- legnagyobb tag $5$: $5+1$ (1 eset)
- legnagyobb tag $4$: $4+2$, $4+1+1$ (2 eset)
- legnagyobb tag $3$: $3+3$, $3+2+1$, $3+1+1+1$ (3 eset)
- legnagyobb tag $2$: $2+2+2$, $2+2+1+1$, $2+1+1+1+1$ (3 eset)
- legnagyobb tag $1$: $1+1+1+1+1+1$ (1 eset)

Összesen $1 + 1 + 2 + 3 + 3 + 1 = 11$ felbontás. A csökkenő sorrend garantálja, hogy például a $4+2$-t és a $2+4$-et nem számoljuk külön, és semmi sem marad ki.`,
  },
  {
    type: 'tip',
    title: 'Kicsi feladatnál ellenőrizd felsorolással!',
    body: `Ha képlettel vagy szorzási szabállyal számoltál, egy kisebb számokkal felírt próbapéldán (pl. 2–3 elemre) gyorsan ellenőrizheted, hogy a gondolatmeneted valóban pontos-e.`,
  },

  // ── 2. Fadiagram és táblázat ───────────────────────────────
  { type: 'section', title: 'Fadiagram és táblázat' },
  {
    type: 'text',
    body: `A rendszerezett felsorolás két legpraktikusabb vizuális eszköze a **fadiagram** és a **táblázat**. Mindkettő láthatóvá teszi az összes kimenetelt, így könnyen leolvasható a darabszám és kiszűrhetők a tiltott esetek.`,
  },
  {
    type: 'figure',
    figure: <TreeDiagram />,
    caption: 'Fadiagram: 2 leves és 3 főétel esetén minden első ágból 3 második ág indul, összesen 2 · 3 = 6 menü.',
  },
  {
    type: 'rule',
    title: 'Mikor használj fadiagramot, és mikor táblázatot?',
    body: `- **Fadiagram:** ha több egymást követő döntést kell hozni (akár 3–4 lépésben is), különösen akkor, ha a későbbi lehetőségek **függenek** a korábbi választástól (aszimmetrikus elágazás).
- **Táblázat:** ha pontosan **két** választás (vagy két dobás, két esemény) van. A sorok az első, az oszlopok a második választást mutatják, minden cella egy-egy pár.`,
  },
  {
    type: 'figure',
    figure: <DiceGrid />,
    caption: 'Két dobókocka 6 × 6-os táblázata: 36 egyenlő esélyű pár, ebből 6 esetben legalább 10 a dobások összege.',
  },
  {
    type: 'tip',
    title: 'Két kocka = 36 eset, nem 21!',
    body: `A táblázat azonnal megmutatja, hogy a $(4;6)$ és a $(6;4)$ **két különböző** kimenetel (az egyiknél az első kocka 4-es, a másiknál 6-os). Valószínűségszámításnál mindig a 36 rendezett párral számolj!`,
  },

  // ── 3. A szorzási szabály ──────────────────────────────────
  { type: 'section', title: 'A szorzási szabály' },
  {
    type: 'text',
    body: `A fadiagramon láttuk: ha az első lépésben $2$, a másodikban minden ágon $3$ lehetőség van, a levelek száma $2 \\cdot 3 = 6$. Nem kell megrajzolni a fát akkor sem, ha 1000 ág lenne – elég összeszorozni a lépések lehetőségeinek számát.`,
  },
  {
    type: 'definition',
    term: 'Szorzási szabály (kombinatorikai alapelv)',
    body: `Ha egy választási folyamat $k$ egymást követő lépésből áll, és:
- az 1. lépés $n_1$-féleképpen,
- utána a 2. lépés (az 1. választástól függetlenül) $n_2$-féleképpen,
- ...
- végül a $k$-adik lépés $n_k$-féleképpen tehető meg,

akkor a teljes folyamat összesen

$$
n_1 \\cdot n_2 \\cdot \\ldots \\cdot n_k
$$

féleképpen végezhető el.`,
  },
  {
    type: 'rule',
    title: 'A függetlenség a darabszámra vonatkozik!',
    body: `A szorzási szabályhoz **nem** kell, hogy a későbbi lépésben ugyanazok az elemek legyenek választhatók – elég, ha a választható elemek **darabszáma** mindig ugyanannyi. Például ha 10 számjegyből húzunk egymás után visszatevés nélkül: a második lépésben más-más 9 jegy marad attól függően, mit húztunk először, de **mindig 9** jegy marad, ezért a szorzat $10 \\cdot 9 = 90$.`,
  },
  {
    type: 'text',
    body: `**Rekesz-módszer.** Rajzolj annyi üres dobozt (rekeszt), ahány döntési lépés van, és írd mindegyikbe, hányféleképpen tölthető ki. Ha van megkötés, **mindig a leginkább megkötött rekesszel kezdd** a kitöltést!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Bencének 4 pólója, 3 nadrágja és 2 pár cipője van. Hányféle öltözéket tud összeállítani?`,
        options: ['$9$', '$24$', '$14$'],
        correct: 1,
        feedback: `Minden darabból választ egyet (ÉS kapcsolat): $4 \\cdot 3 \\cdot 2 = 24$. A $9 = 4 + 3 + 2$ tévesen összeadta a darabszámokat.`,
      },
      {
        question: `Hány háromjegyű szám képezhető a $0, 1, 2, 3, 4$ számjegyekből, ha **minden számjegy különböző**?`,
        options: ['$48$', '$60$', '$100$'],
        correct: 0,
        feedback: `Az első helyre a $0$ nem kerülhet (4 féle), a másodikra a maradék 4 jegy bármelyike (már a $0$ is!), a harmadikra 3 jegy: $4 \\cdot 4 \\cdot 3 = 48$. A $60 = 5 \\cdot 4 \\cdot 3$ elfelejtette, hogy a $0$ nem állhat elöl; a $100 = 4 \\cdot 5 \\cdot 5$ ismétléssel számolt.`,
      },
      {
        question: `Két város között 4 buszjárat és 3 vonatjárat közlekedik. Hányféleképpen utazhatunk el egyikből a másikba egyetlen járattal?`,
        options: ['$12$', '$7$', '$1$'],
        correct: 1,
        feedback: `Vagy busszal, VAGY vonattal megyünk (egyszerre csak egyet választunk): $4 + 3 = 7$. A $12 = 4 \\cdot 3$ akkor lenne jó, ha az egyikkel odamennénk ÉS a másikkal vissza.`,
      },
    ],
  },

  // ── 4. Számképzés: ismétléssel és anélkül ──────────────────
  { type: 'section', title: 'Számképzés: ismétléssel és anélkül' },
  {
    type: 'text',
    body: `Az érettségi kedvenc terepe a számképzés: adott számjegyekből hány $k$-jegyű szám alkotható? Két apróságra kell **mindig** rákérdezni magadban:
1. **Állhat-e $0$ az első helyen?** Valódi $k$-jegyű számnál **soha**! (PIN-kódnál, rendszámnál viszont igen – olvasd el pontosan a szöveget!)
2. **Szerepelhet-e egy számjegy többször?** Ha „ismétlődhet” (vagy nincs tiltva), a lehetőségek száma nem csökken; ha „különböző számjegyekből áll”, minden felhasznált jegy eggyel csökkenti a maradékot.`,
  },
  {
    type: 'figure',
    figure: <SlotDiagram />,
    caption: 'Háromjegyű számok különböző számjegyekkel: az első rekeszben a 0 tiltott (9), a másodikban a 0 már megengedett, de az első jegy foglalt (9), a harmadikban 8 marad.',
  },
  {
    type: 'rule',
    title: 'Háromjegyű számok: a két alapeset',
    body: `A $0, 1, \\dots, 9$ számjegyekből (10 jegy):
- **Ismétléssel** (minden háromjegyű szám): $9 \\cdot 10 \\cdot 10 = 900$ db (100-tól 999-ig).
- **Különböző számjegyekkel**: $9 \\cdot 9 \\cdot 8 = 648$ db. Figyeld a második helyet: ott **9** áll, nem 8, mert a $0$ visszakerült a választható jegyek közé!`,
  },
  {
    type: 'tip',
    title: 'Oszthatósági feltételnél hátulról indulj!',
    body: `Ha a szám **páros** (utolsó jegy $0, 2, 4, 6, 8$), **páratlan** ($1, 3, 5, 7, 9$) vagy **5-tel osztható** ($0, 5$), először az **utolsó** rekeszt töltsd ki, utána az **elsőt** (a $0$ miatt), és csak legvégül a középsőket! Ha a $0$ is szerepelhet a végén ÉS különböző számjegyek kellenek, bontsd szét két esetre (lásd az Esetszétválasztás szakaszt).`,
  },

  // ── 5. Az összeadási szabály ───────────────────────────────
  { type: 'section', title: 'Az összeadási szabály' },
  {
    type: 'text',
    body: `Sokszor egy választás több **egymást kizáró** (diszjunkt) útra bomlik: vagy az $A$ eset teljesül, vagy a $B$ eset, de egyszerre a kettő nem lehetséges.`,
  },
  {
    type: 'definition',
    term: 'Összeadási szabály',
    body: `Ha az $A$ és $B$ halmazok **diszjunktak** (nincs közös elemük, $A \\cap B = \\emptyset$), akkor az uniójuk elemszáma a két elemszám összege:

$$
|A \\cup B| = |A| + |B|.
$$

Több, páronként diszjunkt esetre ugyanez igaz: $|A_1 \\cup A_2 \\cup \\dots \\cup A_m| = |A_1| + |A_2| + \\dots + |A_m|$.`,
  },
  {
    type: 'figure',
    figure: <AdditionSplit />,
    caption: 'Összeadási szabály: a busz- és vonatjáratok halmaza diszjunkt, egyetlen utazáshoz a lehetőségek összeadódnak.',
  },
  {
    type: 'rule',
    title: 'Mikor tilos egyszerűen összeadni?',
    body: `Ha a két eset **átfed** (van közös elemük), az egyszerű összeadás a közös elemeket **kétszer** számolja! Például a 2-vel osztható és a 3-mal osztható számok halmazának közös része a 6-tal osztható számok halmaza – itt nem elég összeadni, ki kell vonni az átfedést (vagy diszjunkt részekre kell bontani).`,
  },

  // ── 6. Szorzás vagy összeadás? ─────────────────────────────
  { type: 'section', title: 'Szorzás vagy összeadás?' },
  {
    type: 'text',
    body: `Az érettségin a leggyakoribb kezdő hiba, hogy a tanuló összead ott, ahol szorozni kellene, vagy fordítva. A döntéshez egyetlen kérdés segít: **egy teljes megoldáshoz mindkét választást meg kell-e tenni, vagy csak az egyiket?**`,
  },
  {
    type: 'rule',
    title: 'ÉS → szorzás, VAGY (kizáró) → összeadás',
    body: `- **Szorzás (ÉS):** egy megoldás több részből áll össze (1. lépés **és** 2. lépés **és** 3. lépés). Példa: választok egy levest **és** egy főételt → $2 \\cdot 3 = 6$.
- **Összeadás (VAGY):** egy megoldás többféle, egymást kizáró típusú lehet (1. típus **vagy** 2. típus). Példa: választok egy levest **vagy** egy desszertet (csak egy fogást kérek) → $2 + 4 = 6$.
- **Kombinálva:** ha több eset van, az egyes eseteken **belül szorzunk**, az esetek eredményeit a végén **összeadjuk**.`,
  },
  {
    type: 'tip',
    title: 'A „legfeljebb háromjegyű” csapda',
    body: `Ha a feladat „**legfeljebb háromjegyű** pozitív egészeket” kér, az három diszjunkt eset: egyjegyű **vagy** kétjegyű **vagy** háromjegyű. Külön kiszámolod mindhármat (szorzási szabállyal), majd **összeadod** őket!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Hány olyan négyjegyű szám van, amelynek minden számjegye **páratlan** (a számjegyek ismétlődhetnek)?`,
        options: ['$20$', '$120$', '$625$'],
        correct: 2,
        feedback: `Öt páratlan számjegy van ($1, 3, 5, 7, 9$), egyik sem $0$. Mind a négy helyre 5-féleképpen választhatunk: $5 \\cdot 5 \\cdot 5 \\cdot 5 = 5^4 = 625$. A $120 = 5 \\cdot 4 \\cdot 3 \\cdot 2$ ismétlés nélküli lenne; a $20 = 5 + 5 + 5 + 5$ hibás összeadás.`,
      },
      {
        question: `Hány 5-tel osztható **kétjegyű** szám van, amelynek a számjegyei **különbözők**?`,
        options: ['$17$', '$18$', '$16$'],
        correct: 0,
        feedback: `Bontsuk ketté az utolsó jegy szerint: $0$-ra végződik $9 \\cdot 1 = 9$ db ($10, 20, \\dots, 90$); $5$-re végződik $8 \\cdot 1 = 8$ db (az $55$ kiesik, a $05$ nem kétjegyű). Összesen $9 + 8 = 17$. A $18$ benne hagyta az $55$-öt.`,
      },
      {
        question: `Az $A, B, C, D$ betűkből hárombetűs kódokat készítünk (ismétlés megengedett). Hány kódban **nem** egyforma mindhárom betű?`,
        options: ['$60$', '$24$', '$63$'],
        correct: 0,
        feedback: `Összes kód: $4^3 = 64$. Mindhárom azonos: $4$ db ($AAA, BBB, CCC, DDD$). A jó kódok száma $64 - 4 = 60$. A $24 = 4 \\cdot 3 \\cdot 2$ a mind különböző betűs kódok száma (szigorúbb feltétel!).`,
      },
    ],
  },

  // ── 7. Komplementer összeszámlálás: összes − rossz ─────────
  { type: 'section', title: 'Komplementer összeszámlálás: összes − rossz' },
  {
    type: 'text',
    body: `Vannak kérdések, amelyeket közvetlenül nagyon fárasztó (vagy hibaveszélyes) megszámolni, az **ellentettjüket** viszont egyetlen szorzással megkapjuk. A klasszikus jelzőszó: **„legalább egy”**.`,
  },
  {
    type: 'rule',
    title: 'Komplementer (ellentett) elv',
    body: `Ha az összes eset halmaza $U$, és a jó esetek halmaza $A$, akkor a rossz (nem jó) esetek halmaza $\\overline{A} = U \\setminus A$, és

$$
|A| = |U| - |\\overline{A}| \\quad (\\text{jó} = \\text{összes} - \\text{rossz}).
$$

Tipikus fordítások:
- „**legalább egy** hatos” $\\longleftrightarrow$ ellentettje: **egyik sem** hatos;
- „**van két egyforma** számjegy” $\\longleftrightarrow$ ellentettje: **minden** számjegy különböző;
- „**nem minden** lány” $\\longleftrightarrow$ ellentettje: **mindenki** lány.`,
  },
  {
    type: 'figure',
    figure: <ComplementBar />,
    caption: 'Három dobókockával dobva 6³ = 216 összes esetből 5³ = 125 esetben nincs egyetlen 6-os sem, így 216 − 125 = 91 esetben van legalább egy 6-os.',
  },
  {
    type: 'tip',
    title: 'Miért hibás a „legalább egy” közvetlen szorzása?',
    body: `Sokan így próbálják a „három kockán legalább egy 6-os” feladatot: „egyik kocka 6-os (3 féle hely), a másik kettő bármi ($6 \\cdot 6$) $\\Rightarrow 3 \\cdot 36 = 108$.” Ez **rossz**, mert a $(6;6;2)$ esetet kétszer, a $(6;6;6)$-ot háromszor számolta! A komplementer módszer ($216 - 125 = 91$) ezt teljesen kizárja.`,
  },

  // ── 8. Esetszétválasztás ───────────────────────────────────
  { type: 'section', title: 'Esetszétválasztás' },
  {
    type: 'text',
    body: `Akkor van szükség **esetszétválasztásra**, amikor a későbbi lépés lehetőségeinek **száma** attól függ, mit választottunk korábban. A legtipikusabb érettségi példa: **páros** (vagy 5-tel osztható) számok **különböző számjegyekkel**.`,
  },
  {
    type: 'text',
    body: `Nézzük meg, miért akad el az egyetlen szorzat, ha háromjegyű páros számokat keresünk különböző számjegyekkel!
- Az utolsó jegy $5$-féle lehet ($0, 2, 4, 6, 8$).
- Ezután az **első** jegyet szeretnénk megválasztani. Hány féle lehet?
  - Ha az utolsó jegy **$0$** volt, akkor az első helyre $1, 2, \\dots, 9$ bármelyike jöhet (**9** féle).
  - Ha az utolsó jegy **$2, 4, 6$ vagy $8$** volt, akkor az első helyre sem a $0$, sem az utolsó jegy nem kerülhet (**8** féle).

Mivel a két helyzetben **más** a lehetőségek száma, nem írhatunk egyetlen szorzatot – **ketté kell bontani** a feladatot!`,
  },
  {
    type: 'figure',
    figure: <CaseSplitParity />,
    caption: 'Háromjegyű páros számok különböző számjegyekkel: a 0-ra végződő és a nem 0-ra végződő eset diszjunkt, az eredményeket összeadjuk.',
  },
  {
    type: 'rule',
    title: 'A helyes esetszétválasztás két feltétele',
    body: `1. Az esetek legyenek **páronként diszjunktak** (egy jó objektum se essen két esetbe egyszerre).
2. Az esetek együtt **fedjék le az összes** jó lehetőséget (ne maradjon ki semmi).

Ha mindkettő teljesül, az egyes esetek darabszámát összeadhatjuk.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Hány olyan háromjegyű szám van, amelyben szerepel **legalább egy $0$** számjegy?`,
        options: ['$171$', '$180$', '$243$'],
        correct: 0,
        feedback: `Komplementer elv: összes háromjegyű szám $900$; amelyekben **nincs** $0$: $9 \\cdot 9 \\cdot 9 = 729$. Így $900 - 729 = 171$. A $180 = 9 \\cdot 10 + 9 \\cdot 10$ duplán számolta a két nullára végződőeket ($100, 200, \\dots, 900$).`,
      },
      {
        question: `Hány kétjegyű szám osztható **2-vel vagy 5-tel**?`,
        options: ['$63$', '$54$', '$45$'],
        correct: 1,
        feedback: `A 90 kétjegyű számból 2-vel osztható $45$, 5-tel osztható $18$, mindkettővel (10-zel) osztható $9$. Így $45 + 18 - 9 = 54$. A $63 = 45 + 18$ kétszer számolta a 10-zel oszthatókat.`,
      },
      {
        question: `Az 1-től 100-ig terjedő egész számok közül hány **nem** osztható sem 2-vel, sem 5-tel?`,
        options: ['$30$', '$40$', '$60$'],
        correct: 1,
        feedback: `2-vel vagy 5-tel osztható: $50 + 20 - 10 = 60$ szám. Amelyik egyikkel sem osztható: $100 - 60 = 40$. A $30 = 100 - 50 - 20$ kétszer vonta le a 10-zel oszthatókat.`,
      },
    ],
  },

  // ── 9. Összetett esetszétválasztás (EMELT) ─────────────────
  { type: 'section', title: 'Összetett esetszétválasztás', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Emelt szinten egy feladatban egyszerre több feltétel is ütközhet: például **nagyságrendi korlát** („500-nál nagyobb” vagy „2300-nál kisebb”) **és** **oszthatóság** (páros, 5-tel vagy 4-gyel osztható) **és** **különböző számjegyek**. Ilyenkor az esetszétválasztást a **legszűkebb** vagy a **többi feltétellel átfedő** helyiérték szerint érdemes megválasztani.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Hogyan válassz bontási szempontot emelt szinten?',
    body: `- **Elöl és hátul is megkötés van** (pl. $> 500$ és páros, különböző jegyekkel): bonts az első jegy **paritása** szerint (páratlan első jegy nem ütközik az utolsó páros jeggyel; páros első jegy eggyel csökkenti az utolsó jegy lehetőségeit).
- **Pontos darabszám** (pl. „pontosan egy 7-es”): bonts aszerint, **melyik helyiértéken** áll a 7-es (elöl külön kezelendő a $0$ miatt!).
- **Számérték-korlát több jegyen** (pl. $< 4300$): bonts az első jegyre ($1, 2, 3$ esetén a maradék szabad; $4$ esetén a második jegy csak $0, 1, 2$ lehet).`,
  },
  {
    type: 'text',
    levels: EMELT,
    body: `**Példa.** Hány $500$-nál nagyobb háromjegyű páros szám van különböző számjegyekkel? (Az $500$ magában két $0$-t tartalmaz, így a „$> 500$” pontosan azt jelenti, hogy az első jegy $\\in \\{5, 6, 7, 8, 9\\}$.)
- **1. eset:** az első jegy páratlan ($5, 7, 9$ → $3$ féle). Ekkor az utolsó jegy bármelyik páros jegy lehet ($0, 2, 4, 6, 8$ → $5$ féle), a középső a maradék $8$ jegyből bármelyik: $3 \\cdot 8 \\cdot 5 = 120$.
- **2. eset:** az első jegy páros ($6, 8$ → $2$ féle). Ekkor az utolsó jegy a maradék $4$ páros jegy közül kerül ki, a középső a maradék $8$ jegyből: $2 \\cdot 8 \\cdot 4 = 64$.

Összesen $120 + 64 = 184$ ilyen szám van.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Ellenőrizd a határesetet!',
    body: `Mindig nézd meg külön a szövegben szereplő határszámot (pl. $500$, $4300$): maga a határszám teljesíti-e a szigorú egyenlőtlenséget („nagyobb” vs. „legalább”), és megfelel-e a többi feltételnek (különböző jegyek, párosság).`,
  },

  // ── 10. Számképzés több megkötéssel (EMELT) ────────────────
  { type: 'section', title: 'Számképzés több megkötéssel', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Gyakori emelt szintű kérdések a **4-gyel**, **25-tel** vagy **3-mal** osztható számok összeszámlálása, illetve az olyan számok, amelyekben egy adott számjegy **pontosan egyszer** vagy **legalább kétszer** fordul elő.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Tipikus oszthatósági és előfordulási sémák',
    body: `- **4-gyel osztható:** az utolsó **két** számjegy együtt alkot 4-gyel osztható számot ($00, 04, 08, \\dots, 96$). Különböző számjegyeknél válaszd külön a $0$-t tartalmazó és a $0$-t nem tartalmazó kétjegyű végződéseket!
- **Pontosan $k$-szor szerepel egy jegy:** válaszd ki a $k$ darab helyet, és ügyelj arra, hogy a $0$ nem állhat elöl (ha a kiemelt jegy nem $0$, külön eset, hogy az első helyre kerül-e).
- **Legalább kétszer szerepel:** gyakran egyszerűbb a komplementer: **összes − (egyszer sem) − (pontosan egyszer)**.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Számjegyek összege (3-mal vagy 9-cel oszthatóság)',
    body: `Ha adott számjegykészletből (pl. $\\{0, 1, 2, 3, 4, 5\\}$) 3-mal osztható számokat kell alkotni különböző jegyekkel, csoportosítsd a számjegyeket a **3-as maradékuk** szerint ($\\{0, 3\\}$, $\\{1, 4\\}$, $\\{2, 5\\}$)! Három jegy összege akkor osztható 3-mal, ha a maradékok egyformák, vagy mindhárom különböző ($0+1+2$).`,
  },

  // ── 11. A logikai szita elve (EMELT) ───────────────────────
  { type: 'section', title: 'A logikai szita elve', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Ha két vagy három halmaz **átfed**, az összeadási szabály már nem működik közvetlenül. A **logikai szita elve** (tartalmazás-kizárás elve) pontosan megmondja, hogyan korrigáljuk a többszörös számolást.`,
  },
  {
    type: 'definition',
    term: 'Logikai szita elve (2 és 3 halmazra)',
    levels: EMELT,
    body: `Bármely véges $A, B, C$ halmazokra:

$$
|A \\cup B| = |A| + |B| - |A \\cap B|,
$$

$$
|A \\cup B \\cup C| = |A| + |B| + |C| - |A \\cap B| - |A \\cap C| - |B \\cap C| + |A \\cap B \\cap C|.
$$

A szabály mintázata: **egyesével hozzáadjuk**, **kettesével kivonjuk**, **hármasával újra hozzáadjuk** (az előjelek váltakoznak).`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <VennSieveTwo />,
    caption: 'Két feltétel átfedése (1-től 30-ig a 2-vel vagy 3-mal osztható számok): a 6-tal oszthatók mindkét körben benne vannak, ezért egyszer kivonjuk őket.',
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <VennSieveThree />,
    caption: 'Három feltétel szitája: a legbelső (mindháromba tartozó) elemeket először 3-szor hozzáadjuk, majd 3-szor kivonjuk, így 0-szor maradnak – ezért kell a végén egyszer visszaadni (+).',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Komplementer szita: „egyik feltétel sem teljesül”',
    body: `Ha azt keressük, hány elem **nem** tartozik sem $A$-ba, sem $B$-be, sem $C$-be (pl. tiltott pozíciók vagy relatív prímek száma), számoljuk ki az uniót szitával, és vonjuk ki az összesből:

$$
|U \\setminus (A \\cup B \\cup C)| = |U| - |A \\cup B \\cup C|.
$$

**Példa ($1$-től $60$-ig):** 2-vel osztható $30$, 3-mal $20$, 5-tel $12$; páronként: 6-tal $10$, 10-zel $6$, 15-tel $4$; mindhárommal (30-cal): $2$. Legalább egyikkel osztható: $30 + 20 + 12 - 10 - 6 - 4 + 2 = 44$. Egyikkel sem osztható: $60 - 44 = 16$.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Tiltott helyeknél is a szita a nyerő!',
    body: `Ha $n$ elemet kell sorba rendezni úgy, hogy 2–3 elem ne kerüljön a saját „tiltott” helyére, legyen $A_i$ azoknak a sorrendeknek a halmaza, ahol az $i$-edik elem a tiltott helyén áll! Így az „egyik sincs a tiltott helyén” pontosan $|U| - |A_1 \\cup A_2 \\cup \\dots|$.`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Az 1-től 120-ig terjedő egész számok közül hány osztható 2-vel, 3-mal vagy 5-tel?`,
        levels: EMELT,
        options: ['$84$', '$88$', '$92$'],
        correct: 1,
        feedback: `Szita: $60 + 40 + 24 - 20 - 12 - 8 + 4 = 88$. A $84$ elhagyta a $+4$-et (a 30-cal oszthatókat), a $92$ pedig hozzáadta a $+4$-et még egyszer.`,
      },
      {
        question: `Hány 500-nál nagyobb háromjegyű **páros** szám van különböző számjegyekkel?`,
        levels: EMELT,
        options: ['$184$', '$192$', '$200$'],
        correct: 0,
        feedback: `Páratlan első jegy ($5,7,9$): $3 \\cdot 8 \\cdot 5 = 120$. Páros első jegy ($6,8$): $2 \\cdot 8 \\cdot 4 = 64$. Összesen $120 + 64 = 184$. A $200 = 5 \\cdot 8 \\cdot 5$ nem vette figyelembe, hogy a 6 és 8 elvisz egy páros jegyet a végéről.`,
      },
      {
        question: `Négy különböző könyvet ($1, 2, 3, 4$) sorba rakunk. Hány sorrendben nem kerül az 1-es az 1. helyre **és** a 2-es sem a 2. helyre?`,
        levels: EMELT,
        options: ['$12$', '$14$', '$16$'],
        correct: 1,
        feedback: `Összes sorrend: $4! = 24$. Az 1-es az 1. helyen: $3! = 6$. A 2-es a 2. helyen: $3! = 6$. Mindkettő a helyén: $2! = 2$. Jó esetek: $24 - (6 + 6 - 2) = 14$. A $12$ elfelejtette visszaadni a 2 közös esetet.`,
      },
      {
        question: `Hány olyan háromjegyű szám van, amelyben **pontosan egyszer** szerepel a 7-es számjegy?`,
        levels: EMELT,
        options: ['$216$', '$225$', '$243$'],
        correct: 1,
        feedback: `7 elöl: $1 \\cdot 9 \\cdot 9 = 81$. 7 középen: $8 \\cdot 1 \\cdot 9 = 72$ (elöl nem lehet $0$ és $7$). 7 hátul: $8 \\cdot 9 \\cdot 1 = 72$. Összesen $81 + 72 + 72 = 225$. A $243 = 3 \\cdot 81$ megfeledkezett arról, hogy a $0$ nem állhat elöl.`,
      },
    ],
  },

  // ── Összefoglaló ───────────────────────────────────────────
  {
    type: 'summary',
    items: [
      `**Rendszerezett felsorolás:** rögzített sorrend (növekvő, ábécérend, első elem szerinti csoportosítás), hogy ne maradjon ki semmi és ne számolj duplán.`,
      `**Fadiagram és táblázat:** a fadiagram többlépcsős (akár aszimmetrikus) döntésekhez, a táblázat két eseményhez (pl. két kocka = $36$ rendezett pár) ideális.`,
      `**Szorzási szabály (ÉS):** $k$ egymást követő döntés $n_1 \\cdot n_2 \\cdot \\ldots \\cdot n_k$-féleképpen hozható meg, ha minden lépésben a lehetőségek **darabszáma** állandó.`,
      `**Számképzés:** valódi $k$-jegyű szám **nem kezdődhet $0$-val**! Ismétléssel $9 \\cdot 10^{k-1}$, különböző jegyekkel $9 \\cdot 9 \\cdot 8 \\cdot \\ldots$`,
      `**Összeadási szabály (VAGY):** páronként **diszjunkt** (egymást kizáró) esetek darabszáma összeadódik: $|A \\cup B| = |A| + |B|$.`,
      `**Komplementer elv:** „jó = összes − rossz”; különösen „**legalább egy**” és „van két egyforma” típusú feladatoknál kerüli el a dupla számolást.`,
      `**Esetszétválasztás:** ha a későbbi lehetőségek száma függ a korábbitól (pl. páros számok különböző jegyekkel: $0$-ra végződő vs. nem $0$-ra végződő), bontsd diszjunkt esetekre és add össze.`,
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      `**Összetett esetszétválasztás:** ütköző feltételeknél (pl. $> 500$ és páros, különböző jegyekkel) a bontást a két feltétel közös határán (pl. az első jegy paritása szerint) végezd.`,
      `**Több megkötéses számképzés:** 4-gyel oszthatóság → utolsó két jegy; „pontosan egy $d$” → bontás a $d$ helye szerint (első hely külön a $0$ miatt); „legalább kettő” → összes − 0 db − 1 db.`,
      `**Logikai szita (2 halmaz):** $|A \\cup B| = |A| + |B| - |A \\cap B|$.`,
      `**Logikai szita (3 halmaz):** $|A \\cup B \\cup C| = |A| + |B| + |C| - |A \\cap B| - |A \\cap C| - |B \\cap C| + |A \\cap B \\cap C|$.`,
      `**Komplementer szita:** „egyik feltétel sem teljesül” $= |U| - |A \\cup B \\cup C|$ (relatív prímek, tiltott pozíciók).`,
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Lépésenként megoldott példák az egyszerűtől az érettségi szintig, tipikus hibákkal és a javítási útmutató szerint pontozott érettségi feladatokkal.`,
  },
];
