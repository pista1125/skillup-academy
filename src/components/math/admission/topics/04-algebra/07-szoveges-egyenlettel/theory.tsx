import type { ExamType, LessonBlock } from '../../../types';
import { TapeDiagram } from '../../01-gondolkodasi-modszerek/06-szoveges-strategiak/figures';
import {
  AgeShiftTimeline,
  CheckTextVsEquation,
  ChooseXCompare,
  ConsecutiveNumbersDiagram,
  ModelingPipelineFlow,
  ModelTable,
  PlaceValueDigits,
  RectangleHalfPerimeter,
  RemainderEquationBar,
  SentenceToEquation,
  TapeToEquationDiagram,
  TransferBalance,
} from './figures';

// Szintek (ez az altéma a 6. és a 8. osztályos felvételin szerepel)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_HATODIK = [
  `**Az 5 lépéses menetrend:** 1. Ismeretlen választása ($x$) → 2. A többi mennyiség felírása $x$-szel → 3. Egyenlet felírása → 4. Megoldás ($x$ és a **kérdezett** érték kiszámítása!) → 5. **Ellenőrzés az eredeti szöveg alapján.**`,
  `**Híd a szakaszos ábrától (1.6):** egy szakasz jelenti az $x$-et; a „kétszer annyi és még $6$” pontosan $2x + 6$.`,
  `**Egymást követő számok:** három egymást követő egész szám jelölése $n$, $n+1$, $n+2$ (összegük $3n + 3$).`,
  `**Életkoros feladatok:** $k$ év múlva **mindenki** életkorához hozzáadódik $k$ év ($x + k$ és $3x + k$); a korkülönbség viszont sosem változik.`,
  `**Ne állj meg az $x$-nél!** Mindig olvasd el újra a kérdést: az $x$-et kérdezik, a másik személyt, vagy az összeset?`,
  `**Mi legyen az $x$?** Általában a legkisebb mennyiség, akihez a többit hasonlítják. Több szereplőnél vagy időpontnál készíts **adattáblázatot**.`,
  `**Kétféle dolog:** az egyik fajta $x$ darab, a másik $(\\text{összes} - x)$ darab; az érték darabszám $\\cdot$ egységár, zárójellel.`,
  `**Ellenőrizz a szövegben:** a saját egyenletedbe visszahelyettesítve a rossz felírás is „jónak” látszik, a szöveg mondatai viszont leleplezik.`,
];

const SUMMARY_NYOLCADIK = [
  ...SUMMARY_HATODIK,
  `**Páros és páratlan egymást követő számok:** mindkettő $2$-esével lépked ($n, n+2, n+4$); a végén mindig ellenőrizd, hogy az eredmény tényleg páros/páratlan egész-e!`,
  `**Kétjegyű szám egy ismeretlennel:** ha a számjegyek $a$ és $b$, a szám értéke **$10a + b$** (felcserélve $10b + a$). Ha a számjegyek összege $S$, a másik jegy $S - x$.`,
  `**Törtrészek és a maradék (2.6 egyenletben):** nagyon más az *„egész $\\frac{1}{4}$-e”* ($\\frac{1}{4}x$) és a *„maradék $\\frac{1}{4}$-e”* ($\\frac{1}{4} \\cdot (x - \\dots)$)! A törtek eltüntetéséhez szorozz a közös nevezővel.`,
  `**Geometria egyenlettel:** téglalap kerülete $K = 2(a + b)$ (a félkerület $a + b = \\frac{K}{2}$!), háromszög belső szögeinek összege $180^\\circ$.`,
  `**7 pontos felvételi (10. feladat):** írd le szövegesen a jelölést (mértékegységgel!), az egyenletet, a rendezett lépéseket, a választ a kérdésre és az ellenőrzést.`,
];

/**
 * 4.7 Szöveges feladatok egyenlettel – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői pontosan idézik – módosításkor ott is igazítsd!
 */
export const szovegesEgyenlettelTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: HATODIK,
    body: `Az **1.6** altémában szakaszos ábrákkal és visszafelé következtetéssel, a **4.6**-ban pedig logikai következtetéssel oldottunk meg szöveges feladatokat. Amikor azonban egy feladatban már többszörösök, hozzáadások és összefüggések keverednek, a **4.4-ben** tanult **elsőfokú egyenlet** sokkal gyorsabb és biztosabb út: a szöveget lefordítjuk a matematika nyelvére, és gépies pontossággal megoldjuk.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos központi írásbeli **10. feladata** szinte minden évben egy **7 pontos, kifejtős szöveges feladat**, amelynél a felszólítás így szól: *„Írd le a számolás menetét!”*. Itt már nem elég a jó végeredmény kitalálása: pontot adnak a világos **jelölésre**, a helyes **egyenletre**, a hibátlan **megoldásra**, az **ellenőrzésre** és a **szöveges válaszra**. Ebben a leckében összekapcsoljuk az **1.6** szövegmodellezését, a **2.6** törtrészeit és a **4.4** egyenleteit.`,
  },

  // ── 0. Bevezető: mit jelent egyenlettel megoldani? (6. osztály) ──
  { type: 'section', title: 'Mit jelent egyenlettel megoldani egy szöveges feladatot?', levels: HATODIK },
  {
    type: 'text',
    levels: HATODIK,
    body: `A szöveges feladat egy **történet számokkal**: van benne egy vagy több mennyiség, amit nem ismerünk, és néhány mondat, ami elárulja, hogyan függnek össze. Egyenlettel úgy dolgozunk, mint egy tolmács: **mondatonként lefordítjuk** a történetet a matematika nyelvére. Amit nem ismerünk, annak nevet adunk ($x$), a többi mondatból kifejezések lesznek, és az a mondat, amelyik két dolgot **egyenlőnek** mond („ugyanannyi”, „összesen”, „kaptam”), adja az egyenlőségjelet.`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: <SentenceToEquation />,
    caption: 'Fordítás mondatonként: a „kaptam”, „összesen”, „ugyanannyi” szavakból lesz az egyenlőségjel. Ebből $3x = 36$, vagyis $x = 12$.',
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `**Miért működik?** Az $x$ egy valódi, csak még ismeretlen számot jelöl. Ha a szöveg minden mondata igaz erre a számra, akkor az egyenlet is igaz rá, hiszen az egyenlet csak a szöveg rövidített leírása. Az egyenlet megoldásakor a **mérlegelvet** használjuk (4.4): mindkét oldallal ugyanazt tesszük, így az egyensúly megmarad, és a végén ott áll, mennyi az $x$. Ez ugyanaz a gondolat, mint a visszafelé következtetés az 1.6-ban, csak rendezettebben leírva.`,
  },

  // ── 1. Az egyenletes modellezés 5 lépése ───────────────────
  { type: 'section', title: 'Az egyenletes modellezés 5 lépése' },
  {
    type: 'definition',
    term: 'Szöveges feladat modellezése egyenlettel',
    body: `Az egyenletes megoldás lényege, hogy a szövegben szereplő **ismeretlen mennyiségek közül egyet betűvel ($x$-szel) jelölünk**, a többit kifejezzük $x$ segítségével, majd a még fel nem használt összefüggésből felírunk egy egyenlőséget.`,
  },
  {
    type: 'figure',
    figure: <ModelingPipelineFlow />,
    caption: 'Az 5 biztos lépés: jelölés → kifejezések → egyenlet → megoldás → ellenőrzés az eredeti szöveg alapján.',
  },
  {
    type: 'text',
    body: `**Miért éppen ez az 5 lépés?** Mindegyik lépés egy kérdésre felel. *Mit nem tudok?* (jelölés) *Hogyan függ tőle a többi adat?* (kifejezések) *Melyik mondat mond ki egyenlőséget?* (egyenlet) *Mennyi az ismeretlen, és mit kérdeztek valójában?* (megoldás) *Igaz-e minden mondat a kapott számokra?* (ellenőrzés). Ha egy lépést kihagysz, az a hiba helye: a legtöbb rossz megoldásban vagy a kifejezés rossz, vagy a válasz nem a kérdésre felel.`,
  },
  {
    type: 'text',
    body: `**Híd az 1.6-os szakaszos ábrától az egyenletig:** amit korábban egy egyforma hosszúságú téglalappal (szakasszal) rajzoltunk le, az az egyenletben pontosan az **$x$**. A két módszer valójában ugyanazt a gondolatot írja le kétféle jelöléssel:`,
  },
  {
    type: 'figure',
    figure: <TapeToEquationDiagram />,
    caption: 'Peti megtakarítása $x$, Annáé ennek a kétszeresénél $6$-tal több ($2x + 6$), együtt $42$: egyenletük $x + 2x + 6 = 42$.',
  },
  {
    type: 'text',
    body: `**Szótár a szöveg lefordításához** (ügyelj a sorrendre kivonásnál és osztásnál!):

| Magyar kifejezés a szövegben | Matematikai alak | Mire vigyázz? |
|---|---|---|
| $a$-nál $5$-tel több | $a + 5$ | összeadás sorrendje felcserélhető |
| $a$-nál $5$-tel kevesebb | $a - 5$ | **nem** $5 - a$! |
| $a$ háromszorosa | $3a$ | szorzásjelet elhagyhatjuk |
| $a$ kétszeresénél $4$-gyel több | $2a + 4$ | előbb a szorzás, utána a $+4$ |
| $a$-hoz hozzáadott $4$ kétszerese | $2(a + 4)$ | itt kötelező a zárójel! |
| $a$ harmadrésze (harmada) | $\\frac{a}{3}$ | osztás $3$-mal |
| $a$ és $b$ különbsége ($a > b$) | $a - b$ | a nagyobból vonjuk ki a kisebbet |`,
  },
  {
    type: 'tip',
    title: 'Miért az eredeti szövegbe ellenőrizz vissza?',
    body: `Ha elrontottad az egyenlet felírását (például $x - 5$ helyett $5 - x$-et írtál), akkor a saját hibás egyenletedbe visszahelyettesítve *teljesülni fog* az egyenlőség, mégis rossz lesz a megoldás! Ezért **az 5. lépésben mindig a feladat magyar szövegét olvasd végig a kapott számokkal**, és nézd meg, minden mondat igaz-e rájuk.`,
  },

  // ── 1b. Mi legyen az x? Az adattáblázat ────────────────────
  { type: 'section', title: 'Mi legyen az x? Ismeretlen választása és adattáblázat' },
  {
    type: 'rule',
    title: 'Hogyan válaszd ki az x ismeretlent?',
    body: `Bármelyik mennyiséget választhatod $x$-nek, a végeredmény ugyanaz lesz. Három tanács mégis sok törtszámolástól megkímél:
- **A legkisebbet vagy az alapot válaszd $x$-nek!** Ha „Anna pénze háromszorosa Petiének”, akkor legyen **Peti pénze $x$**, így Anna pénze $3x$ (nem kell $\\frac{x}{3}$-mal számolnod).
- **Az alap az, akihez a többit hasonlítják.** Ha a szövegben „mint Peti”, „Petinél több” áll, akkor Peti az alap.
- **Mindig írd ki, mit jelöl, mértékegységgel!** Például: *„Legyen a kisebbik szám $x$”* vagy *„Legyen Peti életkora most $x$ év”*.`,
  },
  {
    type: 'figure',
    figure: <ChooseXCompare />,
    caption: 'Anna pénze háromszorosa Petiének, Bori pénze Annáénál $4$ forinttal több. Bal oldalon Peti az $x$: csupa egész kifejezés. Jobb oldalon Anna az $x$: Petinél megjelenik az $x : 3$.',
  },
  {
    type: 'text',
    body: `**Miért éppen a legkisebbet?** A nagyobb mennyiségeket a szöveg többnyire **szorzással és hozzáadással** kapja a kisebbből („háromszor annyi”, „$4$-gyel több”). Ha a kisebb az $x$, minden kifejezés szorzás és összeadás lesz, ezek egész együtthatókat adnak. Ha a nagyobbat választod, a kisebbet **osztással** kell visszaszámolnod, és máris tört kerül az egyenletbe. Az egyenlet így is megoldható, csak több a hibalehetőség.`,
  },
  {
    type: 'rule',
    title: 'Az adattáblázat: ki, mikor, mennyi?',
    body: `Ha a szövegben több szereplő vagy több időpont van, rajzolj **táblázatot**, mielőtt egyenletet írsz:
- a **sorokba** a szereplők (vagy a fajták) kerülnek;
- az **oszlopokba** az időpontok (most, később) vagy a mennyiségek (darab, ár, érték);
- a cellákba **csak $x$-szel kifejezett** adatok kerülnek, ismeretlen nem maradhat benne kérdőjellel.

Az egyenletet abból a mondatból írod fel, **amelyiket még nem használtál** a táblázat kitöltésére.`,
  },
  {
    type: 'figure',
    figure: (
      <ModelTable
        title="Most az apa 3-szor annyi idős, mint a fia. 6 év múlva együtt 68 évesek."
        headers={['Ki?', 'Most (év)', '6 év múlva (év)']}
        rows={[
          ['fiú', 'x', 'x + 6'],
          ['apa', '3x', '3x + 6'],
        ]}
        note="Még fel nem használt mondat: (x + 6) + (3x + 6) = 68"
      />
    ),
    caption: 'A „most” oszlopot a „háromszor annyi” mondat tölti ki, a „később” oszlopot a „$6$ év múlva”. Az egyenletet a harmadik mondat adja.',
  },
  {
    type: 'text',
    body: `**Miért segít a táblázat?** Mert minden adatnak **egy helyet** ad: nem keveredik össze a mostani és a későbbi életkor, és látszik, melyik mondatot használtad már fel. Egy mondatot vagy a táblázat kitöltésére használsz, vagy az egyenletre, kétszer nem. Ha egy mondatot kétszer használsz, az egyenleted $0 = 0$ lesz; ha egyet kihagysz, nem lesz egyenleted.`,
  },

  // ── 2. Összeg, különbség, többszörös és egymást követő számok ──
  { type: 'section', title: 'Összeg, különbség, többszörös és egymást követő számok' },
  {
    type: 'rule',
    title: 'Két vagy három mennyiség kapcsolata egy ismeretlennel',
    body: `- **Adott az összeg ($S$):** ha két szám összege $50$, és az egyik $x$, akkor a másik **$50 - x$**.
- **Adott a különbség ($d$):** ha az egyik szám $7$-tel nagyobb a másiknál, a kisebb $x$, a nagyobb **$x + 7$**.
- **Adott a többszörös és eltérés:** ha a második dobozban $3$-szor annyi golyó van, mint az elsőben, és még $4$, akkor az elsőben $x$, a másodikban **$3x + 4$** golyó van.
- **Átpakolásos feladat:** ha az $A$ polcról $6$ könyvet átteszünk a $B$ polcra, akkor $A$-n $6$-tal **kevesebb** ($A - 6$), $B$-n pedig $6$-tal **több** ($B + 6$) lesz, így a különbségük egyszerre $12$-vel változik!`,
  },
  {
    type: 'text',
    body: `**Miért $50 - x$ a másik?** Mert a két szám együtt $50$: ha az egyikük $x$, a másik annyi, amennyi az $x$-től még hiányzik az $50$-ig. Próbáld ki: ha $x = 20$, a másik $30$, és $20 + 30 = 50$. Ugyanígy, ha $24$ jegyből $x$ gyerekjegy, akkor a felnőttjegy $24 - x$.`,
  },
  {
    type: 'figure',
    figure: <TransferBalance />,
    caption: 'Átpakoláskor az egyik helyről elvett $6$ darab a másik helyhez adódik: $a - 6$ és $b + 6$.',
  },
  {
    type: 'text',
    body: `**Miért változik a különbség a kétszeresével?** Minden átrakott könyv **kétszer** számít: az egyik polcról elvesz egyet, a másikhoz hozzáad egyet. Ha $A$-n $12$-vel több könyv volt, $6$ könyv átrakása után a két polc egyenlő lesz. Egyenlettel: a „most egyenlő” mondatból $A - 6 = B + 6$ lesz.`,
  },
  {
    type: 'rule',
    title: 'Egymást követő egész számok',
    body: `Ha a feladat **egymást követő egész számokról** beszél, akkor minden szám pontosan $1$-gyel nagyobb az előzőnél:
- **Két egymást követő egész szám:** $n$ és $n + 1$.
- **Három egymást követő egész szám:** $n$, $n + 1$ és $n + 2$ (összegük $3n + 3$).
- **Négy egymást követő egész szám:** $n$, $n + 1$, $n + 2$, $n + 3$ (összegük $4n + 6$).

*Tipp:* három szám esetén néha a középsőt is érdemes $k$-nak választani ($k - 1$, $k$, $k + 1$), mert ekkor a $-1$ és $+1$ kiesik, az összeg egyszerűen $3k$ lesz!`,
  },
  {
    type: 'figure',
    figure: <ConsecutiveNumbersDiagram labels={['n', 'n + 1', 'n + 2']} totalText="Összeg: 3n + 3 = 57 → n = 18" />,
    caption: 'Három egymást követő egész szám összege $57$: $n + (n + 1) + (n + 2) = 57 \\implies 3n + 3 = 57 \\implies n = 18$, a számok $18, 19, 20$.',
  },
  {
    type: 'text',
    body: `**Miért $3n + 3$?** A három számban összesen **három** $n$ van, és a „ráadások” $0 + 1 + 2 = 3$-at tesznek ki. Ha a középsőt jelölöd $k$-val, a ráadások $-1$ és $+1$, ezek kioltják egymást, ezért az összeg $3k$. Így a középső szám mindig az összeg harmada: $57 : 3 = 19$.`,
  },
  {
    type: 'mistake',
    title: 'Megáll az x kiszámításánál, és nem válaszol a kérdésre',
    wrong: `„Három egymást követő egész szám összege $57$. Melyik a **legnagyobb**?” Diák megoldása: $3n + 3 = 57 \\implies n = 18$. Válasz: $18$.`,
    why: `Az $n = 18$ a **legkisebb** számot jelölte, a feladat viszont a **legnagyobbat** ($n + 2$) kérdezte!`,
    right: `A három szám $18, 19, 20$, tehát a legnagyobb szám a **$20$**.`,
  },

  // ── 2b. Részes feladatok szakaszos ábrával (6. osztály) ─────
  { type: 'section', title: 'Részes feladatok: szakaszos ábrából egyenlet', levels: HATODIK },
  {
    type: 'text',
    levels: HATODIK,
    body: `Részes feladatnak hívjuk, amikor több szereplő mennyiségét **egymáshoz hasonlítják** („kétszer annyi”, „$4$-gyel több”), és megadják az összeget. Ilyenkor először rajzold le a szakaszos ábrát (1.6), és csak utána írd fel az egyenletet. Például: *Lili, Máté és Zsófi együtt $64$ diót szedett. Máté kétszer annyit szedett, mint Lili, Zsófi pedig $4$-gyel többet, mint Lili.*`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: (
      <TapeDiagram
        unit={64}
        labelWidth={58}
        rows={[
          { label: 'Lili', segs: [{ w: 1, text: 'x' }] },
          { label: 'Máté', segs: [{ w: 1, text: 'x' }, { w: 1, text: 'x' }] },
          { label: 'Zsófi', segs: [{ w: 1, text: 'x' }, { w: 0.6, text: '4', tone: 'extra' }] },
        ]}
        total="64"
      />
    ),
    caption: 'Négy egyforma szakasz (négy $x$) és a $4$-es többlet adja a $64$-et: $x + 2x + (x + 4) = 64$, azaz $4x + 4 = 64$, $x = 15$. Lili $15$, Máté $30$, Zsófi $19$ diót szedett.',
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `**Miért annyi az $x$ szorzója, ahány szakasz van?** Minden egyforma szakasz ugyanazt az ismeretlen mennyiséget, $x$-et jelöli. Ha összeszámolod az ábrán a szakaszokat, megkapod, hány $x$ van együtt: itt $1 + 2 + 1 = 4$. A többletek (itt a $4$) külön darabok, ezek adják az egyenlet szám tagját. A szakaszos ábra és az egyenlet tehát **ugyanazt** mondja, az egyenlet csak rövidebb.`,
  },
  {
    type: 'mistake',
    levels: HATODIK,
    title: 'A „4-gyel több” kifejezést szorzásnak írja',
    wrong: `„Zsófi $4$-gyel többet szedett, mint Lili.” Diák felírása: Zsófi $= 4x$.`,
    why: `A **„-gyel több”** hozzáadást jelent, a **„-szor annyi”** szorzást. A $4x$ azt jelentené, hogy Zsófi **négyszer annyit** szedett.`,
    right: `Zsófi $= x + 4$. Az ábrán: egy $x$ hosszú szakasz és mellette egy rövid, $4$ hosszú darab.`,
  },

  // ── 2c. Kétféle dolog: darabszám és érték ───────────────────
  { type: 'section', title: 'Kétféle dolog: darabszám és érték' },
  {
    type: 'rule',
    title: 'Ha a darabszám összesen és az érték összesen adott',
    body: `Gyakori helyzet: kétféle jegy, érme vagy termék van, ismerjük a **darabszámok összegét** és a **teljes értéket**. Ilyenkor:
- az egyik fajta darabszáma $x$, a másiké **az összes darabszám mínusz $x$**;
- egy fajta értéke = **darabszám $\\cdot$ egységár**;
- az egyenlet: **az egyik fajta értéke + a másik fajta értéke = teljes érték.**`,
  },
  {
    type: 'figure',
    figure: (
      <ModelTable
        title="18 érme: 20 Ft-osok és 50 Ft-osok, összesen 540 Ft"
        headers={['Fajta', 'Darab', 'Egy darab (Ft)', 'Érték (Ft)']}
        rows={[
          ['20 Ft-os', 'x', '20', '20x'],
          ['50 Ft-os', '18 − x', '50', '50 · (18 − x)'],
        ]}
        colWidths={[96, 96, 108, 140]}
        note="Egyenlet: 20x + 50 · (18 − x) = 540"
      />
    ),
    caption: 'Megoldás: $20x + 900 - 50x = 540$, $900 - 30x = 540$, $30x = 360$, $x = 12$. Tehát $12$ darab $20$ forintos és $6$ darab $50$ forintos érme van.',
  },
  {
    type: 'text',
    body: `**Miért kell a zárójel az $50 \\cdot (18 - x)$-ben?** Mert **mind a** $18 - x$ darab érme $50$ forintot ér, nem csak az első tag. Zárójel nélkül $50 \\cdot 18 - x$ állna ott, ami csak egyetlen forintot vonna le érménként. **Miért jön ki ugyanaz, mint a cserés módszerrel (4.6)?** Ha mind a $18$ érme $50$ forintos volna, $900$ forint lenne; ez $360$-nal sok. Egy csere $30$ forinttal csökkenti az értéket, így $360 : 30 = 12$ cserére van szükség. Az egyenlet $900 - 30x = 540$ sora pontosan ezt a gondolatot írja le.`,
  },

  // ── 3. Életkoros feladatok egyenlettel ──────────────────────
  { type: 'section', title: 'Életkoros feladatok egyenlettel' },
  {
    type: 'rule',
    title: 'Az életkoros feladatok két főszabálya',
    body: `1. **Mindenki ugyanannyit öregszik (vagy fiatalodik):** ha most egy fiú $x$ éves, az apja pedig $3x$ éves, akkor **$6$ év múlva** a fiú $x + 6$, az apja pedig $3x + 6$ éves lesz. ($4$ évvel ezelőtt pedig $x - 4$ és $3x - 4$.)
2. **A korkülönbség állandó:** két ember életkorának különbsége az idő múlásával sosem változik!

**Gyors ellenőrzés:** ha $x$-re negatív szám, vagy az apa korára kisebb szám jön ki, mint a fiúéra, biztosan elrontottad az egyenletet.`,
  },
  {
    type: 'figure',
    figure: <AgeShiftTimeline />,
    caption: 'Az idő eltolásakor mindkét személy életkorához ugyanazt a $+6$ évet kell hozzáadni!',
  },
  {
    type: 'text',
    body: `**Miért adódik mindenkihez ugyanannyi?** Az idő mindenkinek ugyanúgy telik: $6$ év alatt a fiú is, az apa is pontosan $6$ évet öregszik. Ezért a „később” oszlop minden cellájában **$+6$** áll, a „régen” oszlopban pedig ugyanannyi **levonás**. A korkülönbség ezért nem változik: $(3x + 6) - (x + 6) = 2x$, ugyanannyi, mint most. Az arány viszont változik: aki most háromszor annyi idős, később már kevesebbszer lesz annyi idős.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**8. osztályos tipikus csavar:** a feladat nem a két életkor összegét adja meg a jövőben, hanem az **arányuk változását**. Például: *„Most az apa $4$-szer annyi idős, mint a fia, $8$ év múlva már csak $2{,}5$-szer annyi idős lesz.”* Ilyenkor a **jövőbeli** életkorokra írjuk fel az egyenletet: $4x + 8 = 2{,}5 \\cdot (x + 8)$. A zárójel azért kell, mert a fiú **egész** jövőbeli életkorát szorozzuk $2{,}5$-del. Megoldás: $4x + 8 = 2{,}5x + 20$, $1{,}5x = 12$, $x = 8$: a fiú most $8$, az apa $32$ éves, $8$ év múlva $16$ és $40$ évesek, és $40 = 2{,}5 \\cdot 16$.`,
  },
  {
    type: 'mistake',
    title: 'Csak az egyik ember életkorához adja hozzá az éveket',
    wrong: `„Az apa most $3x$, a fia $x$ éves. $5$ év múlva az apa kétszer olyan idős lesz, mint a fia.” Diák felírása: $3x + 5 = 2x$.`,
    why: `Öt év alatt **a fiú is** öregszik $5$ évet! A jobb oldalon a fiú $5$ év múlva mért korát ($x + 5$) kell $2$-vel megszorozni.`,
    right: `$3x + 5 = 2(x + 5)$, azaz $3x + 5 = 2x + 10 \\implies x = 5$. (Fiú most $5$, apa $15$; $5$ év múlva $10$ és $20$, valóban kétszerese!)`,
  },

  // ── 3b. Ellenőrzés a szövegben ─────────────────────────────
  { type: 'section', title: 'Ellenőrzés a szövegben, nem az egyenletben' },
  {
    type: 'rule',
    title: 'Így ellenőrizz',
    body: `- Írd fel **minden** szereplő kapott értékét (nem csak az $x$-et).
- Olvasd végig a feladat szövegét **mondatonként**, és minden mondatba írd be a számokat.
- Minden mondatnál számold ki, igaz-e (például „kétszeresénél $6$-tal kevesebb”: $2 \\cdot 14 - 6 = 22$ ✓).
- Nézd meg, **életszerű-e** az eredmény: darabszám, életkor egész és nem negatív; az apa idősebb a fiánál.
- Végül nézd meg, hogy a válaszod **arra a kérdésre** felel-e, amit feltettek.`,
  },
  {
    type: 'figure',
    figure: <CheckTextVsEquation />,
    caption: 'A helyes felírás Dóri matricáira $2x - 6$. Ebből $3x - 6 = 36$, $x = 14$: Bence $14$, Dóri $22$ matricát gyűjtött, és ez minden mondatot kielégít.',
  },
  {
    type: 'text',
    body: `**Miért nem elég az egyenletbe visszahelyettesíteni?** Az egyenlet megoldása után az $x$ **mindig** kielégíti a saját egyenletét, ha nem számoltál el. Ez csak azt ellenőrzi, hogy jól rendezted-e. Azt viszont nem, hogy **jól fordítottad-e le** a szöveget. A hibák nagy része a fordításnál születik ($+6$ a $-6$ helyett, hiányzó zárójel), ezt pedig csak az eredeti szöveg veszi észre. A kifejtős felvételi feladatoknál a **szövegbe** visszaolvasott ellenőrzés a teljes megoldás része.`,
  },

  // ── 4. Páros, páratlan és kétjegyű számok (8. osztály) ──────
  { type: 'section', title: 'Páros, páratlan és kétjegyű számok', levels: NYOLCADIK },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Egymást követő páros vagy páratlan számok',
    body: `Mind a páros számok ($2, 4, 6, 8, \\dots$), mind a páratlan számok ($1, 3, 5, 7, \\dots$) **$2$-esével nőnek**! Ezért a jelölésük ugyanaz:
- **Három egymást követő páros (vagy páratlan) szám:** $n$, $n + 2$, $n + 4$.

**Nagyon fontos ellenőrzés:** attól, hogy $n$-et írtál, az egyenlet még adhat páratlan megoldást akkor is, ha páros számokat kerestél! Ezért a végén ellenőrizni kell:
- ha **páros** számokat keresünk, az $n$-nek **páros egésznek** kell kijönnie;
- ha **páratlan** számokat keresünk, az $n$-nek **páratlan egésznek** kell kijönnie! (Ha pl. tört vagy rossz paritású szám jön ki, a feladatnak nincs megoldása.)`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Miért $n + 2$ és nem $n + 1$?** Két szomszédos páros szám között mindig ott van egy páratlan (a $14$ és a $16$ között a $15$), ezért a következő páros szám **kettővel** nagyobb. A páratlanoknál ugyanígy. Az egyenlet viszont nem tudja, hogy párosat kerestél: ezt az információt csak te viszed bele, ezért a végén neked kell ellenőrizned.`,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Kétjegyű szám felírása egy ismeretlennel: 10a + b',
    body: `Ha egy kétjegyű szám tízes számjegye $a$ ($1 \\le a \\le 9$), egyes számjegye $b$ ($0 \\le b \\le 9$), akkor a szám valódi értéke a helyiérték miatt:

$$
\\overline{ab} = 10a + b
$$

Ha a két számjegyet **felcseréljük**, az új szám értéke **$10b + a$**.

**Hogyan oldjuk meg egyetlen ismeretlennel ($x$-szel)?**
- Ha megadják a számjegyek összegét (pl. $a + b = 9$): legyen a tízes jegy $x$, ekkor az egyes jegy **$9 - x$**. Az eredeti szám $10x + (9 - x) = 9x + 9$, a felcserélt szám pedig $10(9 - x) + x = 90 - 9x$.
- Ha megadják a számjegyek különbségét (pl. az egyes jegy $3$-mal nagyobb a tízesnél): legyen a tízes jegy $x$, az egyes jegy **$x + 3$**, így a szám $10x + (x + 3) = 11x + 3$.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <PlaceValueDigits />,
    caption: 'Ha a számjegyek összege $9$, a tízes jegy $x$, az egyes jegy $9 - x$. A szám értéke $10x + (9 - x) = 9x + 9$.',
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Miért $10a + b$?** A tízesek helyén álló számjegy **tízeseket** számol: a $47$-ben a $4$ négy tízest, azaz $40$-et ér, a $7$ pedig hét egyest. Ezért a szám $10 \\cdot 4 + 7$. Felcseréléskor a jegyek helyet cserélnek, így az új szám $10 \\cdot 7 + 4 = 74$. Érdekesség: a szám és a felcseréltje különbsége mindig $9$-cel osztható, mert $(10a + b) - (10b + a) = 9a - 9b = 9(a - b)$.`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'A kétjegyű számot szorzatként vagy összeadás nélkül írja fel',
    wrong: `„A tízes jegy $x$, az egyes jegy $x + 2$, tehát a szám $x + (x + 2)$ vagy $x(x + 2)$.”`,
    why: `A tízes helyiértéken álló $x$ értéke nem $x$, hanem **$10x$**! Például a $35$ nem $3 + 5 = 8$ és nem $3 \\cdot 5 = 15$, hanem $10 \\cdot 3 + 5 = 35$.`,
    right: `A kétjegyű szám értéke: $10x + (x + 2) = 11x + 2$.`,
  },

  // ── 5. Törtrészek és a maradék egyenletben (8. osztály) ─────
  { type: 'section', title: 'Törtrészek és a maradék egyenletben', levels: NYOLCADIK },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A **2.6** altémában törtrészekből következtettünk vissza az egészre. A 8. osztályos felvételin gyakran szerepel olyan feladat, ahol **több lépésben költünk el vagy teszünk meg egy mennyiséget**, ráadásul konstans összegek (pl. „és még $400\\text{ Ft}$-ot”) is keverednek a törtrészekkel. Ilyenkor az **egyenlet** a legtisztább eszköz.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <RemainderEquationBar />,
    caption: 'Példa: az út $\\frac{1}{3}$-a után $\\frac{2}{3}x$ marad; ennek a $\\frac{3}{4}$-e után még $6\\text{ km}$ van hátra.',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Az egész törtrésze vs. a maradék törtrésze',
    body: `Mindig figyeld, **minek** vesszük a törtrészét! Legyen a teljes mennyiség $x$:
- **Ha mindkét rész az egészre vonatkozik** (*„az út $\\frac{1}{3}$-át, majd az út $\\frac{1}{4}$-ét tette meg”*):
  $$
  \\frac{1}{3}x + \\frac{1}{4}x + \\text{maradék} = x
  $$
- **Ha a második rész a MARADÉKRA vonatkozik** (*„az út $\\frac{1}{3}$-át, majd a maradék $\\frac{3}{4}$-ét tette meg, és még $6\\text{ km}$ maradt”*):
  1. Első rész: $\\frac{1}{3}x$.
  2. Maradék az 1. rész után: $x - \\frac{1}{3}x = \\frac{2}{3}x$.
  3. Második rész (a maradék $\\frac{3}{4}$-e): $\\frac{3}{4} \\cdot \\frac{2}{3}x = \\frac{1}{2}x$.
  4. Egyenlet a teljes útra: $\\frac{1}{3}x + \\frac{1}{2}x + 6 = x$.
  5. Szorozzunk a közös nevezővel ($6$-tal): $2x + 3x + 36 = 6x \\implies 5x + 36 = 6x \\implies x = 36\\text{ km}$.`,
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Gyors ellenőrző séma a maradékos feladatokhoz',
    body: `Ha egyenletben dolgozol a maradékkal, két azonosan helyes egyenletet is felírhatsz:
- **Részek összege = Egész:** $(\\text{1. rész}) + (\\text{2. rész}) + (\\text{végső maradék}) = x$.
- **Ami megmaradt = Végső maradék:** ha a maradékból elvetted a $\\frac{3}{4}$-ét, akkor a maradéknak pontosan az **$\\frac{1}{4}$-e** maradt meg: $\\frac{1}{4} \\cdot \\left(\\frac{2}{3}x\\right) = 6 \\implies \\frac{1}{6}x = 6 \\implies x = 36$. Mindkettő ugyanoda vezet!`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Miért szabad a közös nevezővel szorozni?** A mérlegelv szerint az egyenlet mindkét oldalát ugyanazzal a (nem nulla) számmal szorozhatjuk, az egyensúly megmarad. Ha $6$-tal szorzunk, minden tag hatszorosa lesz: $\\frac{1}{3}x$-ből $2x$, $\\frac{1}{2}x$-ből $3x$, a $6$-ból $36$, az $x$-ből $6x$. A törtek eltűnnek, a megoldás nem változik. Vigyázz: **minden** tagot szorozni kell, a tört nélkülieket is!`,
  },

  // ── 6. Geometriai feladatok és a 7 pontos leírás (8. osztály) ──
  { type: 'section', title: 'Geometriai feladatok és a 7 pontos leírás', levels: NYOLCADIK },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Gyakori geometriai kapcsolatok az egyenletben',
    body: `- **Téglalap kerülete:** ha az oldalak $a$ és $b$, akkor $K = 2(a + b)$, vagyis két szomszédos oldal összege a **félkerület**: $a + b = \\frac{K}{2}$! (Nagyon gyakori hiba, hogy a $2$-es szorzót elfelejtik.)
- **Háromszög szögei:** a három belső szög összege mindig **$180^\\circ$** ($\\alpha + \\beta + \\gamma = 180^\\circ$).
- **Egyenlő szárú háromszög:** az alapon fekvő két szög egyenlő, és a két szár hossza is egyenlő ($a + 2b = K$).`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <RectangleHalfPerimeter />,
    caption: 'A rövidebb oldal $x$, a hosszabb a háromszorosánál $5$-tel kevesebb. Ha a kerület $54\\text{ cm}$, a félkerület $27\\text{ cm}$: $x + (3x - 5) = 27$.',
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Miért a félkerület?** A téglalapot körbejárva két hosszabb és két rövidebb oldalon megyünk végig, ezért $K = 2(a + b)$. Egy szomszédos oldalpár (az ábrán a piros út) éppen a kerület fele. Ha az egyenletbe $a + b = K$-t írsz, minden oldalt fele akkorára kapsz.`,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Így szerezd meg mind a 7 pontot a 10. feladatnál!',
    body: `A központi felvételi javítási útmutatója az *„Írd le a számolás menetét!”* feladatoknál ezekre ad részpontokat:
1. **Jelölés ($1$ pont):** írd le magyar mondattal és mértékegységgel, mit jelöl $x$, és fejezd ki $x$-szel a többi adatot is (vagy készíts tiszta táblázatot).
2. **Egyenlet felírása ($1$–$2$ pont):** a szöveg utolsó feltételéből írd fel az egyenletet (egyértelműen látszódjon, honnan jött).
3. **Az egyenlet megoldása ($2$ pont):** látszódjanak a rendezési lépések (zárójelfelbontás, összevonás, mérlegelv), ne csak odaugorj a végeredményhez!
4. **A kért mennyiségek kiszámítása ($1$ pont):** ha nem csak $x$-et kérdeztek, számold ki a ténylegesen kért adatokat is!
5. **Szöveges válasz és ellenőrzés ($1$ pont):** írj rövid válaszmondatot mértékegységgel, és pár szóval ellenőrizd vissza a szövegbe.`,
  },

  // ── Összefoglalás ──────────────────────────────────────────
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés ───────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Bence $x$ matricát gyűjtött, Dóri viszont $4$-gyel kevesebbet, mint Bence kétszerese. Melyik kifejezés adja meg Dóri matricáinak számát?`,
        options: ['$2x - 4$', '$4 - 2x$', '$2(x - 4)$'],
        correct: 0,
        feedback: `Bence kétszerese $2x$, ennél $4$-gyel kevesebb a $2x - 4$. A $2(x - 4)$ azt jelentené, hogy a $4$-gyel csökkentett szám kétszerese.`,
      },
      {
        question: `Három egymást követő egész szám összege $45$. Mekkora a **legnagyobb** szám?`,
        options: ['$14$', '$15$', '$16$'],
        correct: 2,
        feedback: `$n + (n + 1) + (n + 2) = 45 \\implies 3n + 3 = 45 \\implies 3n = 42 \\implies n = 14$. A három szám $14, 15, 16$, így a legnagyobb a $16$.`,
      },
      {
        question: `Anya most $3x$, lánya $x$ éves. Hány évesek lesznek **együtt** $7$ év múlva?`,
        options: ['$4x + 7$', '$4x + 14$', '$3x + 7$'],
        correct: 1,
        feedback: `$7$ év múlva **mindketten** $7$ évvel idősebbek lesznek: $(3x + 7) + (x + 7) = 4x + 14$.`,
      },
      {
        question: `Egy szám $3$-szorosa és $5$ összege ugyanannyi, mint a szám $5$-szöröséből kivont $7$. Melyik egyenlet írja le ezt?`,
        levels: HATODIK,
        options: ['$3x + 5 = 5x - 7$', '$3(x + 5) = 5x - 7$', '$3x + 5 = 7 - 5x$'],
        correct: 0,
        feedback: `A bal oldal „$3$-szorosa és $5$ összege” $= 3x + 5$, a jobb oldal „$5$-szöröséből kivont $7$” $= 5x - 7$.`,
      },
      {
        question: `Egy osztálykiránduláson $26$ diák vett jegyet: $x$ diák $900$ forintos, a többiek $1200$ forintos jegyet. Melyik kifejezés adja meg a $1200$ forintos jegyek **árát összesen**?`,
        levels: HATODIK,
        options: ['$1200 \\cdot (26 - x)$', '$1200 \\cdot 26 - x$', '$1200x$'],
        correct: 0,
        feedback: `A $1200$ forintos jegyből $26 - x$ darab van, és **mindegyik** $1200$ forintba kerül, ezért kell a zárójel: $1200 \\cdot (26 - x)$.`,
      },
      {
        question: `Kata így oldotta meg: „Peti matricái $x$, Annáé $2x + 6$, együtt $42$, tehát $x = 12$.” Hogyan ellenőrizze a legbiztosabban?`,
        options: [
          'Beírja a $12$-t az $x + 2x + 6 = 42$ egyenletbe.',
          'Kiszámolja Anna matricáit ($30$), és a szöveg minden mondatát megnézi ezekkel a számokkal.',
          'Megnézi, hogy a $12$ egész szám-e.',
        ],
        correct: 1,
        feedback: `A saját egyenletbe helyettesítés csak a számolást ellenőrzi, a felírást nem. A szöveg mondatai ($12$ kétszerese $24$, plusz $6$ az $30$; $12 + 30 = 42$) a fordítást is ellenőrzik.`,
      },
      {
        question: `Egy kétjegyű szám tízes számjegye $x$, egyes számjegye pedig $8 - x$. Mennyi a szám értéke?`,
        levels: NYOLCADIK,
        options: ['$x + (8 - x) = 8$', '$10x + (8 - x) = 9x + 8$', '$10(8 - x) + x = 80 - 9x$'],
        correct: 1,
        feedback: `A tízes jegy $x$, tehát helyiértéke $10x$, ehhez adjuk az egyes jegyet ($8 - x$): $10x + 8 - x = 9x + 8$.`,
      },
      {
        question: `Péter elköltötte a pénze $\\frac{1}{4}$-ét, majd a **maradék** $\\frac{1}{3}$-át. A teljes $x$ pénzének hányadrészét költötte el a második alkalommal?`,
        levels: NYOLCADIK,
        options: ['$\\frac{1}{12}x$', '$\\frac{1}{3}x$', '$\\frac{1}{4}x$'],
        correct: 2,
        feedback: `Az $\\frac{1}{4}x$ elköltése után $\\frac{3}{4}x$ maradt. Ennek a $\\frac{1}{3}$-a: $\\frac{1}{3} \\cdot \\frac{3}{4}x = \\frac{1}{4}x$.`,
      },
      {
        question: `Egy téglalap hosszabbik oldala $4\\text{ cm}$-rel több a rövidebbik $x$ oldal kétszeresénél, kerülete $44\\text{ cm}$. Melyik egyenlet helyes?`,
        levels: NYOLCADIK,
        options: ['$x + 2x + 4 = 44$', '$2(x + 2x + 4) = 44$', '$x \\cdot (2x + 4) = 44$'],
        correct: 1,
        feedback: `A kerület a két szomszédos oldal összegének a **kétszerese**: $K = 2(a + b) = 2(x + 2x + 4) = 44$.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön, hogyan épül fel egy 5 pontos és egy 7 pontos felvételi feladat megoldása lépésről lépésre!`,
  },
];
