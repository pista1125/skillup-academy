import type { ExamType, LessonBlock } from '../../../types';
import {
  DirectProportionArrows,
  InverseProportionArrows,
  InverseProportionBlocks,
  ProportionGraphCompare,
  ProportionTableCard,
  WorkStageTimeline,
} from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

const SUMMARY_NEGYEDIK = [
  `**Egyenes arányosság:** két mennyiség akkor egyenesen arányos, ha **kétszer, háromszor** annyi az egyikből pontosan **kétszer, háromszor** annyi a másikból is (és a $0$-hoz $0$ tartozik).`,
  `**Egységre következtetés (2 lépés):** először számold ki **$1$ darab / $1\\text{ kg}$** értékét (osztással), majd szorozd meg a keresett mennyiséggel!`,
  `**Közvetlen szorzás és közös osztós gyorsítás:** ha a keresett mennyiség pontos többszöröse az adottnak ($3 \\to 6$), elég egyetlen szorzás ($\\cdot 2$); ha van közös osztójuk ($6 \\to 9$), elég arra lemenni ($6 \\to 3 \\to 9$)!`,
  `**Mikor NEM arányos?** Ha **fix alapdíj** van (pl. belépőjegy + óradíj), vagy két dolog **különbsége** állandó (pl. életkor-különbség), vagy a növekedés nem szabályos (pl. cipőméret, négyzet területe).`,
  `**Ellenőrzés:** mindig tedd fel a józanész-próbát (*„Többet vettem → többet fizetek?”*) és ellenőrizd a mértékegységeket!`,
];

const SUMMARY_HATODIK = [
  `**Egyenes arányosság:** ugyanannyiszorosára nő vagy csökken mindkét mennyiség ($\\text{nyilak egy irányba mutatnak: } \\cdot k \\text{ és } \\cdot k$). Példák: ár és tömeg, megtett út állandó sebességgel és idő, pénzváltás.`,
  `**Fordított arányosság:** ha az egyik mennyiség **$k$-szorosára nő**, a másik a **$k$-ad részére csökken** ($\\text{nyilak ellentétesek: } \\cdot k \\text{ és } : k$). Példák: munkások száma és a munkaidő, csapok száma és a megtelt idő, sebesség és menetidő állandó úton.`,
  `**Egységre következtetés mindkét típusnál:** egyenesnél az **1 egység** értékét számoljuk ki osztással; fordítottnál az **1 munkás / 1 csap** idejét kapjuk meg **szorzással** (összes munkamennyiség)!`,
  `**Csapdák kiszűrése:** mindig ellenőrizd a józan ésszel: *„Ha többen dolgoznak, gyorsabban végeznek vagy lassabban?”* Vigyázz a fix díjakra és az állandó idejű (pl. száradás) csapdákra!`,
];

const SUMMARY_NYOLCADIK = [
  `**Egyenes arányosság képlete és grafikonja:** a két mennyiség **hányadosa állandó** ($\\frac{y}{x} = k$, azaz $y = k \\cdot x$). Grafikonja az **origón $(0; 0)$ átmenő egyenes**.`,
  `**Fordított arányosság képlete és grafikonja:** a két mennyiség **szorzata állandó** ($x \\cdot y = k$, azaz $y = \\frac{k}{x}$). Grafikonja csökkenő **hiperbola-ív**, amely nem éri el a tengelyeket.`,
  `**Nem arányos lineáris kapcsolat:** ha $y = a \\cdot x + b$ alakú ($b \\neq 0$, például fix alapdíj $+$ percdíj), a grafikon egyenes ugyan, de **nem megy át az origón**, így **nem** egyenes arányosság!`,
  `**Hármasszabály és összetett munkafeladatok:** változó létszámnál vond le a **már elvégzett munkát** ($\\text{munkás} \\cdot \\text{nap}$), és a **maradék munkára** számolj az új létszámmal! Kétszeres arányosságnál (gép + idő → darabszám) lépésenként csak egyetlen mennyiséget változtass!`,
];

/**
 * 5.1 Egyenes és fordított arányosság – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const aranyossagTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `A mindennapi életben és a 4. osztályos felvételin is rengetegszer találkozol ilyen kérdésekkel: *„Ha $3\\text{ kg}$ alma $600\\text{ Ft}$, mennyibe kerül $5\\text{ kg}$ alma?”* vagy *„Ha $2$ csomagban $16$ matrica van, hány matrica van $5$ csomagban?”* Ebben a leckében megtanulod az **egyenes arányosság** fogalmát, az **egységre következtetés** és a **gyorsítások** biztos lépéseit, és azt is, hogyan vedd észre, ha két dolog **nem** arányos egymással!`,
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `A 6. osztályos felvételin az arányos következtetés (például a 4.6-os leckében megismert egységre következtetés továbbfejlesztése) már két irányba ágazik. Meg kell különböztetned egymástól az **egyenes arányosságot** („több áru → több pénz”) és a **fordított arányosságot** („több munkás → kevesebb nap”). Emellett ki kell szűrnöd azokat a csapdás eseteket is, amikor egy összefüggés látszólag arányos, valójában viszont **nem** az!`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin az arányosság a **százalékszámítás**, a **méretarány**, a **mozgásos feladatok** és a **függvénygrafikonok** alapja. Ebben a leckében a józan következtetés mellett bevezetjük az **állandó hányados** ($\\frac{y}{x} = k$) és az **állandó szorzat** ($x \\cdot y = k$) pontos ismérvét, összehasonlítjuk a **grafikonokat**, és begyakoroljuk a **hármasszabályt** meg az **összetett, változó létszámú munkafeladatokat**.`,
  },

  // ── 1. Az egyenes arányosság lényege (Minden szint) ─────────
  { type: 'section', title: 'Az egyenes arányosság lényege' },
  {
    type: 'definition',
    term: 'Egyenes arányosság',
    body: `Két mennyiség akkor **egyenesen arányos** egymással, ha:
- ahányszor **több** az egyikből, pontosan ugyanannyiszor **több** a másikból is (kétszer annyi → kétszer annyi; háromszor annyi → háromszor annyi),
- ahányszor **kevesebb** az egyikből, pontosan ugyanannyiszor **kevesebb** a másikból is (feleannyi → feleannyi),
- és ha az egyik $0$, akkor a másik is **$0$** (például $0\\text{ kg}$ alma $0\\text{ Ft}$-ba kerül).`,
  },
  {
    type: 'text',
    body: `Nézzünk néhány klasszikus, mindennapi példát az egyenes arányosságra:
- **Vásárlás egységáron:** $1$ füzet ára mindig ugyanannyi — ha $2$-szer több füzetet veszel, $2$-szer annyit fizetsz.
- **Csomagolás egyforma dobozokba:** ha minden dobozban ugyanannyi ceruza van, akkor $3$-szor annyi dobozban $3$-szor annyi ceruza van.
- **Egyenletes haladás (állandó sebességgel):** ha egy kerékpáros minden órában $15\\text{ km}$-t tesz meg, akkor $4$ óra alatt $4 \\cdot 15 = 60\\text{ km}$-t halad.
- **Receptek és adagok:** ha kétszer annyi palacsintát sütsz, minden hozzávalóból (liszt, tej, tojás) kétszer annyi kell.`,
  },
  {
    type: 'figure',
    figure: (
      <ProportionTableCard
        title="Arányossági táblázat (1 füzet = 250 Ft)"
        row1Header="Füzet (db)"
        row2Header="Ár (Ft)"
        badgeText="Egyenes arány"
        badgeTone="emerald"
        cols={[
          { top: '1', bottom: '250' },
          { top: '2', bottom: '500' },
          { top: '4', bottom: '1000' },
          { top: '7', bottom: '1750' },
        ]}
        footer="Minden oszlopban az ár pontosan 250-szerese a darabszámnak."
      />
    ),
    caption: 'Táblázatban egyenes arányosságnál minden oszlop ugyanazzal a szorzóval keletkezik: kétszer annyi füzet pontosan kétszer annyiba kerül.',
  },
  {
    type: 'tip',
    title: 'A „duplázási próba” — így ellenőrizd egy másodperc alatt!',
    body: `Mindig tedd fel a kérdést fejben: *„Ha az első mennyiséget **kétszeresére** növelem, a második is pontosan a **kétszeresére** nő?”*
- $3\\text{ liter}$ tej $\\to 6\\text{ liter}$ tej: az ár is a duplájára nő? **Igen!** (Egyenes arányos.)
- Egy $10$ éves gyerek cipőmérete $36$-os $\\to$ ha $20$ éves lesz, a cipőmérete $72$-es lesz? **Dehogy!** (Nem arányos.)`,
  },

  // ── 2. Egységre következtetés és a nyilas táblázat (Minden szint) ─
  { type: 'section', title: 'Egységre következtetés és a nyilas táblázat' },
  {
    type: 'rule',
    title: 'Az egységre következtetés két biztos lépése',
    body: `Mit tegyünk, ha például azt tudjuk, hogy **$3\\text{ kg}$ alma $600\\text{ Ft}$**, és arra vagyunk kíváncsiak, mennyibe kerül **$5\\text{ kg}$ alma**? Mivel az $5$ nem többszöröse a $3$-nak, először „lemegyünk” **$1$ egységre**!

1. **1. lépés — Egységre osztás:** számold ki, mennyibe kerül **$1\\text{ kg}$** alma:
   $$
   600 : 3 = 200\\text{ Ft}.
   $$
2. **2. lépés — Felszorzás a keresett mennyiségre:** szorozd meg az $1\\text{ kg}$ árát $5$-tel:
   $$
   200 \\cdot 5 = \\mathbf{1000\\text{ Ft}}.
   $$

*Visszafelé feltett kérdésnél* (*„Hány kg almát kapunk $1400\\text{ Ft}$-ért?”*) az $1$ egység értékével ($200\\text{ Ft}$) **osztunk**: $1400 : 200 = \\mathbf{7\\text{ kg}}$.`,
  },
  {
    type: 'figure',
    figure: (
      <DirectProportionArrows
        topLeft="3 kg alma"
        topRight="600 Ft"
        midLeft="1 kg alma"
        midRight="200 Ft"
        botLeft="5 kg alma"
        botRight="1000 Ft"
        op1Left=": 3"
        op1Right=": 3"
        op2Left="· 5"
        op2Right="· 5"
        footer="Mindkét oldalon pontosan ugyanazzal a számmal osztunk és szorzunk!"
      />
    ),
    caption: 'A nyilas következtetés egyenes arányosságnál: mindkét oszlopon ugyanazt a műveletet végezzük el.',
  },
  {
    type: 'mistake',
    title: 'Szorzás helyett összeadással ugrik a következő értékre',
    wrong: `„Ha $3\\text{ kg}$ körte $900\\text{ Ft}$, akkor $5\\text{ kg}$ körte $900 + 2 = 902\\text{ Ft}$ (vagy mert $+2\\text{ kg}$ került hozzá, $+200\\text{ Ft}$).”`,
    why: `Az arányosságban a mennyiségek **szorzással és osztással** változnak együtt, **nem** véletlenszerű összeadással! Minden egyes újabb kilogramm újabb $300\\text{ Ft}$-ba kerül.`,
    right: `Először $1\\text{ kg}$ ára: $900 : 3 = 300\\text{ Ft}$, így $5\\text{ kg}$ ára $5 \\cdot 300 = \\mathbf{1500\\text{ Ft}}$ (vagy a plusz $2\\text{ kg}$ ára $2 \\cdot 300 = 600\\text{ Ft}$, így $900 + 600 = 1500\\text{ Ft}$).`,
  },

  // ── 3. Közös osztós és többszörös gyorsítás (Minden szint) ──
  { type: 'section', title: 'Közös osztós és többszörös gyorsítás' },
  {
    type: 'rule',
    title: 'Nem mindig kell lemenni 1-ig! Két időspóroló trükk',
    body: `A felvételin sokszor olyan számokat kapsz, amelyeknél az $1$-re való osztás nehézkes (akár törtet adna), viszont egy okos köztes ugrással fejszámolással is kijön a válasz:

1. **Közvetlen többszörös (egylépéses szorzás vagy osztás):**
   *„$4$ dobozban $28$ kréta van. Hány kréta van $12$ dobozban?”*
   Mivel $12 = 3 \\cdot 4$, azonnal szorozhatsz $3$-mal: $28 \\cdot 3 = \\mathbf{84}$ kréta!
2. **Közös osztóra ugrás (amikor az $1$ helyett pl. $2$-re, $3$-ra vagy $5$-re megyünk le):**
   *„$6$ mozijegy $4200\\text{ Ft}$-ba kerül. Mennyibe kerül $9$ ugyanolyan jegy?”*
   A $6$ és a $9$ legnagyobb közös osztója a **$3$**: először felezzük ($3$ jegy $= 2100\\text{ Ft}$), majd háromszorozzuk ($9$ jegy $= 3 \\cdot 2100 = \\mathbf{6300\\text{ Ft}}$).`,
  },
  {
    type: 'figure',
    figure: (
      <DirectProportionArrows
        topLeft="6 mozijegy"
        topRight="4200 Ft"
        midLeft="3 mozijegy"
        midRight="2100 Ft"
        botLeft="9 mozijegy"
        botRight="6300 Ft"
        op1Left=": 2"
        op1Right=": 2"
        op2Left="· 3"
        op2Right="· 3"
        footer="Közös osztó (3) használatával elég felezni, majd 3-mal szorozni!"
      />
    ),
    caption: 'A közös osztós gyorsítás: 6 → 3 → 9 sokkal gyorsabb és kisebb a számolási hiba esélye, mint a 4200 : 6 · 9.',
  },
  {
    type: 'tip',
    title: 'Mikor különösen hasznos a közös osztós ugrás?',
    body: `Akkor a leghasznosabb, ha az $1$ darab ára **nem egész szám**! Például: *„$4$ zsemle $150\\text{ Ft}$, mennyibe kerül $10$ zsemle?”* Itt $150 : 4 = 37{,}5\\text{ Ft}$ lenne, viszont ha **$2$ zsemlére** felezünk ($75\\text{ Ft}$), majd $5$-tel szorzunk, azonnal egész számokkal kapjuk meg: $5 \\cdot 75 = \\mathbf{375\\text{ Ft}}$!`,
  },

  // ── 4. Mikor NEM arányos két mennyiség? (Minden szint) ─────
  { type: 'section', title: 'Mikor NEM arányos két mennyiség?' },
  {
    type: 'rule',
    title: 'Az öt leggyakoribb nem arányos csapda a felvételin',
    body: `A felvételin nagyon szeretik azt a kérdést: *„Melyik két mennyiség **nem** arányos egymással?”* Íme az öt klasszikus ellenpélda:

| Helyzet | Miért NEM egyenesen arányos? |
|---|---|
| **Fix belépőjegy + óradíj** (pl. $1000\\text{ Ft}$ belépő $+ 500\\text{ Ft/óra}$) | $0$ órára is $1000\\text{ Ft}$ lenne ($0$-hoz nem $0$ tartozik!), és $2$ óra $2000\\text{ Ft}$, míg $4$ óra $3000\\text{ Ft}$ (nem duplázódik!). |
| **Két testvér életkora** (pl. Anna $6$, Béla $10$ éves) | A **különbségük** állandó ($4$ év), nem a hányadosuk! $4$ év múlva $10$ és $14$ évesek — egyik sem lett kétszer annyi. |
| **Négyzet oldala és területe** ($a \\to T = a \\cdot a$) | Ha a négyzet oldalát **kétszeresére** növeled ($3\\text{ cm} \\to 6\\text{ cm}$), a területe **$4$-szeresére** nő ($9\\text{ cm}^2 \\to 36\\text{ cm}^2$), nem $2$-szeresére! *(Viszont a kerülete $K = 4a$ egyenesen arányos!)* |
| **Életkor és cipőméret / testmagasság** | Egy $10$ éves $140\\text{ cm}$-es gyerek $30$ évesen nem lesz $420\\text{ cm}$ magas! |
| **Kedvezményes csomag** („$2$-t fizet, $3$-at kap”) | A darabonkénti ár csökken nagy csomagnál, így nem állandó az egységár. |`,
  },
  {
    type: 'figure',
    figure: (
      <ProportionTableCard
        title="Csónakbérlés: 1000 Ft alapdíj + 800 Ft/óra"
        row1Header="Idő (óra)"
        row2Header="Teljes ár (Ft)"
        badgeText="NEM arányos!"
        badgeTone="rose"
        cols={[
          { top: '0', bottom: '1000' },
          { top: '1', bottom: '1800' },
          { top: '2', bottom: '2600' },
          { top: '4', bottom: '4200' },
        ]}
        footer="0-hoz nem 0 tartozik, és 2 óra ára (2600) duplázva 5200 lenne, nem 4200!"
      />
    ),
    caption: 'A fix alapdíj azonnal elárulja magát a táblázatban: 2 óra ára nem duplázódik meg 4 óránál.',
  },
  {
    type: 'mistake',
    title: 'Fix alapdíjas számlát arányosnak hisz',
    wrong: `„Egy csónakbérlés $2$ órára $2600\\text{ Ft}$ ($1000\\text{ Ft}$ alapdíj + $800\\text{ Ft/óra}$). Akkor $4$ órára a duplája, $5200\\text{ Ft}$ lesz.”`,
    why: `Az **$1000\\text{ Ft}$-os alapdíjat** csak **egyszer** kell kifizetni a bérlés elején, nem minden $2$ órában újra!`,
    right: `$4$ órára az ár: $1000 + 4 \\cdot 800 = 1000 + 3200 = \\mathbf{4200\\text{ Ft}}$. Mivel $4200 \\neq 2 \\cdot 2600$, a teljes díj **nem** egyenesen arányos az idővel.`,
  },

  // ── 5. A fordított arányosság (6. és 8. osztály) ───────────
  {
    type: 'section',
    title: 'A fordított arányosság',
    levels: FELSO,
  },
  {
    type: 'definition',
    term: 'Fordított arányosság',
    levels: FELSO,
    body: `Két mennyiség akkor **fordítottan arányos** egymással, ha:
- ahányszor **többszörösére nő** az egyik, pontosan ugyanannyiad **részére csökken** a másik (kétszer annyi → feleannyi; háromszor annyi → harmadannyi),
- ahányszor **kisebbre csökken** az egyik, ugyanannyiszor **többszörösére nő** a másik (feleannyi → kétszer annyi).

*Gondolj bele józan ésszel:* ha ugyanazt a kerítést festjük le, és **kétszer annyi** festő dolgozik ugyanakkora tempóban, akkor **feleannyi idő** alatt végeznek! A két mennyiség **szorzata** (a teljes elvégzendő munka) végig **állandó** marad.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <InverseProportionBlocks
        title="Ugyanaz a munka: 12 munkanapnyi feladat"
        case1Label="2 munkás × 6 nap"
        rows1={2}
        cols1={6}
        case2Label="4 munkás × 3 nap"
        rows2={4}
        cols2={3}
        totalLabel="Összes munkamennyiség: 2 · 6 = 4 · 3 = 12 munkanap (állandó!)"
      />
    ),
    caption: 'Ha megduplázzuk a munkások számát (2 → 4), a szükséges napok száma a felére csökken (6 → 3). A négyzetek száma (a teljes munka) változatlan!',
  },
  {
    type: 'rule',
    title: 'Egységre következtetés fordított arányosságnál',
    levels: FELSO,
    body: `Fordított arányosságnál is működik az „egységre következtetés”, csak itt a két oszlopban **ellentétes műveleteket** végzünk — az **1 munkás / 1 csap** értékét **szorzással** kapod meg!

*Példa:* **$3$ egyforma szivattyú $8$ óra** alatt üríti ki a medencét. Hány óra alatt üríti ki **$4$ ilyen szivattyú**?
1. **1. lépés — Egységre ($1$ szivattyúra) következtetés:** ha $3$ helyett csak **$1$ szivattyú** dolgozik ($: 3$), akkor **$3$-szor tovább** tart a munka ($\\cdot 3$):
   $$
   8 \\cdot 3 = 24\\text{ óra} \\quad (\\text{ez a teljes szivattyú-óra munka!}).
   $$
2. **2. lépés — Szétosztás $4$ szivattyúra:** ha **$4$ szivattyú** dolgozik együtt ($\\cdot 4$), a $24$ órás munka a **$4$-ed részére** rövidül ($: 4$):
   $$
   24 : 4 = \\mathbf{6\\text{ óra}}.
   $$`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <InverseProportionArrows
        topLeft="3 szivattyú"
        topRight="8 óra"
        midLeft="1 szivattyú"
        midRight="24 óra"
        botLeft="4 szivattyú"
        botRight="6 óra"
        op1Left=": 3"
        op1Right="· 3"
        op2Left="· 4"
        op2Right=": 4"
        footer="Fordított arányosságnál bal és jobb oldalon ELLENTÉTES műveletet végzünk!"
      />
    ),
    caption: 'Ellentétes nyilas tábla: ha a szivattyúk számát elosztjuk 3-mal, az időt meg kell szorozni 3-mal, majd a 4-gyel szorzás párja a 4-gyel osztás.',
  },

  // ── 6. Egyenes vagy fordított? Felismerés szövegből és csapdák (6., 8. o.) ─
  {
    type: 'section',
    title: 'Egyenes vagy fordított? Felismerés szövegből és csapdák',
    levels: FELSO,
  },
  {
    type: 'rule',
    title: 'A biztos döntési séma: egy irányba vagy ellentétes irányba?',
    levels: FELSO,
    body: `Mielőtt számolni kezdesz, mindig döntsd el, milyen kapcsolatban áll a két mennyiség:

| Kérdés a szöveghez | Egyenes arányosság | Fordított arányosság |
|---|---|---|
| Mi történik, ha az 1. mennyiség **duplázódik**? | A 2. mennyiség is **duplázódik** ($\\cdot 2$) | A 2. mennyiség **feleződik** ($: 2$) |
| Nyilak iránya a táblázatban | **Azonos** művelet mindkét sorban ($\\cdot k$ és $\\cdot k$) | **Ellentétes** művelet ($\\cdot k$ és $: k$) |
| Mi marad **állandó**? | Az $1$ egység ára / sebesség / hányados | A teljes munka / út / készlet (szorzat) |
| Példák a felvételin | áru tömege és ára; gép üzemideje és legyártott darabszám; út és idő állandó sebességnél; pénzváltás | munkások száma és a munka ideje; csapok száma és töltési idő; sebesség és menetidő adott úton; állatok száma és a takarmány napjai |`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <ProportionTableCard
        title="Medence feltöltése csapokkal"
        row1Header="Csapok (db)"
        row2Header="Idő (óra)"
        badgeText="Fordított arány"
        badgeTone="purple"
        cols={[
          { top: '1', bottom: '24' },
          { top: '2', bottom: '12' },
          { top: '3', bottom: '8' },
          { top: '6', bottom: '4' },
        ]}
        footer="Minden oszlopban a szorzat ugyanaz: 1·24 = 2·12 = 3·8 = 6·4 = 24."
      />
    ),
    caption: 'Fordított arányosságnál ahogy nő a felső sor (1 → 2 → 3 → 6), pontosan úgy csökken az alsó sor (24 → 12 → 8 → 4).',
  },
  {
    type: 'mistake',
    title: 'Fordított arányosságot egyenesként számol ki',
    levels: FELSO,
    wrong: `„Ha $4$ traktor $6$ óra alatt szántja fel a földet, akkor $8$ traktor kétszer annyi, vagyis $12$ óra alatt végez.”`,
    why: `Ez teljesen ellentmond a valóságnak: ha **kétszer több** traktor dolgozik együtt, miért tartana **kétszer tovább**?! A gépek megosztják egymás között a munkát.`,
    right: `A traktorok száma és a munkaidő **fordítottan arányos**: $8$ traktor ($2$-szer több gép) a **felényi idő**, vagyis $6 : 2 = \\mathbf{3\\text{ óra}}$ alatt végez.`,
  },
  {
    type: 'tip',
    title: 'Vigyázz a „nem változó” álcázott logikai csapdákra!',
    levels: FELSO,
    body: `Néha logikai csapdát rejtenek a kérdésbe:
- *„$3$ törülköző a napon $2$ óra alatt szárad meg. Hány óra alatt szárad meg $6$ törülköző egyszerre kiterítve?”*
  Válasz: **ugyanúgy $2$ óra alatt!** (A napsütés egyszerre szárítja mind a hatot — ez se nem egyenes, se nem fordított arányosság!)
- *„Ha $4$ zenész $12$ perc alatt játszik el egy szimfóniát, mennyi idő alatt játssza el $8$ zenész?”*
  Válasz: **ugyanúgy $12$ perc alatt!** (A zenedarab hossza adott.) Mindig gondold végig a valós helyzetet!`,
  },

  // ── 7. Állandó hányados, állandó szorzat és grafikonok (8. osztály) ─
  {
    type: 'section',
    title: 'Állandó hányados, állandó szorzat és grafikonok',
    levels: NYOLCADIK,
  },
  {
    type: 'rule',
    title: 'A két arányosság pontos matematikai ismérve',
    levels: NYOLCADIK,
    body: `Ha két pozitív mennyiséget $x$-szel és $y$-nal jelölünk, táblázatból vagy képletből azonnal ellenőrizhetjük az arányosság típusát:

1. **Egyenes arányosság ($y = k \\cdot x$):**
   Minden összetartozó $(x; y)$ párnál a **hányados állandó**:
   $$
   \\frac{y}{x} = k \\quad (\\text{például } \\frac{600}{3} = \\frac{1000}{5} = \\frac{1400}{7} = 200).
   $$
   Ezt a $k$ számot **arányossági tényezőnek** nevezzük (ez éppen az $1$ egységhez tartozó érték!).

2. **Fordított arányosság ($y = \\frac{k}{x}$):**
   Minden összetartozó $(x; y)$ párnál a **szorzat állandó**:
   $$
   x \\cdot y = k \\quad (\\text{például } 2 \\cdot 12 = 3 \\cdot 8 = 4 \\cdot 6 = 24).
   $$
   Ez a $k$ szorzat adja meg az **összes munkamennyiséget**, a **megtett utat** vagy a **készlet összes adagját**!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <ProportionGraphCompare mode="all-three" />,
    caption: 'Grafikonról egy pillantás alatt felismerhető: az egyenes arányosság origón átmenő egyenes, a fordított arányosság csökkenő hiperbola-ív, míg az origót elkerülő egyenes (y = ax + b) NEM arányos!',
  },
  {
    type: 'tip',
    title: 'Hogyan tesztelj egy ismeretlen táblázatot 10 másodperc alatt?',
    levels: NYOLCADIK,
    body: `1. Oszd el $y$-t $x$-szel az első két oszlopban! Ha egyenlő ($\\frac{y_1}{x_1} = \\frac{y_2}{x_2}$), ellenőrizd a 3. oszlopot is → **egyenes arányosság** ($y = kx$).
2. Ha a hányados nem egyezik, szorozd össze $x$-et és $y$-t! Ha egyenlő ($x_1 y_1 = x_2 y_2$), ellenőrizd a 3. oszlopot is → **fordított arányosság** ($x \\cdot y = k$).
3. Ha **sem** a hányados, **sem** a szorzat nem állandó, akkor a kapcsolat **nem arányos** (például $y = ax + b$ fix díjas lineáris vagy $y = x^2$ négyzetes összefüggés)!`,
  },

  // ── 8. Hármasszabály és összetett munkavégzési feladatok (8. osztály) ─
  {
    type: 'section',
    title: 'Hármasszabály és összetett munkavégzési feladatok',
    levels: NYOLCADIK,
  },
  {
    type: 'rule',
    title: 'Hármasszabály (egyenlet felírása) és kétszeres összetett arányosság',
    levels: NYOLCADIK,
    body: `**1. Hármasszabály egyenlettel:** ha három adat adott és a negyedik ($x$) ismeretlen, egyetlen egyenlettel is felírhatod:
- **Egyenes arányosságnál** a hányadosok egyenlők: $\\frac{y_1}{x_1} = \\frac{y_2}{x_2}$ (keresztbe szorozva: $y_1 \\cdot x_2 = y_2 \\cdot x_1$).
- **Fordított arányosságnál** a szorzatok egyenlők: $x_1 \\cdot y_1 = x_2 \\cdot y_2$.

**2. Összetett arányosság (amikor három mennyiség szerepel):**
*Példa:* „$3$ egyforma gép $4$ óra alatt $240$ alkatrészt gyárt. Hány alkatrészt gyárt **$5$ gép $6$ óra** alatt?”
*Titok:* egyszerre mindig csak **egyetlen** mennyiséget változtass (vagy számold ki **$1$ gép $1$ órai** teljesítményét)!
- $1$ gép $1$ óra alatt: $240 : 3 : 4 = 20$ alkatrész.
- $5$ gép $6$ óra alatt: $20 \\cdot 5 \\cdot 6 = \\mathbf{600}$ alkatrész!`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Többlépcsős munka- és készletfeladatok: amikor útközben változik a létszám!**
A 8. osztályos felvételi egyik legkedveltebb típusa, amikor munka közben vagy takarmányozás közben **megváltozik** a munkások vagy az állatok száma.

*Minta:* „$6$ munkás egy munkát $8$ nap alatt végez el. $2$ napig együtt dolgoznak, majd $2$-en elmennek. Hány napig tart még a **maradék** munka?”
1. **Teljes munkamennyiség:** $6 \\cdot 8 = 48$ munkanap.
2. **Az első $2$ nap alatt elvégzett munka:** $6 \\cdot 2 = 12$ munkanap.
3. **Maradék munka:** $48 - 12 = 36$ munkanap *(vagyis a $6$ munkásnak még $8 - 2 = 6$ napja lett volna hátra: $6 \\cdot 6 = 36$ munkanap)*.
4. **Új létszám:** $6 - 2 = 4$ munkás maradt.
5. **Hátralévő idő:** $36 : 4 = \\mathbf{9\\text{ nap}}$ (tehát az egész munka összesen $2 + 9 = 11$ napig tartott).`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <WorkStageTimeline
        title="Változó létszámú munka szakaszokra bontása"
        totalWorkLabel="Teljes munka: 6 · 8 = 48 munkanap"
        stage1Title="1. szakasz (2 nap)"
        stage1Detail="6 munkás · 2 nap = 12"
        stage1Share={0.32}
        stage2Title="Maradék: 36 munkanap"
        stage2Detail="4 munkás · 9 nap = 36"
        footer="A teljes munkaidő: 2 + 9 = 11 nap (a maradék munka 9 napig tart)."
      />
    ),
    caption: 'A többlépcsős munkafeladatnál mindig válaszd szét a már elvégzett munkát és a maradék munkamennyiséget!',
  },

  // ── 9. Arányosság ellenőrzési stratégiák (Minden szint) ────
  { type: 'section', title: 'Arányosság ellenőrzési stratégiák' },
  {
    type: 'rule',
    levels: NEGYEDIK,
    title: 'A 4 pontos biztos ellenőrzés a 4. osztályos felvételin',
    body: `Mielőtt leírod a végső választ egy egyenes arányossági feladatnál, fuss végig ezen a 4 villámkérdésen:
1. **Tényleg arányos?** Ellenőrizd, nincs-e benne fix alapdíj (pl. belépőjegy), állandó korkülönbség vagy kedvezményes csomag!
2. **Irány-próba:** ha több csomagot/kilogrammot veszel, biztosan **nagyobb** számot kaptál? Ha kevesebbet, biztosan **kisebbet**?
3. **Becslés:** ha $4\\text{ kg}$ barack $1800\\text{ Ft}$, akkor $7\\text{ kg}$ majdnem a duplája ($3600\\text{ Ft}$ alatt, $3000\\text{ Ft}$ felett) — a $3150\\text{ Ft}$ reális!
4. **Mértékegység-egyeztetés:** ha az egyik adat $\\text{kg}$-ban, a másik $\\text{dkg}$-ban (vagy $\\text{óra}$ és $\\text{perc}$) szerepel, váltsd át ugyanabba az egységbe!`,
  },
  {
    type: 'rule',
    levels: FELSO,
    title: 'A 4 pontos biztos ellenőrzés egyenes és fordított arányosságnál',
    body: `A felvételin a legtöbb pontot nem a nehéz számolás, hanem az összekevert arányosság vagy a félreolvasott kérdés viszi el. Ellenőrizd ezt a 4 pontot:
1. **Józanész-próba (irány):**
   - *Egyenesnél:* több áru → **több** pénz; több idő → **több** legyártott darab.
   - *Fordítottnál:* több munkás/csap → **kevesebb** idő; nagyobb sebesség → **kevesebb** menetidő.
2. **Állandó visszaellenőrzése:** egyenesnél az egységár ($y : x$) mindkét sornál egyezzen; fordítottnál a szorzat ($x \\cdot y$) egyezzen!
3. **Mértékegység:** az időt ne keverd ($1{,}5\\text{ óra} = 90\\text{ perc}$, nem $150\\text{ perc}$!), és a sebesség egységéhez ($\\text{km/h}$) igazítsd az időt!
4. **Pontosan mit kérdeztek?** A *maradék* napok számát, a *teljes* munkaidőt, vagy azt, hogy *hány nappal* rövidült/hosszabbodott a munka?`,
  },
  {
    type: 'figure',
    figure: (
      <ProportionTableCard
        title="Gyors ellenőrzés táblázatból (1 csomag = 350 Ft)"
        row1Header="Csomag (db)"
        row2Header="Ár (Ft)"
        badgeText="Ellenőrizve ✓"
        badgeTone="indigo"
        cols={[
          { top: '2', bottom: '700' },
          { top: '4', bottom: '1400' },
          { top: '6', bottom: '2100' },
          { top: '9', bottom: '3150' },
        ]}
        footer="Minden oszlopban az 1 csomag ára pontosan 350 Ft (700:2 = 2100:6 = 3150:9)."
      />
    ),
    caption: 'A végeredmény visszaellenőrzése: oszd vissza a kapott árat a darabszámmal — ugyanazt az egységárat kell visszakapnod!',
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
        question: `Ha $4$ csomag matricában összesen $24$ matrica van, hány matrica van $7$ ugyanilyen csomagban?`,
        levels: NEGYEDIK,
        options: ['36 matrica', '42 matrica', '48 matrica'],
        correct: 1,
        feedback: `1 csomagban $24 : 4 = 6$ matrica van, így $7$ csomagban $7 \\cdot 6 = \\mathbf{42}$ matrica található.`,
      },
      {
        question: `Melyik kapcsolat **NEM** egyenesen arányos?`,
        options: [
          'A megvásárolt kiflik darabszáma és a fizetett összeg',
          'Egy gyerek életkora és a cipőmérete',
          'Az azonos dobozok száma és a bennük lévő ceruzák száma',
        ],
        correct: 1,
        feedback: `A cipőméret nem duplázódik az életkorral (egy $20$ évesnek nem kétszer akkora a lába, mint egy $10$ évesnek), így **nem** arányos!`,
      },
      {
        question: `Ha $3\\text{ kg}$ narancs $1350\\text{ Ft}$-ba kerül, mennyibe kerül $5\\text{ kg}$ narancs?`,
        levels: NEGYEDIK,
        options: ['2050 Ft', '2250 Ft', '2450 Ft'],
        correct: 1,
        feedback: `1 kg narancs $1350 : 3 = 450\\text{ Ft}$, így $5\\text{ kg}$ narancs $5 \\cdot 450 = \\mathbf{2250\\text{ Ft}}$.`,
      },
      {
        question: `$6$ szivattyú $10$ óra alatt ürít ki egy tartályt. Hány óra alatt üríti ki ugyanazt a tartályt $5$ ugyanilyen szivattyú?`,
        levels: FELSO,
        options: ['8 óra', '11 óra', '12 óra'],
        correct: 2,
        feedback: `Fordított arányosság: a teljes munka $6 \\cdot 10 = 60$ szivattyú-óra. $5$ szivattyúval: $60 : 5 = \\mathbf{12}$ óra.`,
      },
      {
        question: `Melyik esetben áll fenn **fordított arányosság**?`,
        levels: FELSO,
        options: [
          'Állandó sebességgel haladva a megtett út és az eltelt idő között',
          'Adott hosszúságú út megtételekor az átlagsebesség és a menetidő között',
          'A kinyomtatott oldalak száma és a nyomtatási költség között',
        ],
        correct: 1,
        feedback: `Ha az út állandó, kétszer gyorsabb haladáshoz feleannyi menetidő kell — tehát az átlagsebesség és a menetidő **fordítottan arányos**.`,
      },
      {
        question: `Egy táblázatban az $(x; y)$ értékpárok: $(2; 18)$, $(3; 12)$, $(6; 6)$. Milyen kapcsolat van $x$ és $y$ között?`,
        levels: NYOLCADIK,
        options: [
          'Egyenes arányosság, mert mindkettő pozitív',
          'Fordított arányosság, mert az $x \\cdot y = 36$ szorzat állandó',
          'Nem arányos, mert a különbségük változik',
        ],
        correct: 1,
        feedback: `$2 \\cdot 18 = 36$, $3 \\cdot 12 = 36$, $6 \\cdot 6 = 36$ — mivel a **szorzat állandó**, ez fordított arányosság!`,
      },
      {
        question: `Hogyan néz ki egy egyenes arányosság grafikonja a koordináta-rendszerben?`,
        levels: NYOLCADIK,
        options: [
          'Az origón $(0; 0)$ átmenő egyenes',
          'Bármilyen emelkedő egyenes, akkor is, ha $(0; 5)$-ből indul',
          'A tengelyekhez simuló görbe (hiperbola)',
        ],
        correct: 0,
        feedback: `Egyenes arányosságnál $x = 0$-hoz $y = 0$ tartozik ($y = k \\cdot x$), így a grafikonja mindig az **origón átmenő egyenes**.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Most nézd meg a Kidolgozott feladatok fülön a lépésről lépésre levezetett arányossági és felvételi feladatokat!`,
  },
];
