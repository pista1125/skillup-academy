import type { ExamType, LessonBlock } from '../../../types';
import { TapeDiagram, TrialTable } from '../../01-gondolkodasi-modszerek/06-szoveges-strategiak/figures';
import {
  AgeTimelineShift,
  CoinExchangeDiagram,
  CurrencyLadder,
  ShoppingBudgetBar,
  ShoppingComparisonCard,
  TimeJumpLine,
  TransferBars,
  UnitRateFlow,
} from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

const SUMMARY_NEGYEDIK = [
  `**Vásárlás és visszajáró:** először számold ki az **összes költést** (ha több darab van, szorozd meg az egységárat!), majd vond ki a **befizetett pénzből**.`,
  `**„Legfeljebb hány darab?”:** végezz **maradékos osztást** a pénzed és egy darab ára között! A hányados a megvásárolható darabszám, a maradék a visszajáró — fél darabot nem lehet venni.`,
  `**Gyűjtögetés és idő:** heti/havi megtakarításnál számold ki, mennyit kell még gyűjteni (**cél − meglévő**), majd nézd meg, hány hét/hónap alatt jön össze (ha maradék van, eggyel több hét kell!). Időnél $1\\text{ óra} = 60\\text{ perc}$.`,
  `**Egységre következtetés:** ha néhány egyforma darab árát tudod, előbb számold ki **1 darab** árát (osztás), aztán a kérdezett darabszámét (szorzás).`,
  `**Átadás:** ami az egyiktől elmegy, az a másikhoz megérkezik, ezért a különbség **kétszeresen** változik. Kiegyenlítéshez a különbség **felét** kell átadni.`,
  `**Életkor-különbség:** két ember életkorának **különbsége soha nem változik**! Ha 5 év múlva mindkettőtök életkorát kérdezik, **mindkettőhöz** hozzá kell adni 5-öt.`,
  `**Kétféle dolog (bicikli és tricikli):** próbálgass **táblázatban**, egyesével cserélve; a végén **mindkét** feltételt ellenőrizd.`,
  `**Szöveges ellenőrzés:** a végeredményt mindig ellenőrizd vissza a **szöveg minden feltételébe** (ahogy az 1.6-os leckében tanultad)!`,
];

const SUMMARY_HATODIK = [
  `**Több tétel és egységár:** írd fel áttekinthetően, melyik áruból hány darab van; az ismert tételek árát vond le az összegből, majd oszd el a darabszámmal.`,
  `**Egységnyi mennyiségre következtetés:** ha pl. $5$ csomag füzet árát tudod, előbb számold ki **$1$ csomag** árát (osztás), majd szorozd meg a keresett darabszámmal!`,
  `**Életkorok eltolása:** $k$ év múlva **minden szereplő** $k$ évvel idősebb lesz (két ember életkorának összege tehát **$2k$-val nő**!), a **korkülönbségük viszont állandó marad**. Az **arányuk** viszont változik!`,
  `**Átadás és átlag:** átadáskor az összeg állandó, a különbség $2k$-val változik; kiegyenlítéshez a különbség felét kell átadni. Átlag $=$ összeg $:$ darabszám.`,
  `**Maradék:** „legfeljebb hány darab” → a maradék elmarad; „legalább hány busz” → eggyel több kell.`,
  `**Pénzváltás (tallér–peták) és csere:** ha kétféle érme összes darabszámát és összértékét ismered, tételezd fel, hogy **mind a kisebb (vagy nagyobb) címletű**, majd a különbözetből számold ki, hányat kell „kicserélni”.`,
  `**Kapcsolat az 1.6-tal és a 4.7-tel:** ha gyorsan látszik a különbség vagy a csere, következtess; ha bonyolultabb arány vagy sok áttétel van, jól jön az **egyenlet** (4.7).`,
];

const SUMMARY_NYOLCADIK = [
  `**Két vásárlás összehasonlítása:** rendezd táblázatba a két blokkot! Ha valamelyik áruból ugyanannyi van mindkét sorban (vagy felszorzással egyenlővé tehető), a sorok **különbségéből** azonnal kiesik az egyik ismeretlen.`,
  `**Egységár és csere-módszer:** kétféle érme/jegy feladatánál a „tételezzük fel, hogy mind egyforma” trükk gyakran feleannyi idő alatt ad eredményt, mint egy kétismeretlenes egyenletrendszer.`,
  `**Két átadás:** az első átadásból a különbséget, a második után az arányt (részeket) használd; a végén lépj vissza az átadás előtti állapotra.`,
  `**Többszereplős életkor-eltolódás:** ha $n$ ember életkoráról van szó, $k$ év elteltével az életkorok **összege $n \\cdot k$-val** változik, míg bármely két szereplő **korkülönbsége változatlan**.`,
  `**Stratégiai döntés (következtetés vs. egyenlet):** használj táblázatos következtetést, ha két hasonló összetételű vásárlás vagy csere adott; válts egyismeretlenes egyenletre (4.7), ha **törtrészek, maradékok vagy szorzatos arányváltások** szerepelnek.`,
];

/**
 * 4.6 Szöveges feladatok következtetéssel: pénz, vásárlás, életkor – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const kovetkeztetesTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `Az **1.6 Szöveges feladatok stratégiái** leckében megismerted a négy lépést (megértés, terv, végrehajtás, ellenőrzés), a szakaszos ábrát és a visszafelé következtetést. Most ezeket használjuk fel a felvételi legkedveltebb hétköznapi helyzeteire: **vásárlás, visszajáró, „legfeljebb hány darab”, gyűjtögetés, időszámítás és életkoros feladatok** — mindezt egyenletek nélkül, tiszta józan következtetéssel!`,
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `A 6. osztályos felvételin gyakran találkozol olyan szöveges feladatokkal, amelyekhez még nem feltétlenül kell betűs egyenletet felírnod — sőt, **okos következtetéssel** sokkal gyorsabban célba érsz! Az **1.6-os lecke** eszköztárát továbbfejlesztve most begyakoroljuk a **többlépéses vásárlást**, az **egységnyi mennyiségre következtetést**, az **életkorok eltolódását** és a legendás **tallér–peták pénzváltási** feladatokat.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin időre dolgozol: egy jól megválasztott **táblázatos következtetés** vagy **csere-gondolatmenet** sokszor fél perc alatt megold egy olyan feladatot, amelynél az egyenletírás hosszabb számoláshoz vezetne. Ebben a leckében az **1.6-os stratégiákra** építve megtanulod, hogyan küszöbölj ki egy ismeretlent két vásárlási adatból, hogyan kezeld a többszereplős életkor-eltolódásokat, és **mikor válassz következtetést, illetve mikor egyenletet** (4.7).`,
  },

  // ── 0. A következtetés lényege ─────────────────────────────
  { type: 'section', title: 'Mit jelent a következtetés?' },
  {
    type: 'text',
    body: `Következtetésnél **nem írunk fel egyenletet**. Az ismert adatokból lépésről lépésre **új adatokat** számolunk ki, amíg el nem jutunk ahhoz, amit kérdeznek. Minden lépés egy „ha…, akkor…” mondat: *„Ha 3 füzet 840 Ft, akkor 1 füzet 840 : 3 = 280 Ft.”*

A legtöbb feladatban van egy **köztes adat**, amely összeköti azt, amit tudunk, azzal, amit kérdeznek. A köztes adat legtöbbször **egy darab ára**, egy **különbség** vagy egy **maradék**. Ha ezt megtalálod, a feladat nagy része megvan.`,
  },
  {
    type: 'figure',
    figure: (
      <UnitRateFlow
        known={{ top: 'Tudom', bottom: '3 füzet: 840 Ft' }}
        unit={{ top: 'Köztes adat', bottom: '1 füzet: 280 Ft' }}
        target={{ top: 'Kérdés', bottom: '5 füzet: ?' }}
        divLabel=": 3"
        mulLabel="· 5"
      />
    ),
    caption: 'A következtetés útja: az ismert adatból a köztes adaton át jutunk el a kérdezett mennyiségig. Itt $5 \\cdot 280 = 1400$ Ft.',
  },
  {
    type: 'rule',
    title: 'Keresd azt, ami nem változik!',
    body: `A lecke minden módszere egy olyan mennyiségre épül, amely a feladatban **végig ugyanannyi marad**. Ha ezt észreveszed, tudod, melyik módszert válaszd:

| Ami nem változik | Módszer | Melyik feladatban? |
|---|---|---|
| egy darab ára | következtetés 1 darabra | vásárlás, „mennyibe kerül 9 darab?” |
| két ember **korkülönbsége** | korkülönbség megtartása | életkoros feladatok |
| a **közös mennyiség** átadáskor | a különbség felét kell átadni | „adjon át, hogy egyenlő legyen” |
| a **darabszám**, ha egyiket a másikra cseréljük | próbálgatás táblázattal, csere | kétféle érme, kerék, láb |`,
  },
  {
    type: 'text',
    body: `**Miért működik?** A szöveg a mennyiségek között **kapcsolatokat** ad meg: minden füzet ugyanannyiba kerül, mindenki ugyanannyit öregszik, átadáskor semmi nem vész el. Ezek a kapcsolatok olyanok, mint egy híd: az egyik oldalán az ismert adat, a másikon a kérdés áll. A következtetés ezen a hídon megy át, lépésenként.`,
  },

  // ── 1. Vásárlás, visszajáró és több tétel ára ───────────────
  { type: 'section', title: 'Vásárlás, visszajáró és több tétel ára' },
  {
    type: 'definition',
    term: 'Egységár, összes ár és visszajáró',
    body: `Vásárlásnál három alapmennyiséget különböztetünk meg:
- **Egységár:** **1 darab** (vagy $1\\text{ kg}$, $1\\text{ liter}$) termék ára.
- **Tétel ára:** $\\text{darabszám} \\cdot \\text{egységár}$.
- **Visszajáró:** $\\text{befizetett összeg} - \\text{összes fizetendő ár}$.`,
  },
  {
    type: 'rule',
    title: 'Többlépéses vásárlás menete',
    body: `Ha többféle terméket veszünk egyszerre (például $3$ füzetet és $2$ radírt):
1. **Számold ki külön-külön** az egyes árufajták árát ($\\text{darabszám} \\cdot \\text{egységár}$).
2. **Add össze** a részköltségeket — ez a **végösszeg**.
3. Ha a **visszajárót** kérdezik, vond ki a végösszeget az átadott pénzből!
4. Ha **egyik áru egységára hiányzik**, előbb vond ki az összes pénzből a többi (ismert) áru árát, majd a maradékot **oszd el** a keresett áru darabszámával.`,
  },
  {
    type: 'figure',
    figure: (
      <ShoppingBudgetBar
        totalBudgetLabel="Fizetett: 2000 Ft (2 füzet + 1 toll + visszajáró)"
        segments={[
          { label: '500 Ft', accent: 'indigo' },
          { label: '500 Ft', accent: 'indigo' },
          { label: 'toll: 350 Ft', accent: 'purple' },
        ]}
        remainderLabel="650 Ft"
        footer="Elköltve: 1350 Ft → visszajáró: 2000 − 1350 = 650 Ft"
      />
    ),
    caption: 'A sávdiagramon azonnal látszik: a teljes befizetett összeg a megvásárolt tételekből és a visszajáróból áll össze.',
  },
  {
    type: 'text',
    body: `**Miért vonunk ki a végén?** A pénztárnál átadott pénz két részre válik: amit a boltos **megtart** (ez az ár), és amit **visszaad** (ez a visszajáró). Ezért mindig igaz:
$$
\\text{fizetett} = \\text{ár} + \\text{visszajáró}.
$$
Ha a három közül kettőt ismersz, a harmadikat ki tudod számolni. Így a feladat akkor is megoldható, ha nem a visszajárót, hanem **az árat** kérdezik.`,
  },
  {
    type: 'rule',
    title: 'Visszafelé: a visszajáróból az árra',
    body: `Ha a visszajárót ismered, és egy darab árát keresed:
1. Az összes ár: $\\text{fizetett} - \\text{visszajáró}$.
2. Ha több **egyforma** darabot vettek, oszd el ezt a darabszámmal.

*Példa:* Zsófi $4$ egyforma füzetért $2000$ Ft-tal fizetett, és $560$ Ft-ot kapott vissza. A $4$ füzet ára $2000 - 560 = 1440$ Ft, tehát $1$ füzet $1440 : 4 = 360$ Ft.`,
  },
  {
    type: 'figure',
    figure: (
      <ShoppingBudgetBar
        totalBudgetLabel="Fizetett: 2000 Ft"
        segments={[{ label: '? Ft' }, { label: '? Ft' }, { label: '? Ft' }, { label: '? Ft' }]}
        remainderLabel="560 Ft"
        footer="4 füzet: 2000 − 560 = 1440 Ft → 1 füzet: 1440 : 4 = 360 Ft"
      />
    ),
    caption: 'A négy egyforma szakasz együtt annyi, amennyi a visszajáró levágása után marad.',
  },
  {
    type: 'mistake',
    title: 'Egy darab árát vonja le több darab helyett',
    wrong: `„Bence $3$ kakaós csigát vett $280$ Ft-ért darabonként, és egy $1000$ Ft-ossal fizetett. Visszajáró: $1000 - 280 = 720$ Ft.”`,
    why: `Elfelejtette megszorozni a $280$ Ft-ot a darabszámmal ($3$)! Csak egyetlen csiga árát vonta le.`,
    right: `Először a $3$ csiga ára: $3 \\cdot 280 = 840$ Ft, majd a visszajáró: $1000 - 840 = 160$ Ft.`,
  },

  // ── 2. Legfeljebb hány darab? (4. osztály) ──────────────────
  {
    type: 'section',
    title: 'Legfeljebb hány darab? (Maradékos osztás a boltban)',
  },
  {
    type: 'rule',
    title: 'A maradék jelentése vásárlásnál',
    body: `A felvételi egyik klasszikus kérdése: *„Peti zsebében $1750\\text{ Ft}$ van. Egy matrica $240\\text{ Ft}$-ba kerül. **Legfeljebb hány matricát** tud venni, és mennyi pénze marad?”*

Ilyenkor **maradékos osztást** végzünk (vagy szorzással közelítünk):
$$
1750 : 240 = 7, \\quad \\text{maradék } 70 \\quad (\\text{mert } 7 \\cdot 240 = 1680)
$$
- **Hányados ($7$):** legfeljebb **$7$ matricát** tud venni (a $8$-adikra már $8 \\cdot 240 = 1920$ Ft kellene, ami nincs meg).
- **Maradék ($70$):** pontosan **$70\\text{ Ft}$ marad** a zsebében!
- **Fontos szabály:** a boltban nem vehetsz „fél” vagy „tört” matricát, ezért **soha nem kerekítünk felfelé**!`,
  },
  {
    type: 'figure',
    figure: (
      <ShoppingBudgetBar
        totalBudgetLabel="Összes pénz: 1000 Ft | Egy füzet: 310 Ft"
        segments={[
          { label: '310 Ft', accent: 'emerald' },
          { label: '310 Ft', accent: 'emerald' },
          { label: '310 Ft', accent: 'emerald' },
        ]}
        remainderLabel="70 Ft"
        footer="3 · 310 = 930 Ft → legfeljebb 3 füzet, 70 Ft marad"
      />
    ),
    caption: 'A maradék mindig kisebb, mint egy darab ára — különben még egy darabot tudtunk volna venni!',
  },
  {
    type: 'text',
    body: `**Miért kisebb a maradék egy darab áránál?** Ha a maradék legalább annyi lenne, mint egy darab ára, akkor abból még egy darabot meg lehetne venni, vagyis nem a legtöbb darabot vettük volna. Ezért ellenőrizd mindig: **maradék < egy darab ára**.`,
  },
  {
    type: 'rule',
    title: 'Maradék: lefelé vagy felfelé?',
    levels: FELSO,
    body: `A maradékos osztás után el kell dönteni, mit jelent a maradék a szövegben:

| Kérdés | Mi lesz a maradékkal? | Példa |
|---|---|---|
| „**Legfeljebb** hány darabot vehet?” | elmarad, **nem** lesz belőle újabb darab | $2000 : 350 = 5$, marad $250$ → **5 jegy** |
| „**Legalább** hány busz kell?” | neki is kell hely → **eggyel több** | $45$ fő, $8$ hely: $45 : 8 = 5$, marad $5$ → **6 kisbusz** |

Ugyanaz a számolás, a válasz mégis más: mindig a **szöveg** dönti el, mit jelent a maradék.`,
  },
  {
    type: 'text',
    body: `**Mi van, ha előre kell venni valamit (kötött tétel)?**
Ha a feladat azt mondja: *„Anna $1500\\text{ Ft}$-ból vesz egy $420\\text{ Ft}$-os vonalzót, a maradék pénzből pedig minél több $180\\text{ Ft}$-os ceruzát”*, akkor **első lépésként** mindig vond le a biztosan megvett tételt ($1500 - 420 = 1080\\text{ Ft}$), és **csak a maradékot** oszd el a ceruza árával ($1080 : 180 = 6$ ceruza)!`,
  },

  // ── 3. Gyűjtögetés és időtartamok kiszámítása (4. osztály) ─
  {
    type: 'section',
    title: 'Gyűjtögetés és időtartamok kiszámítása',
    levels: NEGYEDIK,
  },
  {
    type: 'rule',
    title: 'Gyűjtögetés: hány hét vagy hónap kell a célhoz?',
    levels: NEGYEDIK,
    body: `Ha valaki egy drágább tárgyra gyűjt pénzt:
1. **Számold ki a hiányzó összeget:** $\\text{hiány} = \\text{célár} - \\text{meglévő pénz}$.
2. **Oszd el a heti/havi megtakarítással.**
3. **Vigyázz a maradékra!** Ha az osztásnál maradék keletkezik (például $1000\\text{ Ft}$ hiányzik, és hetente $300\\text{ Ft}$-ot tesz félre: $1000 : 300 = 3$, maradék $100$), akkor $3$ hét még **nem elég** ($3 \\cdot 300 = 900 < 1000$), ezért a **$4$. héten** gyűlik össze a teljes összeg!

*Látod a különbséget?*
- **Vásárlásnál** („legfeljebb hány db”) a maradékból **nem** jön ki újabb darab → lefelé kerekítünk.
- **Gyűjtögetésnél / szállításnál** („hány hét múlva gyűlik össze”, „hány doboz kell mindenhez”) a maradékot is el kell érni → **eggyel több** kell!`,
  },
  {
    type: 'rule',
    title: 'Időtartamok számolása egyenlet nélkül',
    levels: NEGYEDIK,
    body: `Időfeladatoknál az alapváltás: **$1\\text{ óra} = 60\\text{ perc}$** (és **nem** $100$ perc!).
- **Két időpont közti eltérés:** számolj „egész órához ugrással”! Például $8\\text{ óra } 40\\text{ perc}$-től $11\\text{ óra } 15\\text{ perc}$-ig:
  - $8:40 \\to 9:00$: $20\\text{ perc}$;
  - $9:00 \\to 11:00$: $2\\text{ óra}$;
  - $11:00 \\to 11:15$: $15\\text{ perc}$.
  - Összesen: **$2\\text{ óra } 35\\text{ perc}$** ($155\\text{ perc}$).
- **Visszafelé számolás (1.6-os stratégia!):** ha a program $14:25$-kor ér véget és $50$ percig tartott, indulj vissza: $14:25 \\to 14:00$ ($25$ perc), még hátravan $25$ perc a $14:00$-ból → **$13:35$**.`,
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: (
      <TimeJumpLine
        points={['8:40', '9:00', '11:00', '11:15']}
        hops={['20 perc', '2 óra', '15 perc']}
        total="8:40-tól 11:15-ig: 2 óra 35 perc"
      />
    ),
    caption: 'Ugrás kerek órára: a két szélén perceket számolunk, középen egész órákat. A végén összeadjuk az ugrásokat.',
  },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `**Miért ugrunk kerek órára?** Mert egy óra **60** percből áll, nem 100-ból, ezért az időpontokat nem lehet egyszerű számokként kivonni. A kerek órák között viszont egész órákat lépünk, és csak a két szélén kell perceket számolni. Így nem kell „átváltani” a számolás közben.`,
  },
  {
    type: 'mistake',
    title: '100-as számrendszerben vonja ki a perceket',
    levels: NEGYEDIK,
    wrong: `„$10:15$-től $9:45$-ig mennyi idő van? $1015 - 945 = 70$ perc.”`,
    why: `Egy óra **60 percből** áll, nem 100-ból! Nem szabad egyszerűen négyjegyű számként kivonni őket.`,
    right: `Ugorj a kerek órára: $9:45$-től $10:00$-ig **$15$ perc**, majd $10:00$-tól $10:15$-ig még **$15$ perc**, összesen **$30$ perc**.`,
  },

  // ── 4. Életkoros feladatok és az állandó korkülönbség ───────
  { type: 'section', title: 'Életkoros feladatok és az állandó korkülönbség' },
  {
    type: 'rule',
    title: 'Az életkoros feladatok két aranyszabálya',
    body: `1. **A korkülönbség állandó!** Ha Lili ma $4$ évvel idősebb Marcinál, akkor $10$ év múlva is, és $3$ évvel ezelőtt is pontosan **$4$ évvel** idősebb nála.
2. **Az idő mindenkinek ugyanannyit telik!** Ha eltelik $k$ év, akkor **minden szereplő** életkora $k$-val nő. Így:
   - $2$ ember életkorának **összege** $k$ év múlva **$2k$-val** lesz nagyobb!
   - $3$ ember életkorának **összege** $k$ év múlva **$3k$-val** lesz nagyobb!`,
  },
  {
    type: 'figure',
    figure: (
      <AgeTimelineShift
        olderName="Anya"
        youngerName="Peti"
        nowOlder="36 év"
        nowYounger="10 év"
        shiftLabel="+5 év múlva"
        thenOlder="41 év"
        thenYounger="15 év"
        diffLabel="Δ = 26"
        footer="Összeg: most 46 év → 5 év múlva 46 + 2·5 = 56 év"
      />
    ),
    caption: '5 év múlva Anya is és Peti is 5 évvel idősebb lesz: a korkülönbség (26 év) változatlan, az összegük viszont 2 · 5 = 10 évvel nő.',
  },
  {
    type: 'text',
    body: `**Miért állandó a korkülönbség?** Minden évben **mindketten** pontosan $1$ évvel lesznek idősebbek. A különbségük így évente $1 - 1 = 0$-val változik, vagyis sehogy. Ugyanezért nő az összegük évente $1 + 1 = 2$ évvel, három embernél $3$ évvel.

Ez a két tény szinte minden életkoros feladatot megold: a **különbséget** nyugodtan átviheted a múltba vagy a jövőbe, az **összeget** pedig fejenként kell léptetni.`,
  },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `**Összeg és különbség ismeretében (szakaszos ábra, 1.6):**
Ha például két testvér életkorának összege $22$ év, és a báty $4$ évvel idősebb az öcsnél:
- Vond le a $4$ év „többletet” az összegből: $22 - 4 = 18$ év.
- Ez a $18$ év két egyenlő rész (kétszer az öcs életkora), tehát az öcs $18 : 2 = \\mathbf{9}$ éves, a báty pedig $9 + 4 = \\mathbf{13}$ éves.
- *Ellenőrzés:* $9 + 13 = 22$, és $13 - 9 = 4$. ✓`,
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: (
      <TapeDiagram
        unit={110}
        rows={[
          { label: 'öcs', segs: [{ w: 1, text: '?' }] },
          { label: 'báty', segs: [{ w: 1, text: '?' }, { w: 0.4, text: '4', tone: 'extra' }] },
        ]}
        total="együtt 22"
      />
    ),
    caption: 'Ha a báty szalagjáról levágjuk a 4 év többletet, két egyforma szalag marad: $22 - 4 = 18$, egy szalag $18 : 2 = 9$ év.',
  },
  {
    type: 'text',
    levels: FELSO,
    body: `**Összeg és arány eltolással, egyenlet nélkül:**
Ha azt tudjuk, hogy *„Most Anya és Gergő életkorának összege $46$ év. Hány év múlva lesz az életkoruk összege $60$ év?”*:
- Az összeg növekedése: $60 - 46 = 14$ év.
- Mivel **mindketten** ugyanannyit öregednek, fejenként $14 : 2 = \\mathbf{7}$ év múlva következik be!

És ha a korkülönbség mellett arány is van (*„Apa $28$ évvel idősebb a fiánál. Mikor lesz Apa pontosan $3$-szor annyi idős, mint a fia?”*):
- A korkülönbség akkor is **$28$ év** lesz!
- Ha Apa $3$ rész, a fia $1$ rész, akkor a különbség $3 - 1 = \\mathbf{2}$ rész, ami pontosan $28$ év!
- Tehát $1$ rész (a fiú kora akkor) $28 : 2 = \\mathbf{14}$ év, Apa pedig $3 \\cdot 14 = \\mathbf{42}$ év lesz!`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <TapeDiagram
        unit={70}
        rows={[
          { label: 'fiú', segs: [{ w: 1 }] },
          { label: 'apa', segs: [{ w: 1 }, { w: 1, tone: 'extra' }, { w: 1, tone: 'extra' }] },
        ]}
        braces={[{ row: 1, from: 1, to: 3, text: '28 év (a korkülönbség)', side: 'bottom' }]}
      />
    ),
    caption: 'Amikor Apa háromszor annyi idős, a szalagja 3 egység, a fiúé 1. A különbség 2 egység, és ez mindig 28 év: 1 egység $= 14$ év.',
  },
  {
    type: 'mistake',
    title: 'Csak az egyik szereplőhöz adja hozzá az eltelt éveket',
    wrong: `„Bence és Kata életkorának összege most $21$ év. $4$ év múlva az összegük $21 + 4 = 25$ év lesz.”`,
    why: `$4$ év alatt **Bence is** $4$ évet öregszik, és **Kata is** $4$ évet öregszik!`,
    right: `Kettőjük életkorának összege $4$ év múlva $21 + 4 + 4 = 21 + 2 \\cdot 4 = \\mathbf{29}$ év lesz.`,
  },
  {
    type: 'mistake',
    title: 'Az arányt is állandónak hiszi',
    levels: FELSO,
    wrong: `„Anya most $36$, Réka $12$ éves, anya háromszor annyi idős. $6$ év múlva Réka $18$ éves lesz, anya pedig ismét háromszor annyi: $54$ éves.”`,
    why: `Csak a **különbség** állandó, az **arány** nem! $6$ év alatt anya is csak $6$ évet öregszik, nem $18$-at.`,
    right: `$6$ év múlva Réka $18$, anya $36 + 6 = 42$ éves. A különbség marad $24$ év, de $42$ már nem háromszorosa $18$-nak.`,
  },

  // ── 5. Egységnyi mennyiségre következtetés ─────────────────
  { type: 'section', title: 'Egységnyi mennyiségre következtetés' },
  {
    type: 'text',
    body: `Ha **egyforma** dolgokról van szó (egyforma füzetek, egyforma csomagok, ugyanolyan jegyek), akkor mindegyik ugyanannyiba kerül. Ezért ha néhány darab árát ismerjük, ki tudjuk számolni **egy** darabét, abból pedig akárhány darabét.`,
  },
  {
    type: 'rule',
    title: 'Következtetés 1 egységre (majd a keresett mennyiségre)',
    body: `Sok szöveges feladatban néhány egyforma dolog árát, tömegét vagy idejét adják meg, és egy **másik darabszámra** kérdeznek rá (például $6$ füzet $1680\\text{ Ft}$, mennyibe kerül $9$ ugyanolyan füzet?).

**Kétlépéses módszer:**
1. **Számold ki 1 egység árát/értékét** osztással: $1680 : 6 = 280\\text{ Ft/db}$.
2. **Szorozd meg** a keresett darabszámmal: $9 \\cdot 280 = \\mathbf{2520\\text{ Ft}}$.`,
  },
  {
    type: 'figure',
    figure: (
      <UnitRateFlow
        known={{ top: '6 füzet', bottom: '1680 Ft' }}
        unit={{ top: '1 füzet', bottom: '280 Ft' }}
        target={{ top: '9 füzet', bottom: '2520 Ft' }}
        divLabel=": 6"
        mulLabel="· 9"
      />
    ),
    caption: 'Előbb osztunk (sok darabból egyre), aztán szorzunk (egyből a kérdezett darabszámra).',
  },
  {
    type: 'text',
    body: `**Miért működik?** Mert minden darab ugyanannyiba kerül: $9$ füzet ára **kilencszer** annyi, mint egy füzeté. Ha kétszer annyi darabot veszel, kétszer annyit fizetsz; ha harmadannyit, harmadannyit. (Ezt a kapcsolatot az 5.1-ben **egyenes arányosságnak** hívjuk.)

**Gyors ellenőrzés:** ha **több** darabot kérdeznek, az ár is **nagyobb** legyen; ha kevesebbet, kisebb. Ez fél másodperc, és sok elírást kiszűr.`,
  },
  {
    type: 'tip',
    title: 'Gyorsítás közös osztóval',
    levels: FELSO,
    body: `Ha az egy darab ára nem jön ki egész számra, ne egyig menj, hanem a két darabszám **közös osztójáig** (LNKO, lásd 3.8)! Például $6$ doboz $1000\\text{ Ft}$, mennyi $9$ doboz? Egy doboz $1000 : 6$ nem egész, de mindkét darabszám osztható $3$-mal: $3$ doboz a $6$ doboz fele, vagyis $500\\text{ Ft}$, így $9$ doboz ára $3 \\cdot 500 = 1500\\text{ Ft}$.`,
  },
  {
    type: 'mistake',
    title: 'Nem azzal a számmal oszt, amennyi darab ára adott',
    wrong: `„$5$ csomag keksz ára $1200$ Ft. Mennyibe kerül $3$ csomag? $1200 : 3 = 400$ Ft.”`,
    why: `Az $1200$ Ft **$5$ csomag** ára, ezért $5$-tel kell osztani, hogy egy csomag árát kapjuk. Az ellenőrzés is jelez: $3$ csomag nem kerülhet kevesebbe egy csomagnál, a $400$ Ft pedig $5$ csomagból nézve túl sok lenne ($5 \\cdot 400 = 2000 \\neq 1200$).`,
    right: `$1$ csomag: $1200 : 5 = 240$ Ft, $3$ csomag: $3 \\cdot 240 = 720$ Ft. ($720 < 1200$, ahogy kell.) ✓`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `**Kombinált árak egységre hozása:**
Ha $2$ csomag keksz és $1$ üveg üdítő együtt $1350\\text{ Ft}$, és tudod, hogy az üdítő $150\\text{ Ft}$-tal drágább egy csomag keksznél:
- Képzeld el, hogy az üdítő **helyett** is kekszet veszel — akkor $150\\text{ Ft}$-tal **kevesebbet** kell fizetni!
- Így $3$ csomag keksz ára $1350 - 150 = 1200\\text{ Ft}$, tehát $1$ csomag keksz $1200 : 3 = \\mathbf{400\\text{ Ft}}$, az üdítő pedig $400 + 150 = \\mathbf{550\\text{ Ft}}$.`,
  },

  // ── Átadás, kiegyenlítés és átlag ──────────────────────────
  { type: 'section', title: 'Átadás, kiegyenlítés és átlag' },
  {
    type: 'text',
    body: `Gyakori kérdés: *„Hány matricát adjon Anna Bencének, hogy ugyanannyi legyen nekik?”* Itt két dolgot kell észrevenni: átadáskor a **közös mennyiség nem változik** (ami Annától elmegy, az Bencéhez megérkezik), a **különbség** viszont **kétszeresen** változik.`,
  },
  {
    type: 'rule',
    title: 'Az átadás szabálya',
    body: `Ha Anna ad Bencének $k$ darabot:
- Annának $k$-val **kevesebb**, Bencének $k$-val **több** lesz;
- kettőjük **összege nem változik**;
- a **különbségük** $k + k = 2k$-val változik.

**Kiegyenlítés:** ahhoz, hogy ugyanannyi legyen, a különbség **felét** kell átadni a többől a kevesebbnek.`,
  },
  {
    type: 'figure',
    figure: (
      <TransferBars
        names={['Anna', 'Bence']}
        values={[18, 10]}
        moved={4}
        unitLabel="db"
        footer="A különbség 8 volt: a felét (4) kell átadni, és mindkettőjüknek 14 lesz."
      />
    ),
    caption: 'Az együttes mennyiség előtte is, utána is $28$ darab. A $4$ átadott matrica Annánál $4$-gyel csökkent, Bencénél $4$-gyel növelte a mennyiséget.',
  },
  {
    type: 'text',
    body: `**Miért a különbség felét?** Ha Anna mind a $8$ matricát átadná, neki $10$, Bencének $18$ lenne: a helyzet egyszerűen megfordulna. Minden átadott matrica **kétszer** számít: Annától elvesz egyet, **és** Bencéhez hozzáad egyet. Ezért a $8$-as különbség eltüntetéséhez elég $8 : 2 = 4$ matrica.`,
  },
  {
    type: 'mistake',
    title: 'A teljes különbséget adja át',
    wrong: `„Annának $18$, Bencének $10$ matricája van. A különbség $8$, tehát Anna adjon $8$ matricát, és ugyanannyi lesz nekik.”`,
    why: `$8$ matrica átadása után Annának $10$, Bencének $18$ matricája lenne: megint $8$ a különbség, csak fordítva. Az átadás **mindkét** szereplő mennyiségét megváltoztatja.`,
    right: `A különbség felét kell átadni: $8 : 2 = 4$. Ellenőrzés: $18 - 4 = 14$ és $10 + 4 = 14$. ✓`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `**Az átlag mint kiegyenlítés.** Az **átlag** az, amennyi mindenkinek jutna, ha a többel rendelkezők addig adnának át a kevesebbel rendelkezőknek, amíg mindenkinek ugyanannyi lesz. Mivel átadáskor az összeg nem változik:
$$
\\text{átlag} = \\text{összeg} : \\text{darabszám}, \\qquad \\text{összeg} = \\text{átlag} \\cdot \\text{darabszám}.
$$
*Példa:* három barátnak $12$, $7$ és $14$ matricája van. Összesen $33$, így az átlag $33 : 3 = 11$. A második képlet visszafelé segít: ha $4$ dolgozat átlaga $4{,}25$, akkor a jegyek összege $4 \\cdot 4{,}25 = 17$. (Az átlagról részletesen a 11. témakörben tanulsz.)`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Két átadás egy feladatban.** *„Ha Andris ad Botondnak $6$ golyót, ugyanannyi lesz nekik. Ha viszont Botond ad Andrisnak $6$ golyót, Andrisnak kétszer annyi lesz, mint Botondnak. Hány golyója van kinek?”*
- Az első mondatból: a különbség fele $6$, tehát **Andrisnak $12$-vel több** golyója van.
- A második átadás után a különbség $12 + 2 \\cdot 6 = 24$ lesz. Ekkor Andris $2$ rész, Botond $1$ rész, a különbség $1$ rész, tehát Botondnak **akkor** $24$, Andrisnak $48$ golyója van.
- Visszafelé (az átadás előtt): Botond $24 + 6 = \\mathbf{30}$, Andris $48 - 6 = \\mathbf{42}$.
- *Ellenőrzés:* ha Andris ad $6$-ot: $36$ és $36$. ✓ Ha Botond ad $6$-ot: $48 = 2 \\cdot 24$. ✓`,
  },

  // ── Kétféle dolog együtt: próbálgatás táblázattal ──────────
  { type: 'section', title: 'Kétféle dolog együtt: próbálgatás táblázattal' },
  {
    type: 'text',
    body: `*„Az iskola udvarán biciklik és triciklik állnak, összesen $9$ jármű, és $22$ kerekük van. Hány bicikli van?”* Itt két dolgot nem tudunk (a biciklik és a triciklik számát), de **két feltétel** is adott: a **járművek száma** és a **kerekek száma**. Ilyenkor rendszeres próbálgatással dolgozunk: táblázatot készítünk, és lépésenként haladunk.`,
  },
  {
    type: 'figure',
    figure: (
      <TrialTable
        headers={['bicikli', 'tricikli', 'jármű', 'kerék']}
        rows={[
          ['9', '0', '9', '18'],
          ['8', '1', '9', '19'],
          ['7', '2', '9', '20'],
          ['6', '3', '9', '21'],
          ['5', '4', '9', '22 ✓'],
        ]}
        highlightRow={4}
      />
    ),
    caption: 'Soronként egy biciklit triciklire cserélünk: a járművek száma marad $9$, a kerekek száma $1$-gyel nő. Az utolsó sorban mindkét feltétel teljesül: $5$ bicikli és $4$ tricikli.',
  },
  {
    type: 'rule',
    title: 'Rendszeres próbálgatás két feltétellel',
    body: `1. Az egyik feltételt (itt: **9 jármű**) minden sorban tartsd be.
2. Kezdd egy **szélső esettel** (mind bicikli), és soronként **egyet cserélj**.
3. Figyeld, **mennyivel változik** a másik mennyiség (itt a kerekek száma) egy lépésnél.
4. Állj meg, ha a második feltétel is teljesül, és **mindkettőt** ellenőrizd.`,
  },
  {
    type: 'text',
    body: `**Miért elég egyesével lépni, és hogyan lehet gyorsabban?** A táblázat minden sorában pontosan $1$-gyel nő a kerekek száma, mert egy bicikli helyett egy tricikli $3 - 2 = 1$ kerékkel több. Ezért előre ki is számolható, hány lépés kell: ha mind bicikli, $18$ kerék van, de $22$ kell. A hiány $4$, egy csere $1$ kereket hoz, tehát **$4$ csere** kell, vagyis $4$ tricikli van, és $9 - 4 = 5$ bicikli.`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `Ezt a gyors utat hívjuk **csere-módszernek**. A következő szakaszban érmékkel, lábakkal és jegyekkel is megnézzük.`,
  },
  {
    type: 'mistake',
    title: 'Csak az egyik feltételt ellenőrzi',
    wrong: `„$11$ bicikli és $0$ tricikli: $11 \\cdot 2 = 22$ kerék. Ez a megoldás!”`,
    why: `A kerekek száma stimmel, de így $11$ jármű lenne, és a szöveg szerint csak $9$ van. A megoldásnak **mindkét** feltételt teljesítenie kell.`,
    right: `$5$ bicikli és $4$ tricikli: $5 + 4 = 9$ jármű ✓, és $5 \\cdot 2 + 4 \\cdot 3 = 10 + 12 = 22$ kerék ✓.`,
  },

  // ── 6. Pénzváltás és csere (tallér–peták, 6. és 8. osztály) ─
  {
    type: 'section',
    title: 'Pénzváltás és csere (tallér–peták)',
    levels: FELSO,
  },
  {
    type: 'rule',
    title: 'Kétféle érme vagy kétféle lény („csere-módszer”)',
    levels: FELSO,
    body: `A 6. osztályos felvételin (és 8.-ban is) visszatérő feladat a **pénzváltás** (tallér–peták) vagy a klasszikus kétcímletes probléma: ismerjük az érmék **összes darabszámát** és az **összértéküket**, és keressük, hány darab van az egyikből és a másikból.

**A csere-módszer 4 lépése (egyenlet nélkül!):**
1. **Tételezd fel**, hogy **minden darab a kisebb** (vagy mind a nagyobb) értékű fajtából való!
2. Számold ki, mennyi lenne így az összérték, és nézd meg a **különbséget** a valódi összértékhez képest.
3. Számold ki, **mennyivel nő az érték**, ha **1 darabot kicserélsz** a kisebből a nagyobbra!
4. Oszd el a hiányzó összeget az **1 csere nyereségével** — ez pontosan megadja a nagyobb címletű darabok számát!`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <CoinExchangeDiagram
        rateLabel="1 tallér = 5 peták | 12 érme = 36 peták"
        leftTitle="Ha mind a 12 érme peták"
        leftValue="12 · 1 = 12 peták"
        rightTitle="Valódi összérték"
        rightValue="36 peták (+24)"
        stepNote="1 csere: +4 peták | Kell: 24 : 4 = 6 tallér"
      />
    ),
    caption: 'A csere-módszer lényege: 1 érme kicserélése petákról tallérra nem változtatja a darabszámot (12 marad), viszont +4 petákkal növeli az értéket.',
  },
  {
    type: 'text',
    levels: FELSO,
    body: `**Miért működik a csere?** Egy csere során egy érmét kiveszünk, egyet beteszünk, ezért a **darabszám nem változik**. Az érték viszont pontosan a két címlet **különbségével** nő ($5 - 1 = 4$ peták). A hiányzó értéket ezért ezzel a különbséggel kell elosztani. Ez ugyanaz, mint az előző szakasz próbálgatós táblázata, csak nem írjuk ki minden sorát.

**Ugyanez lábakkal.** *„Egy udvaron tyúkok és nyulak vannak, összesen $20$ fej és $56$ láb.”* Ha mind a $20$ állat tyúk lenne, $40$ láb lenne. A hiány $56 - 40 = 16$ láb, egy tyúk nyúlra cserélése $4 - 2 = 2$ lábbal több, tehát $16 : 2 = \\mathbf{8}$ nyúl és $12$ tyúk van. *Ellenőrzés:* $8 \\cdot 4 + 12 \\cdot 2 = 32 + 24 = 56$. ✓`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `**Közvetlen átváltásos pénzváltási lánc:**
Előfordul az is, hogy több képzeletbeli pénznem között adnak meg váltási arányokat, például:
*$1\\text{ tallér} = 4\\text{ garas}$, és $1\\text{ garas} = 5\\text{ peták}$. Hány petákot ér $3\\text{ tallér}$ és $2\\text{ garas}$?*
Ilyenkor mindig **válts át mindent a legkisebb egységre** (itt petákra):
- $1\\text{ tallér} = 4 \\cdot 5 = 20\\text{ peták}$,
- így $3\\text{ tallér} + 2\\text{ garas} = 3 \\cdot 20 + 2 \\cdot 5 = 60 + 10 = \\mathbf{70\\text{ peták}}$.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <CurrencyLadder coins={['tallér', 'garas', 'peták']} rates={[4, 5]} note="1 tallér = 4 garas = 4 · 5 = 20 peták" />,
    caption: 'A nagyobb címletből a kisebb felé **szorzunk**, a kisebből a nagyobb felé **osztunk** (és a maradék a kisebb címletben marad).',
  },
  {
    type: 'mistake',
    title: 'A váltási arányokat összeadja szorzás helyett',
    levels: FELSO,
    wrong: `„$1$ tallér $= 4$ garas, $1$ garas $= 5$ peták, tehát $1$ tallér $= 4 + 5 = 9$ peták.”`,
    why: `$1$ tallér $4$ garast ér, és **mind a $4$** garas $5$-$5$ petákot ér. Ez négyszer $5$ peták, nem $4 + 5$.`,
    right: `$1$ tallér $= 4 \\cdot 5 = 20$ peták.`,
  },

  // ── 7. Összehasonlító táblázat (8. osztály) ────────────────
  {
    type: 'section',
    title: 'Összehasonlító táblázat és egyik ismeretlen kiejtése',
    levels: NYOLCADIK,
  },
  {
    type: 'rule',
    title: 'Két vásárlás különbsége — kiejtés egyenletrendszer nélkül',
    levels: NYOLCADIK,
    body: `Ha két vásárlás adatait adják meg két ismeretlen áruval, rendezd őket **egymás alá táblázatba**!

1. **Ha valamelyik áruból ugyanannyi van a két sorban** (pl. mindkét vásárlásban $2$ füzet szerepel): vond ki egymásból a két sort! A közös áru kiesik, és megkapod a különbségként maradó darabok árát.
2. **Ha egyik áruból sem ugyanannyi van**, **szorozd fel** az egyik (vagy mindkét) sort úgy, hogy valamelyik áru darabszáma **megegyezzen**! (Ez tulajdonképpen a kétismeretlenes egyenletrendszer összeadó-kivonó módszere szavakkal.)`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <ShoppingComparisonCard
        row1Label="1. blokk:"
        row1Items={[{ label: '2 füzet' }, { label: '3 toll' }]}
        row1Total="1350 Ft"
        row2Label="2. blokk:"
        row2Items={[{ label: '2 füzet' }, { label: '5 toll', highlight: true }]}
        row2Total="1850 Ft"
        diffSummary="Különbség: +2 toll = 500 Ft → 1 toll = 250 Ft!"
      />
    ),
    caption: 'Mivel mindkét vásárlásban pontosan 2 füzet van, az árkülönbséget kizárólag a plusz 2 toll okozza.',
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Példa felszorzással:**
- *1. vásárlás:* $3$ pogácsa $+ 2$ kakaó $= 1340\\text{ Ft}$
- *2. vásárlás:* $5$ pogácsa $+ 4$ kakaó $= 2420\\text{ Ft}$

Duplázzuk meg az **1. vásárlást**: $6$ pogácsa $+ 4$ kakaó $= 2680\\text{ Ft}$.
Most már mindkettőben **$4$ kakaó** van! A különbség pontosan **$1$ pogácsa**:
$$
2680 - 2420 = \\mathbf{260\\text{ Ft}} \\quad (1\\text{ pogácsa ára}).
$$
Ebből $2$ kakaó ára $1340 - 3 \\cdot 260 = 1340 - 780 = 560\\text{ Ft}$, vagyis $1$ kakaó $= \\mathbf{280\\text{ Ft}}$.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <ShoppingComparisonCard
        row1Label="1. duplán:"
        row1Items={[{ label: '6 pogácsa', highlight: true }, { label: '4 kakaó' }]}
        row1Total="2680 Ft"
        row2Label="2. vásárlás:"
        row2Items={[{ label: '5 pogácsa' }, { label: '4 kakaó' }]}
        row2Total="2420 Ft"
        diffSummary="Különbség: 1 pogácsa = 260 Ft"
      />
    ),
    caption: 'A duplázás után mindkét sorban $4$ kakaó van, így a különbséget csak az $1$ plusz pogácsa okozza.',
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Miért szabad kivonni és felszorozni?** A két vásárlás **közös részéért** (ugyanannyi kakaó) mindkét alkalommal ugyanannyit fizettek, így a számlák különbségét csak a **többlet** okozhatja. Felszorozni azért szabad, mert kétszer annyi áru kétszer annyiba kerül (ez az egységre következtetés gondolata). A végösszeget ezért **ugyanannyiszor** kell szorozni, mint a darabszámokat.`,
  },
  {
    type: 'mistake',
    title: 'Felszorzáskor a végösszeget elfelejti szorozni',
    levels: NYOLCADIK,
    wrong: `„$3$ pogácsa $+ 2$ kakaó $= 1340$ Ft. Duplázva: $6$ pogácsa $+ 4$ kakaó $= 1340$ Ft.”`,
    why: `A sor **minden** tagját duplázni kell, a fizetett összeget is: kétszer annyi pogácsa és kakaó kétszer annyiba kerül.`,
    right: `$6$ pogácsa $+ 4$ kakaó $= 2 \\cdot 1340 = 2680$ Ft.`,
  },

  // ── 8. Következtetés vagy egyenlet? (8. osztály) ───────────
  {
    type: 'section',
    title: 'Következtetés vagy egyenlet? Stratégiai döntés',
    levels: NYOLCADIK,
  },
  {
    type: 'rule',
    title: 'Mikor melyik módszer a gyorsabb és biztosabb?',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin mindkét eszköz a kezedben van. Használd ezt a döntési táblázatot:

| Feladat típusa | Gyorsabb út | Miért? |
|---|---|---|
| Két hasonló összetételű vásárlás | **Összehasonlító táblázat** | A különbség vagy duplázás azonnal kiejt egy árut |
| Kétféle címlet adott darabszámmal | **Csere-módszer** | 2 osztás-szorzásból kijön fejben is |
| Két ember életkora adott aránnyal | **Állandó korkülönbség** | A részek különbsége rögtön a korkülönbség |
| Törtrészek és a maradék törtrésze | **Egyenlet (4.7)** | A szöveg többszörös áttételét az $x$ tisztán követi |
| Három szám / bonyolult arányeltolás | **Egyenlet (4.7)** | A „később 3-szorosa lesz” egy egyenletben hibabiztos |`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Többszereplős életkor-eltolódások:**
Ha egy családban $4$ ember él, és a feladat szerint *„4 évvel ezelőtt a négyük életkorának összege $76$ év volt; hány év múlva lesz az összegük $116$ év?”*:
- Ne keress egyes életkorokat (nem is lehet egyértelműen)!
- Nézd csak az **összeg változását**: $116 - 76 = 40$ év a teljes növekedés.
- Mivel **$4$ ember** van, minden egyes évben **összesen $4$ évvel** nő az életkorok összege.
- Tehát $40 : 4 = \\mathbf{10}$ év telik el a „4 évvel ezelőtti” állapottól — vagyis **mostantól** $10 - 4 = \\mathbf{6}$ év múlva! *(Figyelj arra, hogy mihez viszonyítva kérdezik az időt!)*`,
  },

  // ── Összefoglaló kártyák ───────────────────────────────────
  { type: 'summary', levels: NEGYEDIK, items: SUMMARY_NEGYEDIK },
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés ───────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Marci $2000$ Ft-tal fizetett $3$ darab $450$ Ft-os füzetért. Mennyi **visszajárót** kapott?`,
        levels: NEGYEDIK,
        options: ['650 Ft', '750 Ft', '1550 Ft'],
        correct: 0,
        feedback: `A $3$ füzet ára $3 \\cdot 450 = 1350$ Ft, a visszajáró $2000 - 1350 = \\mathbf{650}$ Ft.`,
      },
      {
        question: `Egy matrica $260$ Ft-ba kerül. **Legfeljebb hány** matricát tudsz venni $1500$ Ft-ból?`,
        levels: NEGYEDIK,
        options: ['5 darabot', '6 darabot', '4 darabot'],
        correct: 0,
        feedback: `$5 \\cdot 260 = 1300$ Ft (marad $200$ Ft), míg $6 \\cdot 260 = 1560$ Ft már nem fér bele. Legfeljebb **5** darabot!`,
      },
      {
        question: `Annának $23$, Bencének $15$ szem cseresznyéje van. Hány szemet adjon Anna Bencének, hogy **ugyanannyi** legyen nekik?`,
        options: ['4 szemet', '8 szemet', '19 szemet'],
        correct: 0,
        feedback: `A különbség $23 - 15 = 8$, ennek a **felét** kell átadni: $4$. Ellenőrzés: $23 - 4 = 19$ és $15 + 4 = 19$. ✓`,
      },
      {
        question: `$4$ egyforma radír ára $360$ Ft. Mennyibe kerül **$7$** ugyanilyen radír?`,
        levels: NEGYEDIK,
        options: ['630 Ft', '840 Ft', '363 Ft'],
        correct: 0,
        feedback: `$1$ radír: $360 : 4 = 90$ Ft, $7$ radír: $7 \\cdot 90 = \\mathbf{630}$ Ft.`,
      },
      {
        question: `Egy parkolóban autók és motorok állnak: összesen $10$ jármű, $32$ kerék. Hány **autó** van?`,
        levels: NEGYEDIK,
        options: ['6 autó', '4 autó', '8 autó'],
        correct: 0,
        feedback: `Ha mind motor lenne: $20$ kerék. A hiány $12$, egy motor autóra cserélése $+2$ kerék, így $12 : 2 = \\mathbf{6}$ autó és $4$ motor. Ellenőrzés: $6 \\cdot 4 + 4 \\cdot 2 = 24 + 8 = 32$. ✓`,
      },
      {
        question: `Dóri $8$ éves, az édesanyja $34$ éves. Hány évvel lesz idősebb az édesanyja Dórinál **$7$ év múlva**?`,
        options: ['33 évvel', '26 évvel', '19 évvel'],
        correct: 1,
        feedback: `A korkülönbség állandó: most $34 - 8 = 26$ év, tehát $7$ év múlva is pontosan **26 év** ($41 - 15 = 26$).`,
      },
      {
        question: `Ha $6$ doboz gyümölcslé ára $2100$ Ft, mennyibe kerül **$4$ doboz**?`,
        levels: FELSO,
        options: ['1200 Ft', '1400 Ft', '1500 Ft'],
        correct: 1,
        feedback: `1 doboz ára: $2100 : 6 = 350$ Ft. Így $4$ doboz: $4 \\cdot 350 = \\mathbf{1400}$ Ft.`,
      },
      {
        question: `Egy pénztárcában $10$ darab érme van: csak $100$ Ft-osok és $200$ Ft-osok, összesen $1400$ Ft értékben. Hány darab **$200$ Ft-os** van benne?`,
        levels: FELSO,
        options: ['4 darab', '6 darab', '5 darab'],
        correct: 0,
        feedback: `Ha mind a $10$ érme $100$ Ft-os lenne, az $1000$ Ft. A hiány $400$ Ft. Egy $100$-as $200$-asra cserélése $+100$ Ft-ot ad, így $400 : 100 = \\mathbf{4}$ darab $200$ Ft-os van.`,
      },
      {
        question: `$2$ kávé és $3$ sütemény ára $2650$ Ft. $2$ kávé és $5$ sütemény ára $3750$ Ft. Mennyibe kerül **$1$ sütemény**?`,
        levels: NYOLCADIK,
        options: ['450 Ft', '550 Ft', '600 Ft'],
        correct: 1,
        feedback: `A $2$ kávé mindkét vásárlásban ugyanannyi, ezért a különbség ($3750 - 2650 = 1100$ Ft) pontosan **$2$ sütemény** ára. Így $1$ sütemény: $1100 : 2 = \\mathbf{550}$ Ft.`,
      },
      {
        question: `Ha Andris ad Botondnak $5$ golyót, ugyanannyi lesz nekik. Mennyivel van **több** golyója Andrisnak most?`,
        levels: FELSO,
        options: ['10-zel', '5-tel', '2,5-del'],
        correct: 0,
        feedback: `Az átadás a különbség felét egyenlíti ki, tehát a különbség $2 \\cdot 5 = \\mathbf{10}$.`,
      },
      {
        question: `Egy $3$ fős család életkorának összege ma $78$ év. Mennyi lesz az életkoruk összege **$5$ év múlva**?`,
        levels: FELSO,
        options: ['83 év', '88 év', '93 év'],
        correct: 2,
        feedback: `Mind a $3$ családtag $5$ évet öregszik, tehát az összeg $3 \\cdot 5 = 15$ évvel nő: $78 + 15 = \\mathbf{93}$ év.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a lépésenként megoldott pénzes, vásárlásos, pénzváltásos és életkoros felvételi feladatokat!`,
  },
];
