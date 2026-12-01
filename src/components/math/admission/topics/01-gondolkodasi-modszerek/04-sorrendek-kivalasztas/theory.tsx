import type { ExamType, LessonBlock } from '../../../types';
import { TreeDiagram } from '../../../figures/TreeDiagram';
import { SlotDiagram } from '../../../figures/SlotDiagram';
import {
  CommitteeVsOffices,
  GluedBlock,
  HandshakeGraph,
  IdenticalBalls,
  OrderingsGrid,
  PairTable,
  Podium,
  PolygonDiagonals,
  QueueVsPair,
} from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

const LMN = ['L', 'M', 'N'];
const LMN_ORDERS = ['LMN', 'LNM', 'MLN', 'MNL', 'NLM', 'NML'];

/** Ágrajz három szereplő összes sorrendjéhez. */
const permTree = (items: string[]) =>
  items.map((a) => ({
    label: a,
    children: items
      .filter((b) => b !== a)
      .map((b) => ({ label: b, children: items.filter((c) => c !== a && c !== b).map((c) => ({ label: c })) })),
  }));

const SUMMARY_FELSO = [
  `Először a **felcserélés-próba**: ha két kiválasztott felcserélésével új eset lesz, **számít a sorrend**.`,
  `$n$ különböző dolog összes sorrendje: $n \\cdot (n-1) \\cdot \\ldots \\cdot 2 \\cdot 1$; minden helyen **eggyel kevesebb** a lehetőség, mert a már elhelyezett dolog elfogyott.`,
  `Ha csak az első néhány helyet töltjük be (dobogó), csak annyi tényező kell, ahány hely van: pl. $8 \\cdot 7 \\cdot 6$.`,
  `Párok, ha a sorrend nem számít: $\\dfrac{n \\cdot (n-1)}{2}$, mert a sorrendes számolás minden párt **kétszer** számol.`,
];

/**
 * 1.4 Sorrendek és kiválasztások – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const sorrendekTheory: LessonBlock[] = [
  {
    type: 'text',
    body: `Az Összeszámolás leckében megtanultad a rendszeres felsorolást, az ágrajzot és a szorzási szabályt. Most két nagyon gyakori helyzetet nézünk meg közelebbről: amikor dolgokat vagy embereket **sorba állítunk**, és amikor csak **kiválasztunk** közülük néhányat (párt, csapatot). A kulcskérdés mindkettőnél ugyanaz: **számít-e a sorrend?**`,
  },

  // ── 1. Számít-e a sorrend? ─────────────────────────────────
  { type: 'section', title: 'Számít-e a sorrend?' },
  {
    type: 'definition',
    term: 'Sorba rendezés',
    body: `Minden dolog kap egy **helyet**: első, második, harmadik… Itt fontos, **ki hányadik**. Ha Anna áll elöl és Bence mögötte, az más eset, mint ha Bence áll elöl.`,
  },
  {
    type: 'definition',
    term: 'Kiválasztás (pár, csoport)',
    body: `Csak az számít, **kik** kerültek be, az nem, hogy milyen sorrendben. Ha Anna kezet fog Bencével, az **ugyanaz** a kézfogás, mint ha Bence fogna kezet Annával.`,
  },
  {
    type: 'figure',
    figure: <QueueVsPair />,
    caption: 'A sorban állásnál a két sorrend két különböző eset. A kézfogásnál ugyanaz a két ember ugyanazt a kézfogást jelenti.',
  },
  {
    type: 'rule',
    title: 'A felcserélés-próba',
    body: `Képzeld el, hogy **felcseréled** a kiválasztott két embert (vagy dolgot).
- Ha így **új, másik eset** keletkezik → **számít a sorrend**.
- Ha **ugyanaz** marad az eset → **nem számít a sorrend**.

| Helyzet | Felcserélve más lesz? | Számít a sorrend? |
|---|---|---|
| sorban állás a pénztárnál | igen | **igen** |
| kétjegyű szám kártyákból (12 és 21) | igen | **igen** |
| dobogó (1., 2., 3. hely) | igen | **igen** |
| kézfogás | nem | **nem** |
| két gyerek kiválasztása a szertárba | nem | **nem** |
| két gombóc fagyi egy pohárba | nem | **nem** |`,
  },
  {
    type: 'mistake',
    title: '„Ugyanazok az emberek, tehát ugyanaz az eset”',
    wrong: `„Ha Anna és Bence áll a sorban, mindegy, ki van elöl, hiszen ugyanaz a két ember.”`,
    why: `A sorban állásnál éppen az a kérdés, **ki hányadik**. Aki elöl áll, az fizet előbb: ez másik helyzet.`,
    right: `Két sorrend van: **Anna, Bence** és **Bence, Anna**. A „mindegy, ki van elöl” csak akkor igaz, ha a feladat **csak a csoportra** kérdez rá (pl. kik mennek a szertárba).`,
  },

  // ── 2. Sorba állítás rendszeres felsorolással ──────────────
  { type: 'section', title: 'Sorba állítás rendszeres felsorolással' },
  {
    type: 'text',
    body: `Kevés szereplőnél a sorrendeket fel is írhatjuk. Az Összeszámolás leckében láttad a **szótársorrendet**: rögzítjük, ki áll **elöl**, és hozzá felsoroljuk a többiek összes sorrendjét. Így minden sorrend pontosan egyszer kerül a listára.`,
  },
  {
    type: 'text',
    body: `*Szemléltetés:* **Lili (L)**, **Máté (M)** és **Nóra (N)** sorba áll a büfénél. Elöl állhat Lili, Máté vagy Nóra, és mindegyikük mögött a másik kettő kétféle sorrendben állhat:`,
  },
  {
    type: 'figure',
    figure: <OrderingsGrid orders={LMN_ORDERS} people={LMN} columns={3} columnTitles={['Lili elöl', 'Máté elöl', 'Nóra elöl']} />,
    caption: 'Három oszlop (ki áll elöl), mindegyikben 2 sorrend: összesen **6** sorrend. Minden sorban a bal szélső áll a pénztárnál.',
  },
  {
    type: 'text',
    body: `**Négy** szereplőnél ugyanígy: mindenki lehet elöl (4 csoport), és mögötte a másik **három** állhat sorba, ami 6-féleképpen lehet. Tehát 4 csoport, csoportonként 6 sorrend: összesen **24**. Ezt már fárasztó felírni, ezért jól jön egy gyorsabb módszer.`,
  },

  // ── 3. Ágrajzból szorzat ───────────────────────────────────
  { type: 'section', title: 'Ágrajzból szorzat: hány sorrend van?' },
  {
    type: 'text',
    body: `Rajzoljuk le ágrajzzal, hogyan töltjük ki a helyeket! Az **első** helyre 3 gyerek közül választunk. A **második** helyre már csak 2 maradt, hiszen aki elöl áll, az nem állhat másodiknak is. A **harmadik** helyre az az 1 gyerek kerül, aki még nem áll sorban.`,
  },
  {
    type: 'figure',
    figure: <TreeDiagram branches={permTree(LMN)} columnTitles={['1. hely', '2. hely', '3. hely']} pathSeparator="" />,
    caption: 'Minden ágon ugyanannyi a folytatás: 3 ág, mindegyikből 2, azokból 1. Az ágvégek száma $3 \\cdot 2 \\cdot 1 = 6$.',
  },
  {
    type: 'rule',
    title: 'Minden ágon ugyanannyi, tehát szorozhatsz',
    levels: NEGYEDIK,
    body: `Az első helyre ahány gyerek közül választhatsz, annyiszor annyi a második helyre, és így tovább. A helyekre egyre **kevesebb** gyerek jut, mert aki már áll a sorban, az nem választható újra.

- 3 gyerek sorrendjei: $3 \\cdot 2 \\cdot 1 = 6$
- 4 gyerek sorrendjei: $4 \\cdot 3 \\cdot 2 \\cdot 1 = 24$`,
  },
  {
    type: 'rule',
    title: 'Különböző dolgok összes sorrendje',
    levels: FELSO,
    body: `Ha $n$ **különböző** dolgot állítunk sorba, az első helyre $n$, a másodikra $n-1$, a harmadikra $n-2$ … lehetőség van, az utolsóra már csak 1. A sorrendek száma:

$$
n \\cdot (n-1) \\cdot (n-2) \\cdot \\ldots \\cdot 2 \\cdot 1
$$

*Miért csökken eggyel?* Minden helyre egy dolgot teszünk, és az a dolog **elfogy**: a következő helyre már eggyel kevesebből választunk. Ez az Összeszámolás leckéből ismert szorzási szabály, „ismétlés nélkül”.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <SlotDiagram
        slots={[
          { value: '5', label: '1. hely' },
          { value: '4', label: '2. hely' },
          { value: '3', label: '3. hely' },
          { value: '2', label: '4. hely' },
          { value: '1', label: '5. hely' },
        ]}
        result="120"
      />
    ),
    caption: 'Öt különböző könyv egy polcon: $5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1 = 120$ sorrend.',
  },
  {
    type: 'text',
    levels: FELSO,
    body: `A sorrendek száma **nagyon gyorsan nő**, ezért nagyobb létszámnál a felsorolás már szóba sem jöhet:

| Dolgok száma | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|
| Sorrendek száma | 2 | 6 | 24 | 120 | 720 | 5040 |

Figyeld meg: minden szám az előző szorozva az új létszámmal (pl. $720 = 120 \\cdot 6$). Ha egy új ember érkezik, a régi sorrendek mindegyikébe 6 helyre állhat be: elöl, a végén vagy két ember közé.`,
  },
  {
    type: 'definition',
    term: 'Kiegészítés: az n! jelölés (n faktoriális)',
    levels: NYOLCADIK,
    body: `A szorzatot röviden így is írhatjuk: $n! = n \\cdot (n-1) \\cdot \\ldots \\cdot 2 \\cdot 1$. Például $5! = 120$. A felvételin a **szorzatos írásmód** ($5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1$) is teljesen jó, sőt, abból a javító azt is látja, hogyan gondolkodtál.`,
  },

  // ── 4. Részleges sorrend ───────────────────────────────────
  { type: 'section', title: 'Részleges sorrend: dobogó', levels: FELSO },
  {
    type: 'text',
    levels: FELSO,
    body: `Sokszor nem mindenkit állítunk sorba, csak az **első néhány helyet** töltjük be. Egy 8 fős futóverseny **dobogóján** csak az 1., 2. és 3. hely számít. A sorrend itt is fontos: más, ha Peti nyer és Zoli a második, mint fordítva.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <Podium values={['8', '7', '6']} />,
    caption: 'Az 1. helyre 8 futó közül kerülhet valaki, a 2. helyre a maradék 7, a 3. helyre a maradék 6 közül.',
  },
  {
    type: 'rule',
    title: 'Csak az első néhány hely',
    levels: FELSO,
    body: `Ha $n$ különböző dologból csak az első $k$ helyet töltjük be, a szorzat **$k$ tényezős**, és a tényezők eggyel csökkennek. A többiek sorrendje nem érdekel, ezért ott **megállunk**.

*Szemléltetés:* 8 futó, dobogó: $8 \\cdot 7 \\cdot 6 = 336$ lehetőség. A $8 \\cdot 7 \\cdot 6 \\cdot 5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1$ a teljes célba érkezési sorrend lenne, ez itt túl sok.`,
  },

  // ── 5. Párok ───────────────────────────────────────────────
  { type: 'section', title: 'Párok: amikor a sorrend nem számít' },
  {
    type: 'text',
    body: `**Dani (D)**, **Emma (E)**, **Feri (F)** és **Gréta (G)** találkozik, és mindenki mindenkivel egyszer kezet fog. Hány kézfogás történik? Itt a sorrend **nem** számít: a D–E kézfogás ugyanaz, mint az E–D.`,
  },
  {
    type: 'figure',
    figure: <HandshakeGraph labels={['D', 'E', 'F', 'G']} />,
    caption: 'Minden vonal egy kézfogás. Danitól 3 vonal indul (lila), a többi vonal a másik három gyereket köti össze. Összesen 6 vonal van.',
  },
  {
    type: 'rule',
    title: 'Párok felsorolása: csak „előre” nézz',
    levels: NEGYEDIK,
    body: `Úgy sorold fel a párokat, hogy mindenki csak a **nála később következőkkel** kerüljön párba:
- Dani: D–E, D–F, D–G (3 pár)
- Emma: E–F, E–G (2 pár; az E–D már megvolt!)
- Feri: F–G (1 pár)

Összesen $3 + 2 + 1 = 6$ kézfogás. Így egyetlen párt sem írsz fel kétszer.`,
  },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `Ugyanez a helyzet a **körmérkőzésnél** (mindenki mindenkivel egyszer játszik): 4 csapat esetén is $3 + 2 + 1 = 6$ meccs van.`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `Számoljunk most szorzással! Mindenki **3** másik gyereknek nyújt kezet, és 4 gyerek van: $4 \\cdot 3 = 12$. De a kézfogás csak 6. Hol a hiba? A $4 \\cdot 3$ úgy számol, mintha a sorrend számítana: a D–E és az E–D kézfogást **külön** számolja. A táblázat megmutatja:`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <PairTable labels={['D', 'E', 'F', 'G']} />,
    caption: 'A 12 nem átlós mező mind egy „sorrendes” pár. Az átló felett és alatt ugyanazok a párok állnak, csak fordítva, így minden kézfogás **kétszer** szerepel: $12 : 2 = 6$.',
  },
  {
    type: 'rule',
    title: 'Párok száma, ha a sorrend nem számít',
    levels: FELSO,
    body: `$n$ ember közül a párok (kézfogások, körmérkőzés meccsei) száma:

$$
\\frac{n \\cdot (n-1)}{2}
$$

*Miért osztunk 2-vel?* Az $n \\cdot (n-1)$ a **sorrendes** párok száma (ki az első, ki a második). Minden valódi pár ebben kétszer szerepel (A–B és B–A), ezért a felére van szükség.

**Vigyázz:** ha **oda-visszavágót** játszanak (egyszer az egyik pályáján, egyszer a másikén), akkor a két meccs különböző, a sorrend számít: ekkor $n \\cdot (n-1)$ meccs van, osztás nélkül.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Sokszög átlói.** Az átló két **nem szomszédos** csúcsot köt össze. Egy $n$ oldalú sokszög minden csúcsából $n - 3$ átló indul: önmagához és a két szomszédjához nem húzunk átlót (a szomszédokkal oldal köti össze).`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <PolygonDiagonals n={6} />,
    caption: 'Hatszög: az A csúcsból $6 - 3 = 3$ átló indul. A két szomszéd (B és F) pirossal: velük oldal köti össze.',
  },
  {
    type: 'rule',
    title: 'A sokszög átlóinak száma',
    levels: NYOLCADIK,
    body: `$n$ csúcs, mindegyikből $n - 3$ átló: $n \\cdot (n-3)$. De így minden átlót **két végéről** is megszámoltunk (az AC átlót az A-nál és a C-nél is), ezért osztunk 2-vel:

$$
\\frac{n \\cdot (n-3)}{2}
$$

*Ellenőrzés más úton:* az összes csúcspár $\\dfrac{n \\cdot (n-1)}{2}$, ebből $n$ darab oldal, a többi átló. Hatszögre: $15 - 6 = 9 = \\dfrac{6 \\cdot 3}{2}$. ✓`,
  },

  // ── 6. Ismétlődő elemek ────────────────────────────────────
  { type: 'section', title: 'Ismétlődő elemek sorrendje', levels: NYOLCADIK },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `Eddig minden sorba állított dolog **különböző** volt. Mi van, ha egyformák is vannak köztük? Állítsunk sorba **2 piros** és **1 kék** golyót! Ha a két piros különböző lenne (megszámozzuk őket: 1 és 2), $3 \\cdot 2 \\cdot 1 = 6$ sorrend lenne. De a két piros egyforma, ezért a „piros 1, piros 2” és a „piros 2, piros 1” sorrend **ugyanúgy néz ki**.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <IdenticalBalls />,
    caption: 'A 6 számozott sorrendből mindig kettő esik egybe (a két piros felcserélése), így $6 : 2 = 3$ valódi sorrend marad.',
  },
  {
    type: 'rule',
    title: 'Sorrend azonos elemekkel',
    levels: NYOLCADIK,
    body: `1. Számold meg a sorrendeket úgy, **mintha minden elem különböző lenne**.
2. Az azonos elemeket egymás között felcserélve ugyanazt a sort kapod. Ezért **oszd el** az eredményt az azonos elemek egymás közti sorrendjeinek számával.
3. Ha több csoport is van azonos elemekből, **mindegyik csoporttal** osztani kell.

*Szemléltetés:* 3 piros és 2 kék golyó egy sorban:

$$
\\frac{5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1}{(3 \\cdot 2 \\cdot 1) \\cdot (2 \\cdot 1)} = \\frac{120}{12} = 10
$$`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `*Másképp is gondolkodhatsz:* az 5 helyből ki kell választani azt a 2-t, ahová a kék golyók kerülnek; a többi helyre jönnek a pirosak. Ez **párválasztás** 5 helyből: $\\dfrac{5 \\cdot 4}{2} = 10$. Ugyanaz az eredmény, és ez jó ellenőrzés.`,
  },

  // ── 7. Tisztségek vagy bizottság? ──────────────────────────
  { type: 'section', title: 'Tisztségek vagy bizottság?', levels: NYOLCADIK },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `Egy 10 fős szakkör tagjai közül hármat választanak. Két egészen különböző kérdés lehet:
- **Tisztségek:** elnök, titkár és pénztáros. Itt **számít a sorrend**: ha Anna az elnök és Bence a titkár, az más, mint fordítva.
- **Bizottság:** egy 3 fős csapat, amelyben mindenki egyenrangú. Itt **nem számít a sorrend**: csak az a kérdés, kik kerültek be.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <CommitteeVsOffices />,
    caption: 'Ugyanaz a három ember ($3 \\cdot 2 \\cdot 1 = 6$-féleképpen) oszthatja el egymás között a tisztségeket, bizottságként viszont ez mind egyetlen eset.',
  },
  {
    type: 'rule',
    title: 'Kiválasztás, ha a sorrend nem számít',
    levels: NYOLCADIK,
    body: `1. Számold ki, mintha **számítana** a sorrend (tisztségek): $10 \\cdot 9 \\cdot 8 = 720$.
2. Minden csoport ebben annyiszor szerepel, ahányféleképpen a **kiválasztottak sorba állhatnak**: 3 embernél $3 \\cdot 2 \\cdot 1 = 6$-szor.
3. Ezért **ossz**:

$$
\\frac{10 \\cdot 9 \\cdot 8}{3 \\cdot 2 \\cdot 1} = \\frac{720}{6} = 120
$$

Ez ugyanaz a gondolat, mint a pároknál: 2 embernél $2 \\cdot 1 = 2$-vel osztunk, 3 embernél $3 \\cdot 2 \\cdot 1 = 6$-tal.`,
  },
  {
    type: 'mistake',
    title: '„A bizottság is 720, hiszen három embert választunk”',
    levels: NYOLCADIK,
    wrong: `„10 emberből 3 fős bizottság: $10 \\cdot 9 \\cdot 8 = 720$.”`,
    why: `A $10 \\cdot 9 \\cdot 8$ azt számolja, ki az **első**, a **második** és a **harmadik** kiválasztott. A bizottságban nincs első és második: az {Anna, Bence, Csaba} bizottság a 720 között 6-szor szerepel.`,
    right: `Kérdezd meg: **kapnak-e különböző szerepet** a kiválasztottak? Ha nem, ossz a sorrendjeik számával: $720 : 6 = 120$.`,
  },

  // ── 8. Egymás mellé ültetés ────────────────────────────────
  { type: 'section', title: 'Egymás mellé ültetés: az „összeragasztás”', levels: NYOLCADIK },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `Négy barát, **Anna (A)**, **Bence (B)**, **Csaba (C)** és **Dóra (D)** egy sorban ül a moziban. Összesen $4 \\cdot 3 \\cdot 2 \\cdot 1 = 24$ ültetés van. Hány olyan van, amelyben Anna és Bence **egymás mellett** ül?`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <GluedBlock people={['A', 'B', 'C', 'D']} glued={['A', 'B']} />,
    caption: 'Annát és Bencét „összeragasztjuk”: így 3 egységet állítunk sorba. A blokkon belül ők ketten még kétféleképpen ülhetnek.',
  },
  {
    type: 'rule',
    title: 'Összeragasztás',
    levels: NYOLCADIK,
    body: `1. A szomszédos ülést kérő embereket **egyetlen egységnek** tekintjük.
2. Sorba állítjuk az **egységeket**: itt 3 egység, $3 \\cdot 2 \\cdot 1 = 6$ sorrend.
3. **Ne felejtsd el** a blokkon belüli sorrendet: AB vagy BA, ez még $\\cdot 2$.

Anna és Bence egymás mellett: $6 \\cdot 2 = 12$ ültetés.

**Nem egymás mellett?** Számolj fordítva (az Összeszámolás leckéből ismert komplementer módszerrel): $24 - 12 = 12$.`,
  },
  {
    type: 'rule',
    title: 'Valaki a szélén ül (vagy nem)',
    levels: NYOLCADIK,
    body: `A **kényes helyű** embert ültesd le először (ezt is az Összeszámolás leckéből ismered).

*Szemléltetés:* 5 ember egy sorban, Anna a **szélén** ül. Anna helye: 2 lehetőség (bal vagy jobb szél). A többi 4 ember a maradék 4 helyen: $4 \\cdot 3 \\cdot 2 \\cdot 1 = 24$. Összesen $2 \\cdot 24 = 48$.

Anna **nem a szélén** ül: Annának 3 hely jut, így $3 \\cdot 24 = 72$. Ellenőrzés: $48 + 72 = 120$, ami az összes ültetés. ✓`,
  },

  // ── 9. Melyik módszer? ─────────────────────────────────────
  { type: 'section', title: 'Melyik módszert válasszam?' },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `| Ha… | akkor… |
|---|---|
| kevés szereplőt állítunk sorba, és fel kell írni a sorrendeket | **rendszeres felsorolás**: először azt rögzítsd, ki áll elöl |
| meg kell számolni a sorrendeket | **ágrajz**, vagy szorzás: $3 \\cdot 2 \\cdot 1$, $4 \\cdot 3 \\cdot 2 \\cdot 1$ |
| párokat (kézfogás, meccs) keresünk | felsorolás „előre nézve”: $3 + 2 + 1$ |`,
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `| Helyzet | Számít a sorrend? | Számolás |
|---|---|---|
| mindenkit sorba állítunk | igen | $n \\cdot (n-1) \\cdot \\ldots \\cdot 1$ |
| csak az első néhány hely (dobogó) | igen | annyi tényező, ahány hely: $8 \\cdot 7 \\cdot 6$ |
| párok: kézfogás, körmérkőzés | nem | $\\dfrac{n \\cdot (n-1)}{2}$ |
| oda-visszavágó | igen | $n \\cdot (n-1)$ |`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `| Helyzet | Számít a sorrend? | Számolás |
|---|---|---|
| mindenkit sorba állítunk | igen | $n \\cdot (n-1) \\cdot \\ldots \\cdot 1$ |
| csak az első néhány hely, tisztségek | igen | annyi tényező, ahány hely: $10 \\cdot 9 \\cdot 8$ |
| párok, kézfogás, körmérkőzés | nem | $\\dfrac{n \\cdot (n-1)}{2}$ |
| bizottság, csapat (3 fő) | nem | $\\dfrac{10 \\cdot 9 \\cdot 8}{3 \\cdot 2 \\cdot 1}$ |
| vannak egyforma elemek | igen, de az azonosak cseréje nem új | osztás az azonosak sorrendjeivel |
| valakik egymás mellett | igen | összeragasztás, majd $\\cdot 2$ a blokkon belül |
| valakik **nem** egymás mellett | igen | összes − egymás mellett |`,
  },

  // ── Összefoglaló, önellenőrzés ─────────────────────────────
  {
    type: 'summary',
    levels: NEGYEDIK,
    items: [
      `Kérdezd meg: ha **felcserélem** a két embert, új eset lesz? Ha igen, **számít a sorrend**.`,
      `Sorba állításnál először azt rögzítsd, **ki áll elöl**, és úgy sorold fel a többieket.`,
      `Minden helyre **eggyel kevesebb** ember jut: 3 gyerek $3 \\cdot 2 \\cdot 1 = 6$, 4 gyerek $4 \\cdot 3 \\cdot 2 \\cdot 1 = 24$ sorrendben állhat.`,
      `Párokat „előre nézve” sorolj fel, így egyet sem írsz fel kétszer: 4 gyereknél $3 + 2 + 1 = 6$ pár.`,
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
      `Bizottság (3 fő): $\\dfrac{10 \\cdot 9 \\cdot 8}{3 \\cdot 2 \\cdot 1}$. Azonos elemek: osztás az azonosak egymás közti sorrendjeivel.`,
      `Egymás mellett: **összeragasztás**, és $\\cdot 2$ a blokkon belül. Sokszög átlói: $\\dfrac{n \\cdot (n-3)}{2}$.`,
    ],
  },
  {
    type: 'check',
    questions: [
      {
        question: `Melyik helyzetben **számít** a sorrend?`,
        options: ['Két gyereket választunk ki, hogy vigyék a labdákat', 'Két gyerek közül az egyik a sor elejére, a másik a végére áll', 'Két gyerek kezet fog'],
        correct: 1,
        feedback: `Ha felcseréled őket, más lesz, ki áll elöl: ez új eset. A másik két helyzetben a felcserélés ugyanazt adja.`,
      },
      {
        question: `Miért van 3 gyereknek $3 \\cdot 2 \\cdot 1$ sorrendje, és nem $3 \\cdot 3 \\cdot 3$?`,
        options: ['Mert aki már áll a sorban, az nem állhat be még egyszer', 'Mert a harmadik gyerek mindig a végére áll'],
        correct: 0,
        feedback: `Minden helyre eggyel kevesebb gyerek közül választunk: aki már a sorban áll, az „elfogyott”.`,
      },
      {
        question: `6 csapat körmérkőzést játszik. Miért $\\dfrac{6 \\cdot 5}{2}$ a meccsek száma?`,
        levels: FELSO,
        options: ['Mert minden meccsen két csapat játszik, és a $6 \\cdot 5$ minden meccset kétszer számol', 'Mert a csapatok fele hazai pályán játszik'],
        correct: 0,
        feedback: `A $6 \\cdot 5$-ben az A–B és a B–A meccs külön szerepel, pedig ez ugyanaz a meccs. Ezért a felére van szükség: 15.`,
      },
      {
        question: `Mi a különbség a 3 fős **bizottság** és az **elnök–titkár–pénztáros** választása között?`,
        levels: NYOLCADIK,
        options: [
          'Semmi, mindkettő három embert választ',
          'A tisztségeknél számít, ki melyik szerepet kapja, ezért ott 6-szor annyi eset van',
          'A bizottságnál van több eset',
        ],
        correct: 1,
        feedback: `Ugyanaz a 3 ember $3 \\cdot 2 \\cdot 1 = 6$-féleképpen oszthatja el a tisztségeket, bizottságként viszont ez egyetlen eset.`,
      },
      {
        question: `Az ALMA szó betűiből hány különböző betűsor rakható ki (értelmetlenek is számítanak)?`,
        levels: NYOLCADIK,
        options: ['24', '12', '6'],
        correct: 1,
        feedback: `Ha a két A különböző lenne, $4 \\cdot 3 \\cdot 2 \\cdot 1 = 24$ sor lenne. A két A felcserélése nem ad új sort, ezért $24 : 2 = 12$.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Lépésenként megoldott sorba állítási, kézfogási, bizottsági és ültetési feladatok, tipikus hibákkal és pontozott felvételi feladatokkal.`,
  },
];
