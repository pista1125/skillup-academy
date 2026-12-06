import type { ExamType, LessonBlock } from '../../../types';
import {
  AsymmetryCompareBars,
  ChangeRateFormulaVisual,
  DiscountTagCard,
  MultiplierMachine,
  PercentVsPercentagePointChart,
  PriceChangeBar,
  ReverseInferenceBar,
  VatBreakdownDiagram,
} from './figures';

// Szintek (ez az altéma a 6. és a 8. osztályos felvételin szerepel)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_HATODIK = [
  `**Mindig az eredeti érték a $100\\%$!** Ha egy ár megváltozik, az emelés vagy csökkentés százalékát mindig a *régi* árhoz viszonyítjuk, sosem az újhoz.`,
  `**Áremelés és növekedés:** az eredeti $100\\%$-hoz hozzáadjuk a $p\\%$-ot, így az új érték $(100 + p)\\%$ lesz (pl. $+15\\% \\implies 115\\%$).`,
  `**Akció és csökkenés:** két külön kérdést figyelj! *„Mennyi a kedvezmény?”* $= p\\%$; *„Mennyi az akciós ár?”* $= (100 - p)\\%$.`,
  `**Százalékos változás megkeresése:** először számold ki a különbséget ($\\lvert\\text{új} - \\text{eredeti}\\rvert$), majd oszd el az **eredeti árral**: $\\frac{\\text{változás}}{\\text{eredeti}} \\cdot 100\\%$.`,
  `**Visszaszámolás következtetéssel:** ha $20\\%$ kedvezmény után $8000\\text{ Ft}$ a kabát, akkor a $8000\\text{ Ft}$ pontosan a $80\\%$-nak felel meg — innen $10\\% = 1000\\text{ Ft}$, tehát az eredeti $100\\%$ ár $10\\,000\\text{ Ft}$!`,
  `**Tilos a visszafelé-csapda:** egy $20\\%$-os leértékelés előtti árat **nem** úgy kapunk vissza, hogy az akciós árhoz hozzáadunk $20\\%$-ot!`,
];

const SUMMARY_NYOLCADIK = [
  ...SUMMARY_HATODIK,
  `**Szorzó-módszer:** $+p\\%$ változás $\\implies$ szorzás $\\left(1 + \\frac{p}{100}\\right)$-zal (pl. $+20\\% \\to \\cdot 1{,}2$; $+5\\% \\to \\cdot 1{,}05$; $+120\\% \\to \\cdot 2{,}2$). $-p\\%$ változás $\\implies$ szorzás $\\left(1 - \\frac{p}{100}\\right)$-zal (pl. $-20\\% \\to \\cdot 0{,}8$; $-15\\% \\to \\cdot 0{,}85$).`,
  `**Visszaszámolás osztással:** ha ismered az új árat és a változás szorzóját, az eredeti érték $= \\text{új ár} : \\text{szorzó}$ (pl. $-20\\%$ után $: 0{,}8$; $+25\\%$ után $: 1{,}25$).`,
  `**ÁFA, nettó és bruttó ár:** $27\\%$ ÁFA esetén $\\text{bruttó} = \\text{nettó} \\cdot 1{,}27$, visszafelé pedig $\\text{nettó} = \\text{bruttó} : 1{,}27$ (SOSEM $\\text{bruttó} \\cdot 0{,}73$!).`,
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
    body: `Az **5.4**-es leckében megtanultuk a százalékszámítás három alapkérdését ($P$, $A$, $p\\%$). A való életben és a 6. osztályos felvételi szöveges feladataiban a százalék leggyakrabban **árváltozásként** jelenik meg: egy bolti akcióban leértékelik a cipőt, vagy megemelik a belépőjegy árát. Ebben a leckében megtanuljuk, hogyan számoljuk ki egy lépésben az áremelést és az akciót, hogyan határozzuk meg a változás százalékát, sőt azt is, hogyan következtessünk vissza az eredeti árra!`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos központi írásbeli **6. feladata** nagyon gyakran ár- és akciószámítást, áremelést, ÁFA-számítást, illetve relatív összehasonlítást kér, ahol a számolás menetét is le kell írni. Az 5.4 alapjaira építve itt bevezetjük a **szorzó-módszert**, amellyel a növekedés és csökkenés egyetlen szorzássá (visszafelé pedig egyetlen osztássá) rövidül — és tisztázzuk a legnagyobb vizsgabuktatókat: a **27%-os ÁFA visszaszámolását**, a **százalék vs. százalékpont** különbséget és az **összehasonlítás aszimmetriáját**.`,
  },

  // ── 1. A százalékos változás alapgondolata: mindig az eredeti érték a 100% ──
  { type: 'section', title: 'A százalékos változás alapgondolata: mindig az eredeti érték a 100%' },
  {
    type: 'definition',
    term: 'Százalékos változás és az alap szerepe',
    body: `Amikor egy mennyiség (ár, tömeg, népesség, megtakarítás, pontszám) megváltozik, **mindig a kiindulási (eredeti) érték a $100\\%$**!
- **Növekedés (áremelés, kamat, többlet):** az eredeti $100\\%$-hoz hozzáadódik $p\\%$, így az új érték $(100 + p)\\%$ lesz.
- **Csökkenés (leértékelés, akció, fogyás):** az eredeti $100\\%$-ból levonódik $p\\%$, így az új érték $(100 - p)\\%$ lesz.
- **Változatlan érték:** $0\\%$ változás esetén az új érték az eredeti $100\\%$-a marad.`,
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
    type: 'text',
    body: `**Gyors áttekintő: mit jelentenek a szöveges feladatok kulcsszavai?**

| Változás típusa | Tipikus szavak a szövegben | Új érték az eredetihez képest | Példa $1000\\text{ Ft}$-ra ($p = 20\\%$) |
|---|---|---|---|
| **Növekedés** | áremelés, drágulás, kamat, többlet, felár | $100\\% + p\\%$ | $120\\% = 1200\\text{ Ft}$ |
| **Csökkenés** | akció, leértékelés, kedvezmény, engedmény, romlás | $100\\% - p\\%$ | $80\\% = 800\\text{ Ft}$ |
| **Változatlan** | nem változik, eredeti ár | $100\\%$ | $100\\% = 1000\\text{ Ft}$ |`,
  },
  {
    type: 'tip',
    title: 'Mindig két dolgot kérdezhetnek: a változást vagy az új értéket!',
    body: `Olvasd el figyelmesen a kérdés végét! Ugyanannál az akciónál vagy emelésnél teljesen más a két kérdés válasza:
- *„Hány forint a kedvezmény / az emelés?”* $\\to$ **csak a változás** összegét kérdezi (az eredeti ár $p\\%$-át).
- *„Mennyibe kerül most (az emelés / akció után) a termék?”* $\\to$ **az új árat** kérdezi (az eredeti ár $(100 \\pm p)\\%$-át).`,
  },

  // ── 2. Áremelés és növekedés egy lépésben (százalékos többlet) ──
  { type: 'section', title: 'Áremelés és növekedés egy lépésben (százalékos többlet)' },
  {
    type: 'rule',
    title: 'Két biztos út áremelés és növekedés számítására',
    body: `Tegyük fel, hogy egy $40\\,000\\text{ Ft}$-os kerékpár árát **$15\\%$-kal megemelik**. Két úton is kiszámolhatod az új árat:

1. **Két lépésben (előbb a többlet, majd összeadás):**
   - A $15\\%$ emelés összege: $10\\% = 4000\\text{ Ft}$, $5\\% = 2000\\text{ Ft}$, tehát $15\\% = 6000\\text{ Ft}$.
   - Az új ár: $40\\,000 + 6000 = 46\\,000\\text{ Ft}$.

2. **Egy lépésben (közvetlenül a $(100 + p)\\%$-kal):**
   - A $15\\%$-os emelés után az új ár az eredeti $100\\% + 15\\% = 115\\%$-a lesz.
   - Az $1\\%$ értéke $40\\,000 : 100 = 400\\text{ Ft}$, így a $115\\%$ pontosan $115 \\cdot 400 = 46\\,000\\text{ Ft}$.`,
  },
  {
    type: 'figure',
    figure: <DiscountTagCard itemName="Kerékpár" originalPrice="40 000 Ft" changeLabel="+15%" finalPrice="46 000 Ft" mode="markup" />,
    caption: 'Áremelés árcédulán: az eredeti ár ($100\\%$) a $+15\\%$ többlettel $115\\%$-ra ($46\\,000\\text{ Ft}$-ra) nő.',
  },
  {
    type: 'text',
    body: `**További mindennapi növekedési példák:**
- **Fizetésemelés:** ha egy $240\\,000\\text{ Ft}$-os fizetés $10\\%$-kal nő, az új fizetés az eredeti $110\\%$-a: $240\\,000 + 24\\,000 = 264\\,000\\text{ Ft}$.
- **Éves banki kamat:** ha $100\\,000\\text{ Ft}$-ot teszünk a bankba évi $5\\%$-os kamatra, egy év múlva $100\\,000 + 5000 = 105\\,000\\text{ Ft}$-unk lesz ($105\\%$).
- **$100\\%$-nál nagyobb növekedés:** ha egy belépőjegy ára **$100\\%$-kal** nő, akkor az új ár $100\\% + 100\\% = 200\\%$, vagyis **kétszeresére** emelkedett! Ha **$150\\%$-kal** nő, akkor $250\\%$ ($2{,}5$-szeres) lesz.`,
  },
  {
    type: 'mistake',
    title: 'Összekeveri a „+100%-kal nő” és a „100%-ára nő” kifejezést',
    wrong: `„Egy gyűjtői kártya ára $2000\\text{ Ft}$-ról $100\\%$-kal nőtt, tehát továbbra is $2000\\text{ Ft}$ maradt.”`,
    why: `A *$100\\%$-a* az eredeti ár ($2000\\text{ Ft}$), de a *$100\\%$-kal nő* azt jelenti, hogy **hozzáadunk még $100\\%$-ot** ($+2000\\text{ Ft}$-ot)!`,
    right: `Az új ár $100\\% + 100\\% = 200\\%$, vagyis $2000 + 2000 = 4000\\text{ Ft}$ (a duplája).`,
  },

  // ── 3. Akció, kedvezmény és csökkenés egy lépésben ──────────
  { type: 'section', title: 'Akció, kedvezmény és csökkenés egy lépésben' },
  {
    type: 'rule',
    title: 'Két biztos út az akciós ár kiszámítására',
    body: `Tegyük fel, hogy egy $15\\,000\\text{ Ft}$-os téli kabát árát **$20\\%$-kal csökkentik** (akció). Két úton is eljuthatsz az akciós árig:

1. **Két lépésben (előbb a kedvezmény, majd kivonás):**
   - A $20\\%$ kedvezmény összege: $15\\,000$-nek a $20\\%$-a $= 15\\,000 : 5 = 3000\\text{ Ft}$.
   - Az akciós ár: $15\\,000 - 3000 = 12\\,000\\text{ Ft}$.

2. **Egy lépésben (közvetlenül a megmaradó százalékkal):**
   - A $20\\%$ levonás után az új ár az eredeti $100\\% - 20\\% = 80\\%$-a marad.
   - Az $1\\%$ értéke $15\\,000 : 100 = 150\\text{ Ft}$, így a $80\\%$ pontosan $80 \\cdot 150 = 12\\,000\\text{ Ft}$ (törtrésszel: $\\frac{4}{5} \\cdot 15\\,000 = 12\\,000\\text{ Ft}$).`,
  },
  {
    type: 'figure',
    figure: <DiscountTagCard itemName="Téli kabát" originalPrice="15 000 Ft" changeLabel="−20%" finalPrice="12 000 Ft" mode="discount" />,
    caption: 'Az árcédula három összefüggő adata: az eredeti ár ($100\\%$), a kedvezmény mértéke ($-20\\%$) és az akciós ár ($80\\%$).',
  },
  {
    type: 'tip',
    title: 'Nevezetes akciók fejszámolással (törtrészekkel)',
    body: `A felvételin gyakran szerepelnek szép százalékok, amelyeket törtekkel másodpercek alatt kiszámolhatsz:
- **$-50\\%$** $\\to$ a fele marad ($\\frac{1}{2}$).
- **$-25\\%$** $\\to$ levonod a negyedét, a $\\frac{3}{4}$ része marad.
- **$-20\\%$** $\\to$ levonod az ötödét, a $\\frac{4}{5}$ része marad.
- **$-10\\%$** $\\to$ levonod a tizedét (egy nullával kevesebb!), a $\\frac{9}{10}$ része marad.
- **$-15\\%$** $\\to$ számold ki a $10\\%$-ot, add hozzá a felét ($5\\%$), és ezt vond le az eredetiből!`,
  },
  {
    type: 'mistake',
    title: 'Összekeveri a kedvezményt az akciós árral',
    wrong: `„Egy $6000\\text{ Ft}$-os társasjátékra $25\\%$ kedvezmény van. Mennyibe kerül a játék?” — Diák válasza: $6000 : 4 = 1500\\text{ Ft}$.`,
    why: `Az $1500\\text{ Ft}$ csak a **kedvezmény összege** (amit elengednek az árból), nem pedig az, amit a pénztárnál fizetni kell!`,
    right: `Az akciós ár: $6000 - 1500 = 4500\\text{ Ft}$ (vagy közvetlenül a $75\\%$-ot, azaz a $\\frac{3}{4}$ részt számoljuk: $3 \\cdot 1500 = 4500\\text{ Ft}$).`,
  },

  // ── 4. Hány százalékkal változott az ár? (különbség / eredeti) ──
  { type: 'section', title: 'Hány százalékkal változott az ár? (különbség / eredeti)' },
  {
    type: 'rule',
    title: 'A százalékos változás képlete: a különbséget az EREDETIHEZ hasonlítjuk',
    body: `Ha ismerjük a régi és az új értéket, három lépésben kapjuk meg a változás százalékát:
1. **Számold ki a változás nagyságát:** $\\text{változás} = \\lvert \\text{új érték} - \\text{eredeti érték} \\rvert$.
2. **Oszd el az EREDETI értékkel** (mert mindig az eredeti a $100\\%$!): $\\dfrac{\\text{változás}}{\\text{eredeti érték}}$.
3. **Alakítsd százalékká** (szorozd $100\\%$-kal, vagy bővítsd $100$-adokra):

$$
p\\% = \\frac{\\text{változás}}{\\text{eredeti érték}} \\cdot 100\\%
$$

**Példa:** Egy kabát árát $12\\,000\\text{ Ft}$-ról $15\\,000\\text{ Ft}$-ra emelték.
- Az emelés összege: $15\\,000 - 12\\,000 = 3000\\text{ Ft}$.
- Az eredeti ár a $100\\%$, tehát az arány: $\\frac{3000}{12\\,000} = \\frac{1}{4} = 25\\%$. Az áremelés tehát **$25\\%$-os** volt!`,
  },
  {
    type: 'figure',
    figure: <ChangeRateFormulaVisual />,
    caption: 'A számlálóba mindig a különbség ($3000\\text{ Ft}$), a nevezőbe pedig mindig az **eredeti érték** ($12\\,000\\text{ Ft}$) kerül.',
  },
  {
    type: 'text',
    body: `**Alternatív út (a hányadosból):** azt is kiszámolhatod, hogy az új érték hány százaléka az eredetinek, majd kivonsz belőle $100\\%$-ot:
- Emelésnél: $\\frac{15\\,000}{12\\,000} = \\frac{5}{4} = 125\\% \\implies 125\\% - 100\\% = +25\\%$.
- Csökkenésnél ($2500\\text{ Ft}$-ról $2000\\text{ Ft}$-ra): $\\frac{2000}{2500} = \\frac{4}{5} = 80\\% \\implies 100\\% - 80\\% = 20\\%$-os csökkenés.`,
  },
  {
    type: 'tip',
    title: '„Hányszorosára nőtt?” vs. „Hány százalékkal nőtt?”',
    body: `Nagyon gyakori vizsgakérdés a szorzószám és a százalékos változás összekapcsolása! Mindig vond ki az eredeti **$100\\%$-ot** ($1$-et):
- **Kétszeresére** ($200\\%$-ára) nőtt $\\implies +100\\%$-kal nőtt.
- **Másfélszeresére** ($150\\%$-ára) nőtt $\\implies +50\\%$-kal nőtt.
- **Háromszorosára** ($300\\%$-ára) nőtt $\\implies +200\\%$-kal nőtt.
- **Felére** ($50\\%$-ára) csökkent $\\implies -50\\%$-kal csökkent.
- **Negyedére** ($25\\%$-ára) csökkent $\\implies -75\\%$-kal csökkent.`,
  },
  {
    type: 'mistake',
    title: 'Az új értékkel oszt az eredeti helyett',
    wrong: `„Egy könyv ára $2500\\text{ Ft}$-ról $2000\\text{ Ft}$-ra csökkent. Hány százalékos a kedvezmény?” — Diák számolása: $\\frac{500}{2000} = \\frac{1}{4} = 25\\%$.`,
    why: `A $2000\\text{ Ft}$ már a *leértékelt* ár! A kedvezményt viszont mindig az **eredeti ($2500\\text{ Ft}$-os) árból** számolják.`,
    right: `A csökkenés $500\\text{ Ft}$, az eredeti ár $2500\\text{ Ft}$: $\\frac{500}{2500} = \\frac{1}{5} = 20\\%$. A kedvezmény tehát $20\\%$-os.`,
  },

  // ── 5. Visszaszámolás az eredeti árra következtetéssel (100% + p% vagy 100% − p%) ──
  { type: 'section', title: 'Visszaszámolás az eredeti árra következtetéssel (100% + p% vagy 100% − p%)' },
  {
    type: 'rule',
    title: 'Következtetés az új százalékról a 100%-ra',
    body: `Sok feladatban az **új árat** és a **változás százalékát** adják meg, és az **eredeti árat ($100\\%$)** kérdezik. Ilyenkor a megadott ár **nem a $100\\%$**, hanem annál kevesebb ($100\\% - p\\%$) vagy több ($100\\% + p\\%$)!

**Lépések következtetéssel:**
1. Írd fel, hány százaléka az új érték az eredetinek ($100\\% - p\\%$ vagy $100\\% + p\\%$).
2. Számolj vissza **$1\\%$-ra** (vagy egy kényelmes közös részre, pl. $10\\%$-ra, $20\\%$-ra, $25\\%$-ra).
3. Szorozz fel **$100\\%$-ra**!

**Példa (leértékelésből vissza):** Egy termék ára $20\\%$-os leértékelés után $8000\\text{ Ft}$. Mennyi volt az eredeti ár?
- A $20\\%$-os csökkentés miatt a $8000\\text{ Ft}$ az eredeti ár $100\\% - 20\\% = 80\\%$-a.
- Ha $80\\% = 8000\\text{ Ft}$, akkor $10\\% = 8000 : 8 = 1000\\text{ Ft}$ (vagy $1\\% = 100\\text{ Ft}$).
- Az eredeti ár ($100\\%$): $10 \\cdot 1000 = 10\\,000\\text{ Ft}$.`,
  },
  {
    type: 'figure',
    figure: <ReverseInferenceBar />,
    caption: 'A következtetési létra: a $80\\%$-ot elosztjuk $8$-cal ($10\\%$-ra), majd megszorozzuk $10$-zel ($100\\%$-ra).',
  },
  {
    type: 'text',
    body: `**Ugyanez áremelés (növekedés) és megmaradó mennyiség esetén is működik:**
- **Áremelésből vissza:** ha $10\\%$-os áremelés után $6600\\text{ Ft}$ egy könyv, akkor a $6600\\text{ Ft}$ az eredeti ár **$110\\%$-a**. Innen $10\\% = 6600 : 11 = 600\\text{ Ft}$, tehát az eredeti ár ($100\\%$) $10 \\cdot 600 = 6000\\text{ Ft}$.
- **Megmaradó mennyiségből vissza:** ha egy raktárban a burgonya $15\\%$-a megromlott, és $510\\text{ kg}$ jó burgonya maradt, akkor az $510\\text{ kg}$ a teljes készlet **$85\\%$-a** ($1\\% = 510 : 85 = 6\\text{ kg} \\implies 100\\% = 600\\text{ kg}$).`,
  },
  {
    type: 'tip',
    title: 'Villámgyors visszaszámolás nevezetes törtekkel (fejben is megy!)',
    body: `Ha az új százalék egyszerű közönséges tört, nem is kell $1\\%$-ra osztani:
- **$-25\\%$ után ($75\\% = \\frac{3}{4}$):** oszd el $3$-mal, és szorozd meg $4$-gyel! (Pl. $9000\\text{ Ft} : 3 \\cdot 4 = 12\\,000\\text{ Ft}$.)
- **$-20\\%$ után ($80\\% = \\frac{4}{5}$):** oszd el $4$-gyel, és szorozd meg $5$-tel! (Pl. $8000\\text{ Ft} : 4 \\cdot 5 = 10\\,000\\text{ Ft}$.)
- **$+25\\%$ után ($125\\% = \\frac{5}{4}$):** oszd el $5$-tel, és szorozd meg $4$-gyel! (Pl. $15\\,000\\text{ Ft} : 5 \\cdot 4 = 12\\,000\\text{ Ft}$.)
- **$+20\\%$ után ($120\\% = \\frac{6}{5}$):** oszd el $6$-tal, és szorozd meg $5$-tel! (Pl. $12\\,000\\text{ Ft} : 6 \\cdot 5 = 10\\,000\\text{ Ft}$.)`,
  },
  {
    type: 'mistake',
    title: 'A 20%-os leértékelést 20%-os hozzáadással próbálja visszacsinálni',
    wrong: `„Egy cipő $20\\%$ kedvezmény után $8000\\text{ Ft}$. Akkor eredetileg biztosan $8000 + 8000$-nek a $20\\%$-a $= 8000 + 1600 = 9600\\text{ Ft}$ volt!”`,
    why: `A $20\\%$-os kedvezményt az **eredeti (nagyobb)** árból vonták le, ezért az több volt, mint a $8000\\text{ Ft}$ $20\\%$-a! Ellenőrizd: ha $9600\\text{ Ft}$-ból leveszel $20\\%$-ot ($1920\\text{ Ft}$-ot), akkor $7680\\text{ Ft}$-ot kapsz, **nem** $8000\\text{ Ft}$-ot!`,
    right: `Mindig abból indulj ki, hogy a $8000\\text{ Ft}$ az eredeti ár **$80\\%$-a**. Innen $1\\% = 100\\text{ Ft}$, az eredeti ár pedig $10\\,000\\text{ Ft}$. (Ellenőrzés: $10\\,000 - 2000 = 8000\\text{ Ft}$.)`,
  },

  // ── 6. Szorzó-módszer és osztásos visszaszámolás (8. osztály) ──
  { type: 'section', title: 'Szorzó-módszer és osztásos visszaszámolás', levels: NYOLCADIK },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'A növekedési és csökkenési szorzó (k)',
    body: `A 8. osztályos felvételin időt és számolási hibát takarítasz meg, ha a százalékos változást **egyetlen tizedestört-szorzóvá** alakítod:
- **Növekedés $+p\\%$ esetén:** $100\\% + p\\% \\implies$ a szorzó **$k = 1 + \\dfrac{p}{100}$**
- **Csökkenés $-p\\%$ esetén:** $100\\% - p\\% \\implies$ a szorzó **$k = 1 - \\dfrac{p}{100}$**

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
    caption: 'A szorzó-gép elve növekedésnél: ha előre $1{,}20$-szal szorzunk ($+20\\%$), visszafelé $1{,}20$-szal **osztunk** — sosem $0{,}80$-nal szorzunk!',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <MultiplierMachine
        mode="decrease"
        percentLabel="−15%"
        multiplierLabel="· 0,85"
        inverseLabel=": 0,85"
        originalValue="20 000 Ft"
        newValue="17 000 Ft"
        warningText="Csökkenés visszaszámolása: az akciós árat elosztjuk 0,85-tel (NEM · 1,15!)."
      />
    ),
    caption: 'A szorzó-gép csökkenésnél: a $-15\\%$ szorzója $0{,}85$, az eredeti ár visszaszámolása pedig osztás $0{,}85$-tel.',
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

  // ── 7. ÁFA, nettó és bruttó ár a mindennapokban (8. osztály) ──
  { type: 'section', title: 'ÁFA, nettó és bruttó ár a mindennapokban', levels: NYOLCADIK },
  {
    type: 'definition',
    levels: NYOLCADIK,
    term: 'Nettó ár, ÁFA és bruttó ár',
    body: `A magyarországi boltokban a termékek árára **ÁFA** (általános forgalmi adó — leggyakrabban **$27\\%$**, egyes élelmiszereknél $5\\%$ vagy $18\\%$) rakódik:
- **Nettó ár ($100\\%$):** az adó nélküli ár. **Mindig a nettó ár a $100\\%$ alap!**
- **ÁFA összege:** a nettó ár $27\\%$-a ($\\text{nettó} \\cdot 0{,}27$).
- **Bruttó ár ($127\\%$):** a fogyasztói (pénztárnál fizetendő) ár, amely már tartalmazza az ÁFA-t:
$$\\text{bruttó ár} = \\text{nettó ár} \\cdot 1{,}27$$`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <VatBreakdownDiagram />,
    caption: 'A $27\\%$-os ÁFA mindig a **nettó** árra számítódik rá! Ezért a bruttó árból osztással ($: 1{,}27$) kapjuk vissza a nettó árat, és sosem $27\\%$ levonásával.',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Miért nem 27%-ot vonunk le a bruttó árból?',
    body: `Ha a boltban kiírt **bruttó ár** adott (pl. $12\\,700\\text{ Ft}$), és a nettó árat vagy az ÁFA összegét kérdezik:
1. A bruttó ár a nettó ár **$127\\%$-a**, tehát a szorzó $1{,}27$.
2. A **nettó ár** visszaszámolása osztással:
   $$\\text{nettó ár} = \\frac{\\text{bruttó ár}}{1{,}27} = \\frac{12\\,700}{1{,}27} = 10\\,000\\text{ Ft}$$
3. Az **ÁFA összege:** $12\\,700 - 10\\,000 = 2700\\text{ Ft}$.

**Az ÁFA-mentes nap trükkje:** ha egy áruház *„elengedi a $27\\%$-os ÁFA-t”* (azaz nettó áron adja a terméket), a vásárló a bruttó árhoz képest valójában $\\dfrac{27}{127} \\approx \\mathbf{21{,}26\\%}$ kedvezményt kap — nem $27\\%$-ot!`,
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Magyar ÁFA-kulcsok összefoglaló táblázata',
    body: `A feladatokban többféle ÁFA-kulcs is előfordulhat — mindegyiknél ugyanaz a szorzó- és osztáselv érvényes:

| ÁFA-kulcs | Példa termékekre | Nettó $\\to$ Bruttó | Bruttó $\\to$ Nettó | ÁFA aránya a bruttóban |
|---|---|---|---|---|
| **$5\\%$** | könyv, gyógyszer, alapélelmiszer | $\\cdot 1{,}05$ | $: 1{,}05$ | $\\frac{5}{105} \\approx 4{,}76\\%$ |
| **$18\\%$** | tejtermékek, péksütemények | $\\cdot 1{,}18$ | $: 1{,}18$ | $\\frac{18}{118} \\approx 15{,}25\\%$ |
| **$27\\%$** | általános kulcs (elektronika, ruha) | $\\cdot 1{,}27$ | $: 1{,}27$ | $\\frac{27}{127} \\approx 21{,}26\\%$ |`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'A bruttó árból 27%-ot von le a nettó ár kiszámításához',
    wrong: `„Egy $12\\,700\\text{ Ft}$-os bruttó árú cipő nettó ára $12\\,700 - 12\\,700 \\cdot 0{,}27 = 9271\\text{ Ft}$.”`,
    why: `A $27\\%$ ÁFA a **nettó** árra számítódik rá, így a bruttó ár nem $100\\%$, hanem **$127\\%$**! Ha a bruttóból veszel el $27\\%$-ot, az eredetinél kevesebbet kapsz ($1{,}27 \\cdot 0{,}73 = 0{,}9271$).`,
    right: `Mindig osztással számolj vissza: $\\text{nettó ár} = 12\\,700 : 1{,}27 = 10\\,000\\text{ Ft}$ (és az ÁFA $2700\\text{ Ft}$).`,
  },

  // ── 8. Százalék vagy százalékpont? (8. osztály) ──────────
  { type: 'section', title: 'Százalék vagy százalékpont?', levels: NYOLCADIK },
  {
    type: 'definition',
    levels: NYOLCADIK,
    term: 'Százalék vs. százalékpont',
    body: `Amikor egy **már eleve százalékban megadott adat** (pl. kamatláb, választási eredmény, oldat töménysége, áfa, elégedettség) változik, két teljesen különböző módon írhatjuk le a változást:
- **Százalékpont (abszolút különbség):** egyszerűen kivonjuk a két százalékszámot egymásból!
- **Százalék (relatív változás):** az eredeti százalékértéket tekintjük $100\\%$ alapnak, és ehhez viszonyítva számoljuk a változást!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <PercentVsPercentagePointChart />,
    caption: 'A $10\\%$-ról $12\\%$-ra történő kamatemelés abszolút értelemben $+2$ százalékpont, relatív értelemben viszont $\\frac{2}{10} = +20\\%$ növekedés.',
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `Nézzük meg táblázatban ugyanezt a klasszikus vizsgapéldát ($10\\%$-ról $12\\%$-ra nő a kamat):

| Kérdés | Számítás | Eredmény |
|---|---|---|
| Hány **százalékponttal** nőtt a kamat? | $12 - 10 = 2$ | **$+2$ százalékponttal** |
| Hány **százalékkal** nőtt a kamat? | $\\dfrac{12 - 10}{10} \\cdot 100\\% = \\dfrac{2}{10} \\cdot 100\\%$ | **$+20\\%$-kal** |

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

  // ── 9. Relatív összehasonlítás aszimmetriája (8. osztály) ───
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
- $A$ **$25\\%$-kal kevesebb** $B$-nél ($3:4$) $\\iff B$ **$33\\frac{1}{3}\\%$-kal több** $A$-nál.
- $A$ **$20\\%$-kal kevesebb** $B$-nél ($4:5$) $\\iff B$ **$25\\%$-kal több** $A$-nál.`,
  },

  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Félreolvassa, hogy ki a 100% alap a „-nál/-nél” összehasonlításban',
    wrong: `„Péter $20\\%$-kal kevesebbet futott, mint Gábor. Ha Péter $8\\text{ km}$-t futott, akkor Gábor $8 \\cdot 1{,}2 = 9{,}6\\text{ km}$-t futott.”`,
    why: `A mondatban *„mint Gábor”* szerepel, tehát **Gábor** a $100\\%$ alap! Péter távja ($8\\text{ km}$) tehát Gábor távjának $80\\%$-a, nem pedig Gábor távja Péterének a $120\\%$-a!`,
    right: `Gábor távja osztással: $8 : 0{,}8 = 10\\text{ km}$. (Ellenőrzés: $10\\text{ km}$-nél $20\\%$-kal kevesebb pontosan $8\\text{ km}$, és Gábor $25\\%$-kal többet futott Péternél!)`,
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
        question: `Egy termék **bruttó ára** ($27\\%$ ÁFA-val együtt) $25\\,400\\text{ Ft}$. Mennyi a **nettó ára**?`,
        levels: NYOLCADIK,
        options: ['$18\\,542\\text{ Ft}$', '$20\\,000\\text{ Ft}$', '$22\\,700\\text{ Ft}$'],
        correct: 1,
        feedback: `A bruttó ár a nettó ár $127\\%$-a, tehát $\\text{nettó ár} = 25\\,400 : 1{,}27 = 20\\,000\\text{ Ft}$ (az ÁFA $5400\\text{ Ft}$).`,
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
    body: `Nézd meg a Kidolgozott feladatok fülön a lépésről lépésre megoldott árazási, ÁFA-, visszaszámolási és összehasonlítási feladatokat!`,
  },
];
