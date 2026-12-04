import type { ExamType, LessonBlock } from '../../../types';
import {
  AgeTimelineShift,
  CoinExchangeDiagram,
  ShoppingBudgetBar,
  ShoppingComparisonCard,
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
  `**Életkor-különbség:** két ember életkorának **különbsége soha nem változik**! Ha 5 év múlva mindkettőtök életkorát kérdezik, **mindkettőhöz** hozzá kell adni 5-öt.`,
  `**Szöveges ellenőrzés:** a végeredményt mindig ellenőrizd vissza a **szöveg minden feltételébe** (ahogy az 1.6-os leckében tanultad)!`,
];

const SUMMARY_HATODIK = [
  `**Több tétel és egységár:** írd fel áttekinthetően, melyik áruból hány darab van; az ismert tételek árát vond le az összegből, majd oszd el a darabszámmal.`,
  `**Egységnyi mennyiségre következtetés:** ha pl. $5$ csomag füzet árát tudod, előbb számold ki **$1$ csomag** árát (osztás), majd szorozd meg a keresett darabszámmal!`,
  `**Életkorok eltolása:** $k$ év múlva **minden szereplő** $k$ évvel idősebb lesz (két ember életkorának összege tehát **$2k$-val nő**!), a **korkülönbségük viszont állandó marad**.`,
  `**Pénzváltás (tallér–peták) és csere:** ha kétféle érme összes darabszámát és összértékét ismered, tételezd fel, hogy **mind a kisebb (vagy nagyobb) címletű**, majd a különbözetből számold ki, hányat kell „kicserélni”.`,
  `**Kapcsolat az 1.6-tal és a 4.7-tel:** ha gyorsan látszik a különbség vagy a csere, következtess; ha bonyolultabb arány vagy sok áttétel van, jól jön az **egyenlet** (4.7).`,
];

const SUMMARY_NYOLCADIK = [
  `**Két vásárlás összehasonlítása:** rendezd táblázatba a két blokkot! Ha valamelyik áruból ugyanannyi van mindkét sorban (vagy felszorzással egyenlővé tehető), a sorok **különbségéből** azonnal kiesik az egyik ismeretlen.`,
  `**Egységár és csere-módszer:** kétféle érme/jegy feladatánál a „tételezzük fel, hogy mind egyforma” trükk gyakran feleannyi idő alatt ad eredményt, mint egy kétismeretlenes egyenletrendszer.`,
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
    levels: NEGYEDIK,
  },
  {
    type: 'rule',
    title: 'A maradék jelentése vásárlásnál',
    levels: NEGYEDIK,
    body: `A 4. osztályos felvételi egyik klasszikus kérdése: *„Peti zsebében $1750\\text{ Ft}$ van. Egy matrica $240\\text{ Ft}$-ba kerül. **Legfeljebb hány matricát** tud venni, és mennyi pénze marad?”*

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
    levels: NEGYEDIK,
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
    levels: NEGYEDIK,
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
    levels: NEGYEDIK,
    body: `**Összeg és különbség ismeretében (szakaszos ábra, 1.6):**
Ha például két testvér életkorának összege $22$ év, és a báty $4$ évvel idősebb az öcsnél:
- Vond le a $4$ év „többletet” az összegből: $22 - 4 = 18$ év.
- Ez a $18$ év két egyenlő rész (kétszer az öcs életkora), tehát az öcs $18 : 2 = \\mathbf{9}$ éves, a báty pedig $9 + 4 = \\mathbf{13}$ éves.
- *Ellenőrzés:* $9 + 13 = 22$, és $13 - 9 = 4$. ✓`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `**Szorzat (aránypár) + eltolás egyenlet nélkül:**
Ha azt tudjuk, hogy *„Most Anya és Gergő életkorának összege $46$ év. Hány év múlva lesz az életkoruk összege $60$ év?”*:
- Az összeg növekedése: $60 - 46 = 14$ év.
- Mivel **mindketten** ugyanannyit öregednek, fejenként $14 : 2 = \\mathbf{7}$ év múlva következik be!

És ha a korkülönbség mellett arány is van (*„Apa $28$ évvel idősebb a fiánál. Mikor lesz Apa pontosan $3$-szor annyi idős, mint a fia?”*):
- A korkülönbség akkor is **$28$ év** lesz!
- Ha Apa $3$ rész, a fia $1$ rész, akkor a különbség $3 - 1 = \\mathbf{2}$ rész, ami pontosan $28$ év!
- Tehát $1$ rész (a fiú kora akkor) $28 : 2 = \\mathbf{14}$ év, Apa pedig $3 \\cdot 14 = \\mathbf{42}$ év lesz!`,
  },
  {
    type: 'mistake',
    title: 'Csak az egyik szereplőhöz adja hozzá az eltelt éveket',
    wrong: `„Bence és Kata életkorának összege most $21$ év. $4$ év múlva az összegük $21 + 4 = 25$ év lesz.”`,
    why: `$4$ év alatt **Bence is** $4$ évet öregszik, és **Kata is** $4$ évet öregszik!`,
    right: `Kettőjük életkorának összege $4$ év múlva $21 + 4 + 4 = 21 + 2 \\cdot 4 = \\mathbf{29}$ év lesz.`,
  },

  // ── 5. Egységnyi mennyiségre következtetés (6. és 8. osztály) ─
  {
    type: 'section',
    title: 'Egységnyi mennyiségre következtetés',
    levels: FELSO,
  },
  {
    type: 'rule',
    title: 'Következtetés 1 egységre (majd a keresett mennyiségre)',
    levels: FELSO,
    body: `Sok szöveges feladatban néhány egyforma dolog árát, tömegét vagy idejét adják meg, és egy **másik darabszámra** kérdeznek rá (például $6$ füzet $1680\\text{ Ft}$, mennyibe kerül $9$ ugyanolyan füzet?).

**Kétlépéses módszer:**
1. **Számold ki 1 egység árát/értékét** osztással: $1680 : 6 = 280\\text{ Ft/db}$.
2. **Szorozd meg** a keresett darabszámmal: $9 \\cdot 280 = \\mathbf{2520\\text{ Ft}}$.

*Haladó gyorsítás (aranyos csere):* ha nem osztható szépen az egységre, keresd a két darabszám **közös osztóját** (LNKO, lásd 3.8)! Például $6$ doboz $1500\\text{ Ft}$, mennyi $9$ doboz? Mindkettő osztható $3$-mal: $3$ doboz ára a fele, $750\\text{ Ft}$, így $9$ doboz ($3 \\cdot 3$ doboz) ára $3 \\cdot 750 = 2250\\text{ Ft}$.`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `**Kombinált árak egységre hozása:**
Ha $2$ csomag keksz és $1$ üveg üdítő együtt $1350\\text{ Ft}$, és tudod, hogy az üdítő $150\\text{ Ft}$-tal drágább egy csomag keksznél:
- Képzeld el, hogy az üdítő **helyett** is kekszet veszel — akkor $150\\text{ Ft}$-tal **kevesebbet** kell fizetni!
- Így $3$ csomag keksz ára $1350 - 150 = 1200\\text{ Ft}$, tehát $1$ csomag keksz $1200 : 3 = \\mathbf{400\\text{ Ft}}$, az üdítő pedig $400 + 150 = \\mathbf{550\\text{ Ft}}$.`,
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
    body: `**Közvetlen átváltásos pénzváltási lánc:**
Előfordul az is, hogy több képzeletbeli pénznem között adnak meg váltási arányokat, például:
*$1\\text{ tallér} = 4\\text{ garas}$, és $1\\text{ garas} = 5\\text{ peták}$. Hány petákot ér $3\\text{ tallér}$ és $2\\text{ garas}$?*
Ilyenkor mindig **válts át mindent a legkisebb egységre** (itt petákra):
- $1\\text{ tallér} = 4 \\cdot 5 = 20\\text{ peták}$,
- így $3\\text{ tallér} + 2\\text{ garas} = 3 \\cdot 20 + 2 \\cdot 5 = 60 + 10 = \\mathbf{70\\text{ peták}}$.`,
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
