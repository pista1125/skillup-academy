import type { ExamType, LessonBlock } from '../../../types';
import { CapacityBars, DigitRule, EstimateCompare, PlaceValueRound, RoundingInterval, RoundingLine } from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

const SUMMARY_FELSO = [
  `**Kerekítés:** a számot a hozzá **legközelebbi** kerek számmal helyettesítjük; jele: $\\approx$.`,
  `**A döntő jegy** a kerekítendő helyiérték utáni jegy: **0–4** esetén lefelé (a jegy marad), **5–9** esetén felfelé (a jegy 1-gyel nő). Pontosan középen (5-ös döntő jegy, utána csupa 0) felfelé kerekítünk.`,
  `**Tizedes törteknél** a kerekítés után a tizedesjegyek elmaradnak, de a kért helyiértékig minden jegyet kiírunk, a 0-t is: $2{,}96 \\approx 3{,}0$ (tizedre).`,
  `**Visszafelé:** tízesekre kerekítve 150 → $145 \\le x < 155$ (egész számok: 145…154); tizedre kerekítve 3,5 → $3{,}45 \\le x < 3{,}55$. A bal vég benne van, a jobb vég már nem.`,
  `**Becslés:** kerekített számokkal fejben számolunk, és ezzel ellenőrizzük a nagyságrendet: $49 \\cdot 21 \\approx 50 \\cdot 20 = 1000$.`,
  `**A helyzet is dönthet:** hogy mindenki elférjen, **felfelé** kerekítünk (hány busz kell); hogy hány tele doboz lesz, **lefelé**.`,
];

/**
 * 2.2 Kerekítés és becslés – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const kerekitesTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `„A biciklim kb. 40 000 forintba került.” „A városunkban kb. 25 000 ember él.” Ilyenkor nem a pontos számot mondjuk, hanem egy hozzá közeli **kerek számot**. Ebben a leckében megtanulod, hogyan kell **kerekíteni** tízesekre, százasokra, ezresekre, hogyan találod meg a **visszafelé** kérdezett számokat, és hogyan segít a **becslés** abban, hogy észrevedd a számolási hibát.`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `A kerekítés a felvételin ritkán áll önálló feladatként, de sokszor egy feladat **része**: egy kifejezés egyik tagja „a … tízesekre kerekített értéke”, egy szöveges feladat végeredményét „egészre kerekítve” kérik, vagy éppen azt kell kitalálni, **melyik számból** kaphattunk egy adott kerekített értéket. Ebben a leckében rendszerezzük a kerekítés szabályát, **miért** éppen így kerekítünk, és **mikor** kell mégis másképp dönteni. A végén a **becslésről** is szó lesz, amellyel a saját eredményedet ellenőrizheted.`,
  },

  // ── 1. Miért kerekítünk? ───────────────────────────────────
  { type: 'section', title: 'Miért kerekítünk?' },
  {
    type: 'text',
    body: `Sokszor nincs szükség a pontos számra, sőt egy kerek szám **könnyebben megjegyezhető** és **gyorsabban számolható**:
- egy város lakóinak száma 48 763, az újságban azt írják: **kb. 49 000** lakos;
- a cipő ára 12 990 Ft, a boltból kilépve azt mondod: **kb. 13 000** forint volt;
- az iskolától a nagymamádig 2860 méter az út: **kb. 3 km**.

A pontos számot is tudjuk, de a kerek szám elég, és jobban „mutatja” a nagyságot.`,
  },
  {
    type: 'definition',
    term: 'Kerekítés',
    body: `**Kerekítéskor** egy számot egy hozzá **közeli kerek számmal** helyettesítünk (kerek tízessel, százassal, ezressel…). Azt is meg kell mondani, **mire** kerekítünk: tízesekre, százasokra, ezresekre stb. A kerekített értéket a $\\approx$ jellel írjuk (kiolvasva: „közelítőleg egyenlő”):

$$
48\\,763 \\approx 49\\,000 \\quad (\\text{ezresekre kerekítve})
$$`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `Tizedes törteket is kerekítünk: egészre, tizedre, századra. A mérések eredménye is szinte mindig kerekített szám: ha egy asztal hossza „120 cm”, az valójában 119,5 cm és 120,5 cm közötti érték, csak centiméterre pontosan mértük.`,
  },

  // ── 2. Tízesek, százasok, ezresek ──────────────────────────
  { type: 'section', title: 'Kerekítés tízesekre, százasokra, ezresekre' },
  {
    type: 'text',
    body: `Kerekítsük a **347**-et **tízesekre**! A 347 két kerek tízes között van: a **340** és a **350** között. A 340-től 7-tel, a 350-től csak 3-mal tér el, tehát a **350-hez van közelebb**:

$$
347 \\approx 350
$$`,
  },
  {
    type: 'figure',
    figure: <RoundingLine from={340} to={350} value={347} labels={{ left: '340', right: '350', mid: '345', value: '347' }} />,
    caption: 'A 347 a felezőponttól (345) jobbra van, ezért a 350-hez van közelebb.',
  },
  {
    type: 'text',
    body: `Nem kell minden alkalommal számegyenest rajzolni. Elég megnézni **egyetlen jegyet**: azt, amelyik a kerekítendő helyiérték **után** (tőle jobbra) áll. Ezt nevezzük **döntő jegynek**. Tízesekre kerekítésnél az egyesek jegye, százasokra kerekítésnél a tízesek jegye, ezresekre kerekítésnél a százasok jegye dönt.`,
  },
  {
    type: 'rule',
    title: 'A döntő jegy szabálya',
    body: `- Ha a döntő jegy **0, 1, 2, 3 vagy 4**: **lefelé** kerekítünk; a kerekítendő helyiértéken álló jegy **nem változik**.
- Ha a döntő jegy **5, 6, 7, 8 vagy 9**: **felfelé** kerekítünk; a kerekítendő helyiértéken álló jegy **1-gyel nő**.
- A döntő jegy és a tőle jobbra álló jegyek helyére **0** kerül.

*Miért?* A 0–4 végű számok a két kerek szám közül az **alsóhoz**, az 5–9 végűek a **felsőhöz** vannak közelebb (vagy pontosan középen, lásd lent).`,
  },
  {
    type: 'figure',
    figure: <DigitRule />,
    caption: 'A döntő jegy dönt: 0–4 esetén lefelé, 5–9 esetén felfelé kerekítünk.',
  },
  {
    type: 'text',
    body: `*Szemléltetés:* kerekítsük a 26 483-at **százasokra**! A százasok helyén 4 áll, a döntő jegy (a tízesek jegye) **8**, tehát felfelé kerekítünk: a 4-ből 5 lesz, utána 0-k következnek.`,
  },
  {
    type: 'figure',
    figure: <PlaceValueRound headers={['tE', 'E', 'sz', 't', 'e']} digits={['2', '6', '4', '8', '3']} target={2} decide={3} result="26 500" />,
    caption: 'Százasokra kerekítés: a döntő jegy a tízesek helyén álló 8, ezért $26\\,483 \\approx 26\\,500$.',
  },
  {
    type: 'rule',
    title: 'Ha a szám pontosan középen van',
    body: `A **345** ugyanolyan messze van a 340-től, mint a 350-től (mindkettőtől 5-tel tér el). Ilyenkor a megállapodás szerint **felfelé** kerekítünk: $345 \\approx 350$. Ezért tartozik az **5** a „felfelé” jegyek közé.`,
  },
  {
    type: 'text',
    body: `**Csak a döntő jegy számít**, a többi nem. A 2349 százasokra kerekítve **2300**, mert a döntő jegy a 4; hiába áll utána egy 9-es, az már nem számít. (A számegyenesen is így van: a 2349 a 2300-tól 49-cel, a 2400-tól 51-gyel tér el.)

**Átvitel:** ha a felfelé kerekítésnél egy **9-es** nőne, az 10 lesz, és a 9 helyére 0 kerül, a tőle balra álló jegy pedig 1-gyel nő. A 3961 százasokra kerekítve: a 9 százasból 10 százas, vagyis egy ezres lesz: $3961 \\approx 4000$.`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `Nagy számoknál ugyanígy dolgozunk, csak figyelni kell a helyiértékekre. *Szemléltetés:* a 4 738 512
- ezresekre kerekítve: a döntő jegy az 5 (százasok) → **4 739 000**;
- százezresekre kerekítve: a döntő jegy a 3 (tízezresek) → **4 700 000**;
- milliókra kerekítve: a döntő jegy a 7 (százezresek) → **5 000 000**.`,
  },
  {
    type: 'mistake',
    title: '„Kerekítéskor a végét levágjuk”',
    wrong: `„A 4573 százasokra kerekítve 46.”`,
    why: `A kerekített érték a számhoz **közeli** szám, tehát nagyjából ugyanakkora. A 46 nagyon messze van a 4573-tól. Kerekítéskor a jegyek helyére **0** kerül, nem eltűnnek.`,
    right: `A döntő jegy a 7, ezért felfelé kerekítünk: $4573 \\approx 4600$.`,
  },

  // ── 3. Számszomszédok ──────────────────────────────────────
  { type: 'section', title: 'Számszomszédok és kerekítés' },
  {
    type: 'definition',
    term: 'Tízes, százas, ezres számszomszédok',
    body: `Egy szám **tízes számszomszédai** az a két kerek tízes, amelyek közé esik: a 347 tízes szomszédai a **340** és a **350**. Ugyanígy a 347 **százas számszomszédai** a **300** és a **400**. (Ha a szám maga is kerek tízes, például 350, akkor a tízes szomszédai a 340 és a 360. A számszomszédokról bővebben a *Számok és helyi érték* altémában olvashatsz.)`,
  },
  {
    type: 'rule',
    title: 'A kerekített érték az egyik szomszéd',
    body: `Kerekítéskor a két szomszéd közül azt választjuk, amelyik **közelebb** van a számhoz (középen a nagyobbat):

| Szám | tízes szomszédok | tízesekre kerekítve | százas szomszédok | százasokra kerekítve |
|---|---|---|---|---|
| 347 | 340 és 350 | **350** | 300 és 400 | **300** |
| 1862 | 1860 és 1870 | **1860** | 1800 és 1900 | **1900** |
| 4055 | 4050 és 4060 | **4060** | 4000 és 4100 | **4100** |

Figyeld meg: a 4055 százasokra kerekítve 4100, mert a döntő jegy (a tízesek helyén) 5. A számegyenesen is ez jön ki: a 4100-tól 45-tel, a 4000-től 55-tel tér el.`,
  },
  {
    type: 'figure',
    figure: <RoundingLine from={1800} to={1900} value={1862} labels={{ left: '1800', right: '1900', mid: '1850', value: '1862' }} />,
    caption: 'Az 1862 százas szomszédai az 1800 és az 1900. A felezőpont (1850) után van, ezért $1862 \\approx 1900$.',
  },
  {
    type: 'text',
    body: `Mivel mindig a közelebbi szomszédot választjuk, a kerekített érték **legfeljebb a lépésköz felével** tér el a számtól:
- tízesekre kerekítve legfeljebb **5**-tel,
- százasokra kerekítve legfeljebb **50**-nel,
- ezresekre kerekítve legfeljebb **500**-zal.

Ezt fogjuk visszafelé is használni.`,
  },

  // ── 4. Tizedes törtek ──────────────────────────────────────
  { type: 'section', title: 'Kerekítés tizedes törteknél', levels: FELSO },
  {
    type: 'text',
    levels: FELSO,
    body: `Tizedes törteknél **ugyanez a szabály** érvényes, csak a vesszőtől jobbra lévő helyiértékekre:
- **egészre** kerekítésnél a **tizedek** jegye dönt;
- **tizedre** kerekítésnél a **századok** jegye dönt;
- **századra** kerekítésnél az **ezredek** jegye dönt.

A vessző után a döntő jegy és a tőle jobbra álló jegyek egyszerűen **elmaradnak** (nem írunk helyettük 0-t, hiszen a vessző után a 0-k nem változtatnak az értéken).`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <PlaceValueRound headers={['E', '', 't', 'sz', 'e']} digits={['7', ',', '3', '8', '6']} target={2} decide={3} result="7,4" />,
    caption: 'Tizedre kerekítés: a döntő jegy a századok helyén álló 8, ezért $7{,}386 \\approx 7{,}4$.',
  },
  {
    type: 'rule',
    title: 'Egy szám, háromféle kerekítés',
    levels: FELSO,
    body: `| Szám | egészre | tizedre | századra |
|---|---|---|---|
| 7,386 | 7 | 7,4 | 7,39 |
| 12,615 | 13 | 12,6 | 12,62 |
| 0,953 | 1 | 1,0 | 0,95 |

Mindig az **eredeti** számot kerekítjük, és mindig csak a kért helyiérték **utáni egyetlen** jegyet nézzük.`,
  },
  {
    type: 'rule',
    title: 'A kerekített érték végén a 0 is számít',
    levels: FELSO,
    body: `Kerekítsük a 2,96-ot **tizedre**! A két szomszéd a 2,9 és a 3,0; a döntő jegy a 6, ezért felfelé kerekítünk: a 9 tizedből 10 tized, vagyis egy egész lesz.

$$
2{,}96 \\approx 3{,}0
$$

*Miért nem elég 3-at írni?* A **3,0** azt üzeni, hogy **tizedre** kerekítettünk (az eredeti szám 2,95 és 3,05 között van). A **3** egészre kerekített értéknek látszik, az pedig sokkal pontatlanabb (2,5 és 3,5 közötti számot jelenthet). Ezért a kért helyiértékig minden jegyet kiírunk, a 0-t is.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <RoundingLine from={2.9} to={3.0} value={2.96} labels={{ left: '2,9', right: '3,0', mid: '2,95', value: '2,96' }} />,
    caption: 'A 2,96 a 2,95 után van, ezért tizedre kerekítve 3,0.',
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `Bármelyik helyiértékre kerekíthetsz így. **Ezredre** kerekítéskor a tízezredek jegye dönt: $5{,}28371 \\approx 5{,}284$ (a döntő jegy a 7). A pénzösszegeket gyakran **egészre** (forintra) kerekítjük: $1234{,}5\\ \\text{Ft} \\approx 1235\\ \\text{Ft}$.`,
  },
  {
    type: 'rule',
    title: 'Negatív számok kerekítése',
    levels: NYOLCADIK,
    body: `Negatív számnál is a **közelebbi** kerek számot keressük. Kerekítsük a −3,46-ot tizedre! A két szomszéd a −3,5 és a −3,4. A −3,5-től 0,04-dal, a −3,4-től 0,06-dal tér el, tehát:

$$
-3{,}46 \\approx -3{,}5
$$

*Gyors út:* kerekítsd a szám **abszolút értékét** a szokásos szabállyal, majd tedd elé a mínuszjelet: $3{,}46 \\approx 3{,}5$, tehát $-3{,}46 \\approx -3{,}5$. (Negatív számoknál a „felfelé” szó félrevezető lehet, mert a −3,5 a számegyenesen balra, a kisebb szám felé van. Ezért gondolj inkább arra: **melyikhez van közelebb?**)`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <RoundingLine from={-3.5} to={-3.4} value={-3.46} labels={{ left: '−3,5', right: '−3,4', mid: '−3,45', value: '−3,46' }} />,
    caption: 'A −3,46 a felezőponttól (−3,45) balra van, ezért a −3,5-hez van közelebb.',
  },
  {
    type: 'mistake',
    title: '„A 6-os miatt a nagyobb szám felé kerekítünk”',
    levels: NYOLCADIK,
    wrong: `„$-3{,}46 \\approx -3{,}4$, mert a döntő jegy 6, tehát felfelé, a nagyobb szám felé kell kerekíteni.”`,
    why: `A −3,4 a −3,46-tól 0,06-dal tér el, a −3,5 csak 0,04-dal. A kerekítés lényege a **közelebbi** szám, nem az irány.`,
    right: `$-3{,}46 \\approx -3{,}5$. A szám abszolút értékét kerekítjük ($3{,}46 \\approx 3{,}5$), és megtartjuk az előjelet.`,
  },

  // ── 5. Visszafelé ──────────────────────────────────────────
  { type: 'section', title: 'Visszafelé: mely számok kerekített értéke ez?' },
  {
    type: 'text',
    body: `Gyakori kérdés a fordított irány: **mely egész számok** tízesekre kerekített értéke **150**? A 150-re két irányból is érkezhetünk:
- **alulról**, felfelé kerekítve: 145, 146, 147, 148, 149 (a döntő jegy 5–9);
- **felülről**, lefelé kerekítve: 151, 152, 153, 154 (a döntő jegy 1–4);
- és persze maga a **150**.

A határoknál nézzük meg a szomszédokat is: a 144-ből 140, a 155-ből már 160 lesz. A keresett számok tehát a **145, 146, …, 154**: összesen 10 szám.`,
  },
  {
    type: 'figure',
    figure: (
      <RoundingInterval
        from={140}
        to={160}
        step={1}
        lo={145}
        hi={155}
        dots={1}
        centerLabel="tízesekre kerekítve: 150"
        labels={[
          { value: 140, label: '140' },
          { value: 145, label: '145', strong: true },
          { value: 150, label: '150' },
          { value: 155, label: '155', strong: true },
          { value: 160, label: '160' },
        ]}
      />
    ),
    caption: 'A 145-től a 154-ig minden egész szám (a pontok) 150-re kerekedik. A 145 még ide tartozik (teli pont), a 155 már nem (üres karika).',
  },
  {
    type: 'rule',
    title: 'Mely egész számok kerekített értéke ez?',
    body: `| Kerekített érték | mire kerekítettünk? | legkisebb szám | legnagyobb szám | hány egész szám? |
|---|---|---|---|---|
| 150 | tízesekre | 145 | 154 | 10 |
| 700 | százasokra | 650 | 749 | 100 |
| 3000 | ezresekre | 2500 | 3499 | 1000 |

- A **legkisebb** szám a lépésköz **felével kisebb** a kerekített értéknél ($150 - 5 = 145$, $700 - 50 = 650$).
- A **legnagyobb** egész szám **eggyel kisebb**, mint a lépésköz felével nagyobb szám ($150 + 5 = 155$, de a 155 már 160-ra kerekedne, ezért a legnagyobb a 154).`,
  },
  {
    type: 'mistake',
    title: '„A legnagyobb ilyen szám a 155”',
    wrong: `„A 150-re a 145-től a 155-ig kerekednek a számok, tehát a legnagyobb ilyen szám a 155.”`,
    why: `A 155 döntő jegye 5, ezért felfelé kerekítjük: $155 \\approx 160$. A felső határ már a **következő** kerek tízeshez tartozik.`,
    right: `A legnagyobb egész szám, amelynek tízesekre kerekített értéke 150, a **154**.`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `Ha nemcsak egész számok jöhetnek szóba, akkor **minden** szám jó a 145-től (vele együtt) a 155-ig (de nélküle): a 147,8 vagy a 154,99 is 150-re kerekedik tízesekre. Ezt egyenlőtlenséggel így írjuk:

$$
145 \\le x < 155
$$

Tizedes törtnél ugyanígy gondolkodunk. Mely számok tizedre kerekített értéke **3,5**? A lépésköz 0,1, ennek fele 0,05, tehát $3{,}45 \\le x < 3{,}55$. A 3,45 még 3,5-re kerekedik, a 3,55 már 3,6-ra.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <RoundingInterval
        from={3.4}
        to={3.6}
        step={0.01}
        lo={3.45}
        hi={3.55}
        dots={0.01}
        centerLabel="tizedre kerekítve: 3,5"
        labels={[
          { value: 3.4, label: '3,4' },
          { value: 3.45, label: '3,45', strong: true },
          { value: 3.5, label: '3,5' },
          { value: 3.55, label: '3,55', strong: true },
          { value: 3.6, label: '3,6' },
        ]}
      />
    ),
    caption: 'A pontok a két tizedesjegyű számokat jelölik: a legkisebb ilyen szám a 3,45, a legnagyobb a 3,54.',
  },
  {
    type: 'rule',
    title: 'A kerekített érték határai egyenlőtlenséggel',
    levels: NYOLCADIK,
    body: `Ha a kerekítés lépésköze $d$ (tízesekre 10, egészre 1, tizedre 0,1, századra 0,01), és a kerekített érték $K$, akkor az eredeti szám:

$$
K - \\frac{d}{2} \\le x < K + \\frac{d}{2}
$$

A **bal** végpont hozzátartozik (azt felfelé kerekítjük $K$-ra), a **jobb** végpont nem (az már a következő kerek számra kerül).

*Szemléltetés:* ha $x$ egészre kerekítve 7, akkor $6{,}5 \\le x < 7{,}5$. Ebben a szakaszban egyetlen egész szám van (a 7); a legkisebb egy tizedesjegyű szám a 6,5, a legnagyobb a 7,4. **Legnagyobb szám** viszont nincs: a 7,49, a 7,499, a 7,4999… mind jó, de a 7,5 már nem.`,
  },

  // ── 6. Számjegyes feladatok ────────────────────────────────
  { type: 'section', title: 'Számjegyes feladatok kerekítéssel' },
  {
    type: 'text',
    body: `A felvételin gyakran a kerekítés **feltételként** jelenik meg: „Melyik a legnagyobb páratlan szám, amelynek tízesekre kerekített értéke 150?” vagy „Rakd ki a kártyákból a legnagyobb számot, amelynek ezresekre kerekített értéke 5000!” Ilyenkor nem kell találgatni, van biztos módszer.`,
  },
  {
    type: 'rule',
    title: 'Két lépésben',
    body: `1. **Határok:** írd fel, mely számok jöhetnek szóba a kerekítés miatt (visszafelé kerekítés: 150 → 145…154).
2. **Feltételek:** ezek közül válaszd ki a többi feltételnek (páros, páratlan, különböző jegyek, kártyák) megfelelőket. A **legnagyobbat** a felső határtól lefelé, a **legkisebbet** az alsó határtól felfelé haladva keresd.

*Szemléltetés:* a legnagyobb páratlan szám, amelynek tízesekre kerekített értéke 150: a felső határtól indulva a 154 páros, a **153** páratlan. A legkisebb páros ilyen szám: a 145 páratlan, a **146** páros.`,
  },
  {
    type: 'text',
    body: `**Számkártyáknál** is a határokkal kezdj: ezek sokszor már az **első jegyeket** eldöntik. Ha például egy négyjegyű szám ezresekre kerekítve 5000, akkor 4500 és 5499 között van, vagyis 4-gyel kezdődik (és a második jegye legalább 5), vagy 5-tel kezdődik (és a második jegye legfeljebb 4). Ezután már csak a maradék kártyákat kell jól elrendezni.`,
  },

  // ── 7. Becslés ─────────────────────────────────────────────
  { type: 'section', title: 'Becslés' },
  {
    type: 'definition',
    term: 'Becslés',
    body: `**Becsléskor** a számokat úgy kerekítjük, hogy **fejben** könnyen számolhassunk velük, és így megkapjuk az eredmény **közelítő értékét**. A becslés nem helyettesíti a pontos számolást, hanem **ellenőrzi**: megmutatja, nagyjából mekkora eredményt várunk.`,
  },
  {
    type: 'text',
    body: `*Szemléltetés:* $398 + 214 \\approx 400 + 200 = 600$. A pontos eredmény 612, ez közel van a 600-hoz. Ha valaki 512-t vagy 6120-at kapna, a becslés rögtön jelezné, hogy hibázott.`,
  },
  {
    type: 'figure',
    figure: (
      <EstimateCompare
        rows={[
          { tag: 'pontos', expr: '398 + 214', result: '612' },
          { tag: 'becslés', expr: '400 + 200', result: '600', tone: 'est' },
        ]}
      />
    ),
    caption: 'A becslés fejben is megy, és közel van a pontos eredményhez.',
  },
  {
    type: 'rule',
    title: 'Hogyan kerekítsünk becsléskor?',
    body: `Úgy, hogy **fejben könnyű** legyen számolni. Legtöbbször a számok **legnagyobb helyiértékére** (az első jegyre) kerekítünk, de nem kötelező minden számot ugyanarra a helyiértékre kerekíteni.

*Szemléltetés:* $5012 - 1989 \\approx 5000 - 2000 = 3000$ (pontosan 3023).`,
  },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `**Mire jó a becslés?** Írásbeli összeadás, kivonás, szorzás után nézd meg: közel van-e az eredmény a becsült értékhez? Ha nagyon messze van, valószínűleg elfelejtettél egy átvitelt, vagy rossz helyre írtál egy jegyet. Ilyenkor számold újra!`,
  },
  {
    type: 'rule',
    title: 'Becslés szorzásnál és osztásnál',
    levels: FELSO,
    body: `- **Szorzás:** $49 \\cdot 21 \\approx 50 \\cdot 20 = 1000$ (pontosan 1029).
- **Osztás:** olyan számokra kerekíts, amelyek **jól oszthatók** egymással: $612 : 29 \\approx 600 : 30 = 20$ (pontosan kb. 21,1).

Ha az egyik számot felfelé, a másikat lefelé kerekíted, a két eltérés részben **kiegyenlíti** egymást (ezért jött ki az $50 \\cdot 20$ ilyen közel a $49 \\cdot 21$-hez).`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Tizedes törteknél** a becslés főleg a **tizedesvessző helyét** ellenőrzi:
- $0{,}48 \\cdot 61{,}3 \\approx 0{,}5 \\cdot 60 = 30$ (pontosan 29,424);
- $7{,}92 : 0{,}39 \\approx 8 : 0{,}4 = 20$ (pontosan kb. 20,3).

Ha az első szorzásnál 2,9424 vagy 294,24 jönne ki, a becslés azonnal jelzi, hogy a vessző rossz helyre került. Összetett kifejezésnél tagonként becsülj, és a végén add össze a becsült értékeket.`,
  },

  // ── 8. A helyzet dönt ──────────────────────────────────────
  { type: 'section', title: 'Felfelé vagy lefelé? Amikor a helyzet dönt', levels: FELSO },
  {
    type: 'text',
    levels: FELSO,
    body: `A szöveges feladatokban nem mindig a kerekítési szabály dönt. **110 diák** kirándul **50 személyes** buszokkal. $110 : 50 = 2{,}2$, ami a szabály szerint 2-re kerekedne, de két buszban csak 100 diák fér el! A maradék 10 diáknak is kell hely, ezért **3 busz** kell.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <CapacityBars count={3} capacity={50} total={110} unit="fő" itemLabel="busz" />,
    caption: 'Két busz tele van, de a harmadik busz is kell a maradék 10 diáknak.',
  },
  {
    type: 'text',
    levels: FELSO,
    body: `Fordított helyzet: **238 tojást** csomagolunk **10-es** dobozokba. Hány doboz lesz **tele**? $238 : 10 = 23{,}8$, a szabály szerint 24 lenne, de a 24. dobozba csak 8 tojás jut, az nincs tele. Tehát **23** tele doboz lesz.`,
  },
  {
    type: 'rule',
    title: 'Mikor melyik irányba?',
    levels: FELSO,
    body: `| Mit kérdez a feladat? | Kerekítés | Példa |
|---|---|---|
| Mennyi kell, hogy **minden(ki) elférjen**, mindenre **jusson**? | mindig **felfelé** | buszok, dobozok, festékes vödrök |
| Hány lesz **teljes** (tele)? Mire **elég** a pénz? | mindig **lefelé** | tele dobozok, hány füzetet vehetek |
| Csak egy **közelítő** érték kell | a **kerekítési szabály** szerint | „kb. hány lakosa van?” |

Szöveges feladatnál mindig gondold végig: **van-e értelme** a kerekített válasznak?`,
  },
  {
    type: 'rule',
    title: 'Kerekítés 5 forintra a boltban',
    levels: FELSO,
    body: `Magyarországon nincs forgalomban 1 és 2 forintos érme, ezért **készpénzes** fizetéskor a fizetendő végösszeget **5 forintra** kerekítik (kártyás fizetésnél nem). Az utolsó jegy szerint:

| utolsó jegy | 1, 2 | 3, 4, 5, 6, 7 | 8, 9 | 0 |
|---|---|---|---|---|
| mire kerekedik? | 0-ra (lefelé) | 5-re | a következő tízesre | marad |

*Szemléltetés:* 1232 Ft → 1230 Ft; 1233 Ft → 1235 Ft; 1238 Ft → 1240 Ft. Ez is a „közelebbi” elv: a 3-ra végződő összeg az 5-re végződőhöz van közelebb, a 8-ra végződő a következő kerek tízeshez.`,
  },

  // ── 9. Csapdák (8. osztály) ────────────────────────────────
  { type: 'section', title: 'Kerekítési csapdák: lánc és köztes kerekítés', levels: NYOLCADIK },
  {
    type: 'mistake',
    title: 'Lépcsőzetes (lánc) kerekítés',
    levels: NYOLCADIK,
    wrong: `„Kerekítsük a 2,445-öt tizedre: $2{,}445 \\approx 2{,}45 \\approx 2{,}5$.”`,
    why: `Tizedre kerekítésnél **csak a századok jegye** (itt 4) dönt. Az első lépésben kapott „felfelé” az ezredek jegyéből jött, és ez hamisan tolta tovább a számot. A 2,445 valójában a 2,4-hez van közelebb (0,045-tel tér el tőle, a 2,5-től 0,055-tel).`,
    right: `Mindig az **eredeti** számot kerekítsd, egy lépésben: $2{,}445 \\approx 2{,}4$. Ugyanígy az 1449 százasokra kerekítve 1400, és nem $1449 \\to 1450 \\to 1500$.`,
  },
  {
    type: 'rule',
    title: 'Kerekíts a számolás végén!',
    levels: NYOLCADIK,
    body: `Ha számolás **közben** kerekítünk, a kis eltérések összeadódnak, szorzásnál fel is nagyítódnak.

*Szemléltetés:* $3 \\cdot 2{,}46 = 7{,}38 \\approx 7{,}4$ (tizedre). Ha viszont előbb a 2,46-ot kerekítjük ($\\approx 2{,}5$), akkor $3 \\cdot 2{,}5 = 7{,}5$ jön ki, ami már **rossz** tizedre kerekített érték. Hasonlóan: $\\frac{2}{3} \\cdot 3 = 2$, de $0{,}67 \\cdot 3 = 2{,}01$.

Ezért számolj **pontos értékekkel** (ha kell, közönséges törtekkel), és csak a **végeredményt** kerekítsd a kért pontosságra.`,
  },
  {
    type: 'rule',
    title: 'Kerekített adatokkal számolt eredmény határai',
    levels: NYOLCADIK,
    body: `Két szakasz hosszát centiméterre (egészre) kerekítve mértük: $a \\approx 4$ cm és $b \\approx 7$ cm. Mennyi lehet a két szakasz együttes hossza?
- $3{,}5 \\le a < 4{,}5$ és $6{,}5 \\le b < 7{,}5$;
- a **legkisebb** lehetséges összeg: $3{,}5 + 6{,}5 = 10$;
- a **felső határ** $4{,}5 + 7{,}5 = 12$, de ezt az összeg nem éri el.

Tehát $10 \\le a + b < 12$. A „$4 + 7 = 11$ cm” csak azt jelenti, hogy az összeg **10 cm és 12 cm között** van: kerekített adatokból számolt eredmény maga is csak közelítő érték.`,
  },

  // ── Összefoglaló, önellenőrzés ─────────────────────────────
  {
    type: 'summary',
    levels: NEGYEDIK,
    items: [
      `Kerekítéskor a számot a hozzá **legközelebbi** kerek tízessel, százassal, ezressel helyettesítjük; jele: $\\approx$.`,
      `**A döntő jegy** a kerekítendő hely utáni jegy: **0–4** esetén lefelé, **5–9** esetén felfelé kerekítünk; utána 0-k következnek.`,
      `Pontosan középen felfelé kerekítünk: $345 \\approx 350$. A 9-es „átvisz”: $3961 \\approx 4000$.`,
      `A kerekített érték mindig a két **számszomszéd** közül a közelebbi.`,
      `**Visszafelé:** tízesekre kerekítve 150-et a **145…154** számok adnak (10 szám); a 155 már 160-ra kerekedik.`,
      `**Becslés:** $398 + 214 \\approx 400 + 200 = 600$. Ha a pontos eredmény nagyon messze van a becsléstől, számold újra!`,
    ],
  },
  { type: 'summary', levels: HATODIK, items: SUMMARY_FELSO },
  {
    type: 'summary',
    levels: NYOLCADIK,
    items: [
      ...SUMMARY_FELSO,
      `**Negatív számnál** a közelebbi kerek szám a cél: kerekítsd az abszolút értéket, és tartsd meg az előjelet ($-3{,}46 \\approx -3{,}5$).`,
      `**Határok:** $K$-ra kerekítve, $d$ lépésközzel: $K - \\frac{d}{2} \\le x < K + \\frac{d}{2}$.`,
      `**Ne kerekíts láncban** és ne számolás közben: mindig az eredeti, pontos értéket kerekítsd egy lépésben ($2{,}445 \\approx 2{,}4$).`,
    ],
  },
  {
    type: 'check',
    questions: [
      {
        question: `Mennyi a 4382 **tízesekre** kerekített értéke?`,
        options: ['4380', '4390', '4400'],
        correct: 0,
        feedback: `A döntő jegy az egyesek helyén álló 2, ezért lefelé kerekítünk: $4382 \\approx 4380$.`,
      },
      {
        question: `Melyik jegy dönt, ha **százasokra** kerekítünk?`,
        options: ['A százasok jegye', 'A tízesek jegye', 'Az egyesek jegye'],
        correct: 1,
        feedback: `Mindig a kerekítendő helyiérték **utáni** (tőle jobbra álló) jegy dönt; százasokra kerekítésnél ez a tízesek jegye.`,
      },
      {
        question: `Melyik a **legnagyobb** egész szám, amelynek tízesekre kerekített értéke 80?`,
        levels: NEGYEDIK,
        options: ['84', '85', '89'],
        correct: 0,
        feedback: `A 85 döntő jegye 5, ezért $85 \\approx 90$. A 80-ra kerekedő számok: 75, 76, …, 84; a legnagyobb a 84.`,
      },
      {
        question: `Mennyi a 3950 **százasokra** kerekített értéke?`,
        levels: NEGYEDIK,
        options: ['3900', '4000', '3000'],
        correct: 1,
        feedback: `A döntő jegy (tízesek) 5, ezért felfelé kerekítünk: a 39 százasból 40 százas lesz, $3950 \\approx 4000$.`,
      },
      {
        question: `Mennyi az 5,97 **tizedre** kerekített értéke?`,
        levels: FELSO,
        options: ['5,10', '6,0', '5,9'],
        correct: 1,
        feedback: `A döntő jegy (századok) 7, ezért felfelé: a 9 tizedből 10 tized, vagyis 1 egész lesz, $5{,}97 \\approx 6{,}0$ (nem „5,10”). A 0-t ki kell írni, mert az mutatja, hogy tizedre kerekítettünk; a 6 egészre kerekített értéknek látszana.`,
      },
      {
        question: `Melyik kérdésnél kell **mindig felfelé** kerekíteni?`,
        levels: FELSO,
        options: ['Hány doboz lesz tele?', 'Hány busz kell, hogy mindenki elférjen?', 'Kb. hány lakosa van a városnak?'],
        correct: 1,
        feedback: `Ha mindenkinek el kell férnie, a „maradék” utasoknak is kell egy busz, ezért felfelé kerekítünk. A tele dobozoknál lefelé, a lakosok számánál a szabály szerint kerekítünk.`,
      },
      {
        question: `Mennyi a −2,74 **tizedre** kerekített értéke?`,
        levels: NYOLCADIK,
        options: ['−2,7', '−2,8', '−3,0'],
        correct: 0,
        feedback: `A −2,74 a −2,7-től 0,04-dal, a −2,8-tól 0,06-dal tér el, tehát $-2{,}74 \\approx -2{,}7$ (az abszolút érték: $2{,}74 \\approx 2{,}7$).`,
      },
      {
        question: `Az $x$ szám egészre kerekítve 5. Melyik igaz biztosan?`,
        levels: NYOLCADIK,
        options: ['$4{,}5 \\le x < 5{,}5$', '$4{,}5 < x \\le 5{,}5$', '$4 \\le x \\le 5$'],
        correct: 0,
        feedback: `A 4,5 még 5-re kerekedik (felfelé), az 5,5 már 6-ra. Ezért a bal végpont benne van, a jobb nincs.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Lépésenként megoldott példák az egyszerűtől a felvételi szintig, tipikus hibákkal és pontozott felvételi feladatokkal.`,
  },
];
