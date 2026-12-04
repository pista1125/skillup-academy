import type { ExamType, LessonBlock } from '../../../types';
import {
  AsymmetryCompareBars,
  DiscountTagCard,
  MultiplierMachine,
  PriceChangeBar,
} from './figures';

// Szintek (ez az altéma a 6. és a 8. osztályos felvételin szerepel)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_HATODIK = [
  `**Mindig az eredeti érték a $100\\%$!** Ha egy ár megváltozik, az emelés vagy csökkentés százalékát mindig a *régi* árhoz viszonyítjuk, sosem az újhoz.`,
  `**Két külön kérdés az akcióknál:** *„Mennyivel változott?”* = maga a kedvezmény vagy emelés összege ($p\\%$); *„Mennyi lett az új ár?”* = az eredeti ár $(100 + p)\\%$-a vagy $(100 - p)\\%$-a.`,
  `**Százalékos változás megkeresése:** először számold ki a különbséget ($\\text{új ár} - \\text{eredeti ár}$), majd oszd el az **eredeti árral**: $\\frac{\\text{változás}}{\\text{eredeti}} \\cdot 100\\%$.`,
  `**Visszaszámolás következtetéssel:** ha $20\\%$ kedvezmény után $8000\\text{ Ft}$ a kabát, akkor a $8000\\text{ Ft}$ pontosan a $80\\%$-nak felel meg — innen $1\\% = 100\\text{ Ft}$, tehát az eredeti $100\\%$ ár $10\\,000\\text{ Ft}$!`,
  `**Tilos a visszafelé-csapda:** egy $20\\%$-os leértékelés előtti árat **nem** úgy kapunk vissza, hogy az akciós árhoz hozzáadunk $20\\%$-ot!`,
];

const SUMMARY_NYOLCADIK = [
  ...SUMMARY_HATODIK,
  `**Szorzó-módszer:** $+p\\%$ változás $\\implies$ szorzás $\\left(1 + \\frac{p}{100}\\right)$-zal (pl. $+20\\% \\to \\cdot 1{,}2$; $+5\\% \\to \\cdot 1{,}05$; $+120\\% \\to \\cdot 2{,}2$). $-p\\%$ változás $\\implies$ szorzás $\\left(1 - \\frac{p}{100}\\right)$-zal (pl. $-20\\% \\to \\cdot 0{,}8$; $-15\\% \\to \\cdot 0{,}85$).`,
  `**Visszaszámolás osztással:** ha ismered az új árat és a változás szorzóját, az eredeti érték $= \\text{új ár} : \\text{szorzó}$ (pl. $-20\\%$ után $: 0{,}8$; $+25\\%$ után $: 1{,}25$).`,
  `**Százalék vs. százalékpont:** két százalékos érték közvetlen különbsége a **százalékpont** ($10\\%$-ról $12\\%$-ra = $+2$ százalékpont), a relatív növekedés viszont $\\frac{2}{10} = +20\\%$.`,
  `**Relatív összehasonlítás aszimmetriája:** ha $A$ értéke $25\\%$-kal több $B$-nél ($A = 1{,}25 B$), akkor $B$ értéke **nem** $25\\%$-kal, hanem $20\\%$-kal kevesebb $A$-nál ($B = 0{,}8 A$)!`,
];

/**
 * 5.5 Százalékos változás: növekedés, csökkenés, akció – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői pontosan idézik – módosításkor ott is igazítsd!
 */
export const valtozasTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: HATODIK,
    body: `Az **5.4**-es leckében megtanultuk a százalékszámítás három alapkérdését ($P$, $A$, $p\\%$). A való életben és a 6. osztályos felvételi szöveges feladataiban a százalék leggyakrabban **árváltozásként** jelenik meg: egy bolti akcióban leértékelik a cipőt, vagy megemelik a belépőjegy árát. Ebben a leckében megtanuljuk, hogyan számoljuk ki egy lépésben a változás összegét, az új árat, a változás százalékát, sőt azt is, hogyan következtessünk vissza az eredeti árra!`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos központi írásbeli **6. feladata** nagyon gyakran ár- és akciószámítást, áremelést, illetve relatív összehasonlítást kér, ahol a számolás menetét is le kell írni. Az 5.4 alapjaira építve itt bevezetjük a **szorzó-módszert**, amellyel a növekedés és csökkenés egyetlen szorzássá (visszafelé pedig egyetlen osztássá) rövidül — és tisztázzuk a két legnagyobb vizsgabuktatót: a **százalék vs. százalékpont** különbséget és az **összehasonlítás aszimmetriáját**.`,
  },

  // ── 1. A százalékos változás alapgondolata: az eredeti érték a 100% ──
  { type: 'section', title: 'A százalékos változás alapgondolata: az eredeti érték a 100%' },
  {
    type: 'definition',
    term: 'Százalékos változás és az alap szerepe',
    body: `Amikor egy mennyiség (ár, tömeg, népesség, megtakarítás) megváltozik, **mindig a kiindulási (eredeti) érték a $100\\%$**!
- **Növekedés (áremelés, kamat, többlet):** az eredeti $100\\%$-hoz hozzáadódik $p\\%$, így az új érték $(100 + p)\\%$ lesz.
- **Csökkenés (leértékelés, akció, fogyás):** az eredeti $100\\%$-ból levonódik $p\\%$, így az új érték $(100 - p)\\%$ lesz.`,
  },
  {
    type: 'figure',
    figure: <PriceChangeBar direction="decrease" percent={20} originalLabel="10 000 Ft" newLabel="8 000 Ft" diffLabel="−2 000 Ft" />,
    caption: 'Egy $20\\%$-os akció vizuális képe: az eredeti ár a teljes $100\\%$ sáv, a kedvezmény levág belőle $20\\%$-ot, így az akciós ár $80\\%$ marad.',
  },
  {
    type: 'figure',
    figure: <PriceChangeBar direction="increase" percent={25} originalLabel="12 000 Ft" newLabel="15 000 Ft" diffLabel="+3 000 Ft" title="Százalékos növekedés: az eredeti ár fölé +25% épül" />,
    caption: 'Áremeléskor a $100\\%$-os alap fölé épül a $+25\\%$ többlet, így az új ár az eredeti $125\\%$-a lesz.',
  },
  {
    type: 'tip',
    title: 'Mindig két dolgot kérdezhetnek: a változást vagy az új értéket!',
    body: `Olvasd el figyelmesen a kérdés végét! Ugyanannál az akciónál teljesen más a két kérdés válasza:
- *„Hány forint a kedvezmény?”* $\\to$ **csak a változás** összegét kérdezi (pl. az eredeti ár $20\\%$-át).
- *„Mennyibe kerül most (akciósan) a termék?”* $\\to$ **az új árat** kérdezi (az eredeti ár $80\\%$-át).`,
  },

  // ── 2. Áremelés és akció egy lépésben ──────────────────────
  { type: 'section', title: 'Áremelés és akció egy lépésben' },
  {
    type: 'rule',
    title: 'Két biztos út az új ár kiszámítására',
    body: `Tegyük fel, hogy egy $15\\,000\\text{ Ft}$-os kabát árát **$20\\%$-kal csökkentik** (akció). Két úton is eljuthatsz az új árig:

1. **Két lépésben (előbb a változás, majd kivonás/összeadás):**
   - A $20\\%$ kedvezmény összege: $15\\,000$-nek a $20\\%$-a $= 15\\,000 : 5 = 3000\\text{ Ft}$.
   - Az új ár: $15\\,000 - 3000 = 12\\,000\\text{ Ft}$.

2. **Egy lépésben (közvetlenül az új százalékkal):**
   - A $20\\%$ levonás után az új ár az eredeti $100\\% - 20\\% = 80\\%$-a marad.
   - Az $1\\%$ értéke $15\\,000 : 100 = 150\\text{ Ft}$, így a $80\\%$ pontosan $80 \\cdot 150 = 12\\,000\\text{ Ft}$ (vagy törtrésszel: $\\frac{4}{5} \\cdot 15\\,000 = 12\\,000\\text{ Ft}$).`,
  },
  {
    type: 'figure',
    figure: <DiscountTagCard itemName="Téli kabát" originalPrice="15 000 Ft" changeLabel="−20%" finalPrice="12 000 Ft" mode="discount" />,
    caption: 'Az árcédula három összefüggő adata: az eredeti ár ($100\\%$), a változás mértéke ($-20\\%$) és az akciós ár ($80\\%$).',
  },
  {
    type: 'text',
    body: `**Áremelésnél és kamatnál** ugyanígy járunk el, csak a százalékot **hozzáadjuk** a $100\\%$-hoz:
- Ha egy $5000\\text{ Ft}$-os póló ára $20\\%$-kal csökken: a kedvezmény $1000\\text{ Ft}$, az új ár $4000\\text{ Ft}$ ($80\\%$).
- Ha egy fizetés $10\\%$-kal nő: az új fizetés az eredetinek a $100\\% + 10\\% = 110\\%$-a lesz.
- Ha $100\\,000\\text{ Ft}$-ot teszünk a bankba évi $5\\%$-os kamatra: egy év múlva $100\\,000 + 5000 = 105\\,000\\text{ Ft}$-unk lesz ($105\\%$).`,
  },
  {
    type: 'mistake',
    title: 'Összekeveri a kedvezményt az akciós árral',
    wrong: `„Egy $6000\\text{ Ft}$-os társasjátékra $25\\%$ kedvezmény van. Mennyibe kerül a játék?” — Diák válasza: $6000 : 4 = 1500\\text{ Ft}$.`,
    why: `Az $1500\\text{ Ft}$ csak a **kedvezmény összege** (amit elengednek az árból), nem pedig az, amit a pénztárnál fizetni kell!`,
    right: `Az akciós ár: $6000 - 1500 = 4500\\text{ Ft}$ (vagy közvetlenül a $75\\%$-ot, azaz a $\\frac{3}{4}$ részt számoljuk: $3 \\cdot 1500 = 4500\\text{ Ft}$).`,
  },

  // ── 3. Hány százalékkal változott az ár? ───────────────────
  { type: 'section', title: 'Hány százalékkal változott az ár?' },
  {
    type: 'rule',
    title: 'A százalékos változás képlete: a különbséget az EREDETIHEZ hasonlítjuk',
    body: `Ha ismerjük a régi és az új értéket, három lépésben kapjuk meg a változás százalékát:
1. **Számold ki a változás nagyságát:** $\\text{változás} = \\lvert \\text{új érték} - \\text{eredeti érték} \\rvert$.
2. **Oszd el az EREDETI értékkel** (mert mindig az eredeti a $100\\%$!): $\\frac{\\text{változás}}{\\text{eredeti érték}}$.
3. **Alakítsd százalékká** (szorozd $100\\%$-kal, vagy bővítsd $100$-adokra):

$$
p\\% = \\frac{\\text{változás}}{\\text{eredeti érték}} \\cdot 100\\%
$$

**Példa:** Egy kabát árát $12\\,000\\text{ Ft}$-ról $15\\,000\\text{ Ft}$-ra emelték.
- Az emelés összege: $15\\,000 - 12\\,000 = 3000\\text{ Ft}$.
- Az eredeti ár a $100\\%$, tehát az arány: $\\frac{3000}{12\\,000} = \\frac{1}{4} = 25\\%$. Az áremelés tehát **$25\\%$-os** volt!`,
  },
  {
    type: 'mistake',
    title: 'Az új értékkel oszt az eredeti helyett',
    wrong: `„Egy könyv ára $2500\\text{ Ft}$-ról $2000\\text{ Ft}$-ra csökkent. Hány százalékos a kedvezmény?” — Diák számolása: $\\frac{500}{2000} = \\frac{1}{4} = 25\\%$.`,
    why: `A $2000\\text{ Ft}$ már a *leértékelt* ár! A kedvezményt viszont mindig az **eredeti ($2500\\text{ Ft}$-os) árból** számolják.`,
    right: `A csökkenés $500\\text{ Ft}$, az eredeti ár $2500\\text{ Ft}$: $\\frac{500}{2500} = \\frac{1}{5} = 20\\%$. A kedvezmény tehát $20\\%$-os.`,
  },

  // ── 4. Visszaszámolás az eredeti árra következtetéssel ──────
  { type: 'section', title: 'Visszaszámolás az eredeti árra következtetéssel' },
  {
    type: 'rule',
    title: 'Következtetés az új százalékról a 100%-ra',
    body: `Sok feladatban az **új árat** és a **változás százalékát** adják meg, és az **eredeti árat ($100\\%$)** kérdezik. Ilyenkor a megadott ár **nem a $100\\%$**, hanem annál több vagy kevesebb!

**Lépések következtetéssel:**
1. Írd fel, hány százaléka az új érték az eredetinek ($100\\% - p\\%$ vagy $100\\% + p\\%$).
2. Számolj vissza **$1\\%$-ra** (vagy egy kényelmes közös részre, pl. $10\\%$-ra vagy $20\\%$-ra).
3. Szorozz fel **$100\\%$-ra**!

**Példa:** Egy termék ára $20\\%$-os leértékelés után $8000\\text{ Ft}$. Mennyi volt az eredeti ár?
- A $20\\%$-os csökkentés miatt a $8000\\text{ Ft}$ az eredeti ár $100\\% - 20\\% = 80\\%$-a.
- Ha $80\\% = 8000\\text{ Ft}$, akkor $1\\% = 8000 : 80 = 100\\text{ Ft}$ (vagy $10\\% = 1000\\text{ Ft}$).
- Az eredeti ár ($100\\%$): $100 \\cdot 100 = 10\\,000\\text{ Ft}$.`,
  },
  {
    type: 'mistake',
    title: 'A 20%-os leértékelést 20%-os hozzáadással próbálja visszacsinálni',
    wrong: `„Egy cipő $20\\%$ kedvezmény után $8000\\text{ Ft}$. Akkor eredetileg biztosan $8000 + 8000$-nek a $20\\%$-a $= 8000 + 1600 = 9600\\text{ Ft}$ volt!”`,
    why: `A $20\\%$-os kedvezményt az **eredeti (nagyobb)** árból vonták le, ezért az több volt, mint a $8000\\text{ Ft}$ $20\\%$-a! Ellenőrizd: ha $9600\\text{ Ft}$-ból leveszel $20\\%$-ot ($1920\\text{ Ft}$-ot), akkor $7680\\text{ Ft}$-ot kapsz, **nem** $8000\\text{ Ft}$-ot!`,
    right: `Mindig abból indulj ki, hogy a $8000\\text{ Ft}$ az eredeti ár **$80\\%$-a**. Innen $1\\% = 100\\text{ Ft}$, az eredeti ár pedig $10\\,000\\text{ Ft}$. (Ellenőrzés: $10\\,000 - 2000 = 8000\\text{ Ft}$.)`,
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `**Ugyanez növekedés esetén is működik:** ha egy raktárban $15\\%$ megromlott, és $510\\text{ kg}$ jó krumpli maradt, akkor az $510\\text{ kg}$ a teljes készlet $85\\%$-a ($1\\% = 510 : 85 = 6\\text{ kg} \\implies 100\\% = 600\\text{ kg}$). Ha pedig $10\\%$-os áremelés után $6600\\text{ Ft}$ egy könyv, akkor a $6600\\text{ Ft}$ a $110\\%$-a az eredetinek ($10\\% = 6600 : 11 = 600\\text{ Ft} \\implies 100\\% = 6000\\text{ Ft}$).`,
  },

  // ── 5. Szorzó-módszer és osztásos visszaszámolás (8. osztály) ──
  { type: 'section', title: 'Szorzó-módszer és osztásos visszaszámolás', levels: NYOLCADIK },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'A növekedési és csökkenési szorzó (k)',
    body: `A 8. osztályos felvételin időt és számolási hibát takarítasz meg, ha a százalékos változást **egyetlen tizedestört-szorzóvá** alakítod:
- **Növekedés $+p\\%$ esetén:** $100\\% + p\\% \\implies$ a szorzó **$k = 1 + \\frac{p}{100}$**
- **Csökkenés $-p\\%$ esetén:** $100\\% - p\\% \\implies$ a szorzó **$k = 1 - \\frac{p}{100}$**

| Változás | Új százalék | Szorzó ($k$) | Példa $1000\\text{ Ft}$-ra |
|---|---|---|---|
| $+20\\%$ | $120\\%$ | $\\cdot 1{,}2$ | $1000 \\cdot 1{,}2 = 1200\\text{ Ft}$ |
| $+5\\%$ | $105\\%$ | $\\cdot 1{,}05$ | $1000 \\cdot 1{,}05 = 1050\\text{ Ft}$ |
| $+120\\%$ | $220\\%$ | $\\cdot 2{,}2$ | $1000 \\cdot 2{,}2 = 2200\\text{ Ft}$ |
| $-20\\%$ | $80\\%$ | $\\cdot 0{,}8$ | $1000 \\cdot 0{,}8 = 800\\text{ Ft}$ |
| $-15\\%$ | $85\\%$ | $\\cdot 0{,}85$ | $1000 \\cdot 0{,}85 = 850\\text{ Ft}$ |
| $-7{,}5\\%$ | $92{,}5\\%$ | $\\cdot 0{,}925$ | $1000 \\cdot 0{,}925 = 925\\text{ Ft}$ |`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <MultiplierMachine />,
    caption: 'A szorzó-gép elve: ha előre $1{,}20$-szal szorzunk ($+20\\%$), visszafelé $1{,}20$-szal **osztunk** — sosem $0{,}80$-nal szorzunk!',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Visszaszámolás az eredeti értékre osztással',
    body: `Mivel $\\text{új érték} = \\text{eredeti érték} \\cdot k$, az ellentétes művelet az **osztás** $k$-val:

$$
\\text{eredeti érték} = \\frac{\\text{új érték}}{k}
$$

- **Példa (áremelés után):** Egy kerékpár ára $25\\%$-os emelés után $75\\,000\\text{ Ft}$. A szorzó $1{,}25$, így az eredeti ár: $75\\,000 : 1{,}25 = 60\\,000\\text{ Ft}$.
- **Példa (leértékelés után):** A $20\\%$-os akció után $8000\\text{ Ft}$ a kabát. A szorzó $0{,}8$, így az eredeti ár: $8000 : 0{,}8 = 10\\,000\\text{ Ft}$.
- **Példa (szorzó $\\to$ százalék):** Ha két szám aránya $\\frac{\\text{új}}{\\text{eredeti}} = 1{,}35$, akkor a növekedés $+35\\%$; ha $0{,}72$, akkor a változás $0{,}72 - 1 = -0{,}28$, vagyis $-28\\%$.`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'A +5% szorzója 1,5 helyett 1,05!',
    wrong: `„$100\\,000\\text{ Ft}$ évi $5\\%$-os kamatra $100\\,000 \\cdot 1{,}5 = 150\\,000\\text{ Ft}$ lesz.”`,
    why: `Az $1{,}5 = 150\\%$, ami **$+50\\%$** növekedést jelent! Az $5\\%$ ugyanis $0{,}05$, nem $0{,}5$.`,
    right: `Az $5\\%$-os növekedés szorzója $1 + 0{,}05 = 1{,}05$, így $100\\,000 \\cdot 1{,}05 = 105\\,000\\text{ Ft}$.`,
  },

  // ── 6. Százalék vagy százalékpont? (8. osztály) ──────────
  { type: 'section', title: 'Százalék vagy százalékpont?', levels: NYOLCADIK },
  {
    type: 'definition',
    levels: NYOLCADIK,
    term: 'Százalék vs. százalékpont',
    body: `Amikor egy **már eleve százalékban megadott adat** (pl. kamatláb, választási eredmény, oldat töménysége, áfa) változik, két teljesen különböző módon írhatjuk le a változást:
- **Százalékpont (abszolút különbség):** egyszerűen kivonjuk a két százalékszámot egymásból!
- **Százalék (relatív változás):** az eredeti százalékértéket tekintjük $100\\%$ alapnak, és ehhez viszonyítva számoljuk a változást!`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `Nézzünk egy klasszikus vizsgapéldát: egy bankban a kamat **$10\\%$-ról $12\\%$-ra** emelkedett.

| Kérdés | Számítás | Eredmény |
|---|---|---|
| Hány **százalékponttal** nőtt a kamat? | $12 - 10 = 2$ | **$+2$ százalékponttal** |
| Hány **százalékkal** nőtt a kamat? | $\\frac{12 - 10}{10} \\cdot 100\\% = \\frac{2}{10} \\cdot 100\\%$ | **$+20\\%$-kal** |

Láthatod, mekkora a különbség a két szám ($2$ vs. $20$) között! A hírekben és a felvételi szöveges feladatokban ezért mindig figyelj, melyik szót írják: *„százalékpont”* vagy *„százalék”*.`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Összekeveri a százalékpontot a százalékkal',
    wrong: `„Egy párt támogatottsága $20\\%$-ról $25\\%$-ra nőtt, tehát $5\\%$-kal nőtt a támogatottsága.”`,
    why: `A $25 - 20 = 5$ a két százalék közötti közvetlen különbség, vagyis **$5$ százalékpont**. A relatív növekedés az eredeti $20$-hoz képest $\\frac{5}{20} = 25\\%$!`,
    right: `Helyesen: a támogatottság **$5$ százalékponttal** (azaz relatíve **$25\\%$-kal**) nőtt.`,
  },

  // ── 7. Relatív összehasonlítás aszimmetriája (8. osztály) ───
  { type: 'section', title: 'Relatív összehasonlítás aszimmetriája', levels: NYOLCADIK },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Miért nem egyenlő a „+25%-kal több” és a „−25%-kal kevesebb”?',
    body: `A magyar nyelvben a *„hány százalékkal több / kevesebb valamelyik a másiknál”* kifejezésben **mindig az a $100\\%$ alap, akihez hasonlítunk** (a *„-nál / -nél”* ragos szó!):
- *„$A$ értéke **$25\\%$-kal több $B$-nél**”* $\\implies$ itt **$B$ a $100\\%$**! Tehát $A = 1{,}25 \\cdot B = \\frac{5}{4}B$.
- *„$B$ értéke **hány százalékkal kevesebb $A$-nál**?”* $\\implies$ most már **$A$ a $100\\%$**! A különbség ugyanannyi, de már $A$-val osztunk:

$$
\\frac{A - B}{A} = \\frac{5 - 4}{5} = \\frac{1}{5} = 20\\%
$$

Tehát: **$A$ $25\\%$-kal több $B$-nél $\\iff B$ $20\\%$-kal kevesebb $A$-nál!**`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <AsymmetryCompareBars />,
    caption: 'A különbség mindkét irányban pontosan $1$ rész: $B$-hez ($4$ rész) képest $+\\frac{1}{4} = +25\\%$, míg $A$-hoz ($5$ rész) képest $-\\frac{1}{5} = -20\\%$.',
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Gyors támpont a leggyakoribb aszimmetrikus párokhoz',
    body: `Ha két mennyiséget oda-vissza hasonlítasz össze, a különbség aránya **egységrészekkel** azonnal látszik:
- $A$ **$100\\%$-kal több** $B$-nél ($2:1$) $\\iff B$ **$50\\%$-kal kevesebb** $A$-nál.
- $A$ **$50\\%$-kal több** $B$-nél ($3:2$) $\\iff B$ **$33\\frac{1}{3}\\%$-kal kevesebb** $A$-nál.
- $A$ **$25\\%$-kal több** $B$-nél ($5:4$) $\\iff B$ **$20\\%$-kal kevesebb** $A$-nál.
- $A$ **$25\\%$-kal kevesebb** $B$-nél ($3:4$) $\\iff B$ **$33\\frac{1}{3}\\%$-kal több** $A$-nál.`,
  },

  // ── Összefoglalás ──────────────────────────────────────────
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés ───────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Egy $5000\\text{ Ft}$-os pólóra $20\\%$ kedvezmény jár. Mennyi az **akciós ár**?`,
        options: ['$1000\\text{ Ft}$', '$4000\\text{ Ft}$', '$4800\\text{ Ft}$'],
        correct: 1,
        feedback: `A $20\\%$ kedvezmény $5000 \\cdot 0{,}2 = 1000\\text{ Ft}$, így az akciós ár $5000 - 1000 = 4000\\text{ Ft}$ (az eredeti ár $80\\%$-a).`,
      },
      {
        question: `Egy hátizsák ára $8000\\text{ Ft}$-ról $10\\,000\\text{ Ft}$-ra emelkedett. Hány százalékos volt az áremelés?`,
        options: ['$20\\%$', '$25\\%$', '$80\\%$'],
        correct: 1,
        feedback: `Az emelés $2000\\text{ Ft}$. Mindig az **eredeti ár** ($8000\\text{ Ft}$) a $100\\%$: $\\frac{2000}{8000} = \\frac{1}{4} = 25\\%$.`,
      },
      {
        question: `Egy roller $25\\%$ leértékelés után $15\\,000\\text{ Ft}$-ba kerül. Mennyi volt az **eredeti ára**?`,
        levels: HATODIK,
        options: ['$18\\,750\\text{ Ft}$', '$20\\,000\\text{ Ft}$', '$19\\,000\\text{ Ft}$'],
        correct: 1,
        feedback: `A $15\\,000\\text{ Ft}$ az eredeti ár $100\\% - 25\\% = 75\\%$-a ($\\frac{3}{4}$ része). Így $\\frac{1}{4}$ rész $= 5000\\text{ Ft}$, az eredeti ár pedig $4 \\cdot 5000 = 20\\,000\\text{ Ft}$.`,
      },
      {
        question: `Ha egy mennyiség **$5\\%$-kal csökken**, melyik szorzóval kapjuk meg az új értékét?`,
        levels: NYOLCADIK,
        options: ['$\\cdot 0{,}5$', '$\\cdot 0{,}95$', '$\\cdot 1{,}05$'],
        correct: 1,
        feedback: `$100\\% - 5\\% = 95\\% = 0{,}95$. (A $0{,}5$ az $50\\%$-os csökkenés lenne!)`,
      },
      {
        question: `Egy hitel kamata $6\\%$-ról $9\\%$-ra nőtt. Hány **százalékkal** (relatíve) emelkedett a kamat?`,
        levels: NYOLCADIK,
        options: ['$3\\%$-kal', '$50\\%$-kal', '$33{,}3\\%$-kal'],
        correct: 1,
        feedback: `A növekedés $3$ **százalékpont**, ami az eredeti $6\\%$-hoz viszonyítva $\\frac{3}{6} = 50\\%$-os relatív emelkedés.`,
      },
      {
        question: `Peti $25\\%$-kal több pontot szerzett, mint Marci. Hány százalékkal kevesebb Marci pontszáma Petiénél?`,
        levels: NYOLCADIK,
        options: ['$25\\%$-kal', '$20\\%$-kal', '$15\\%$-kal'],
        correct: 1,
        feedback: `Ha Marci $4$ rész, Peti $5$ rész. A különbség $1$ rész, ami Peti $5$ részéhez képest $\\frac{1}{5} = 20\\%$.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a lépésről lépésre megoldott árazási, visszaszámolási és összehasonlítási feladatokat!`,
  },
];
