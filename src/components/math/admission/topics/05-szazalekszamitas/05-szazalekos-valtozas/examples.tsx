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

/**
 * 5.5 Százalékos változás: növekedés, csökkenés, akció – KIDOLGOZOTT FELADATOK.
 * A `basedOn` mezők karakterre pontosan a `theory.tsx` egy-egy látható szakaszcímére hivatkoznak.
 */
export const valtozasExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin az **egylépéses árváltozás** három alaphelyzete jelenik meg: a kedvezmény vagy emelés összegének és az új árnak a kiszámítása, két ár közötti százalékos változás megállapítása, valamint az eredeti árra való visszaszámolás következtetéssel ($1\\%$-ra vagy nevezetes törtre visszavezetve). Mindig figyelj arra, hogy **az eredeti ár a $100\\%$**!`,
    typicalTasks: [
      'Egy $5000\\text{ Ft}$-os pólóra $20\\%$ kedvezmény jár. Hány forint a kedvezmény, és mennyi az akciós ár?',
      'Egy kabát árát $12\\,000\\text{ Ft}$-ról $15\\,000\\text{ Ft}$-ra emelték. Hány százalékos volt az áremelés?',
      'Egy termék $20\\%$ leértékelés után $8000\\text{ Ft}$-ba kerül. Mennyi volt az eredeti ára?',
    ],
  },
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos központi írásbelin a **6. feladat** (5 pontos kifejtős szöveges feladat) rendszeresen kér ár- és akció-összehasonlítást, százalékos visszaszámolást vagy relatív viszonyítást (*„Írd le a számolás menetét!”*). A szorzó-módszerrel ($\\cdot 1{,}2$, $\\cdot 0{,}8$, illetve visszafelé $: 1{,}2$, $: 0{,}8$) gyorsan és tisztán számolhatsz, de különösen ügyelj a **százalék vs. százalékpont** különbségére és az **összehasonlítás aszimmetriájára**!`,
    typicalTasks: [
      'Mennyi volt az eredeti ár, ha $15\\%$ áremelés után $13\\,800\\text{ Ft}$-ot kell fizetni?',
      'Egy hitel kamata $8\\%$-ról $10\\%$-ra emelkedett. Hány százalékponttal és hány százalékkal nőtt a kamat?',
      'Ha az egyik bolt árai $25\\%$-kal magasabbak a másikénál, hány százalékkal alacsonyabbak a második bolt árai az elsőénél?',
    ],
  },

  // ── Alapfeladatok (difficulty: 1) ──────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Akciós póló és évi kamat egy lépésben',
    difficulty: 1,
    basedOn: 'Áremelés és akció egy lépésben',
    problem: `a) Egy $5000\\text{ Ft}$-os sportpólóra $20\\%$ kedvezmény jár. Hány forint a kedvezmény, és mennyibe kerül a póló akciósan?
b) Egy bankszámlára $100\\,000\\text{ Ft}$-ot helyezünk el évi $5\\%$-os kamatra. Mennyi pénzünk lesz $1$ év múlva?`,
    figure: <DiscountTagCard itemName="Sportpóló" originalPrice="5 000 Ft" changeLabel="−20%" finalPrice="?" mode="discount" hideUnknown="final" />,
    steps: [
      { text: `**a) 1. A kedvezmény összege:** az eredeti ár $5000\\text{ Ft}$ a $100\\%$. Ennek $20\\%$-a (ötödrésze): $5000 : 5 = 1000\\text{ Ft}$.` },
      { text: `**2. Az akciós ár:** az eredeti árból levonjuk a kedvezményt: $5000 - 1000 = 4000\\text{ Ft}$ (vagy egyből a $80\\%$-át vesszük: $5000 \\cdot 0{,}8 = 4000\\text{ Ft}$).` },
      { text: `**b) 1. Az éves kamat:** a $100\\,000\\text{ Ft}$ pontosan $100\\%$, ezért $1\\% = 1000\\text{ Ft}$, az $5\\%$ kamat pedig $5 \\cdot 1000 = 5000\\text{ Ft}$.` },
      { text: `**2. Az egy év múlva meglévő összeg:** $100\\,000 + 5000 = 105\\,000\\text{ Ft}$ (szorzóval: $100\\,000 \\cdot 1{,}05 = 105\\,000\\text{ Ft}$).` },
    ],
    answer: `a) A kedvezmény $1000\\text{ Ft}$, az akciós ár $4000\\text{ Ft}$. b) $105\\,000\\text{ Ft}$ lesz a számlán.`,
  },
  {
    type: 'example',
    title: 'Pontszám növekedése százalékkal',
    difficulty: 1,
    basedOn: 'A százalékos változás alapgondolata: az eredeti érték a 100%',
    problem: `Bence az első próbadolgozatán $40$ pontot szerzett. A második dolgozatán $15\\%$-kal **több** pontot ért el, mint az elsőn. Hány ponttal szerzett többet, és hány pontja lett a második dolgozaton?`,
    steps: [
      { text: `**Az alap azonosítása:** az első dolgozat pontszáma ($40$ pont) a $100\\%$.` },
      { text: `**A növekedés ($15\\%$):** számoljuk ki a $10\\%$-ot és az $5\\%$-ot: $40$-nek a $10\\%$-a $4$ pont, az $5\\%$-a ennek fele, azaz $2$ pont. Összesen $4 + 2 = 6$ ponttal szerzett többet.` },
      { text: `**Az új pontszám ($115\\%$):** $40 + 6 = 46$ pont.` },
    ],
    answer: `$6$ ponttal szerzett többet, így a második dolgozaton $46$ pontot ért el.`,
  },
  {
    type: 'example',
    title: 'Százalékos változások felírása egyetlen szorzóval',
    difficulty: 1,
    basedOn: 'Szorzó-módszer és osztásos visszaszámolás',
    levels: NYOLCADIK,
    problem: `Számold ki egyetlen szorzással az új árakat!
a) Egy $12\\,000\\text{ Ft}$-os fejhallgató ára $15\\%$-kal csökkent.
b) Egy $4500\\text{ Ft}$-os belépő ára $12\\%$-kal emelkedett.
c) Egy gyűjtői kártya $2500\\text{ Ft}$-ról $120\\%$-kal drágult.`,
    steps: [
      { text: `**a)** $15\\%$ csökkenés $\\implies 100\\% - 15\\% = 85\\%$, szorzó: $0{,}85$. Új ár: $12\\,000 \\cdot 0{,}85 = 10\\,200\\text{ Ft}$.` },
      { text: `**b)** $12\\%$ emelés $\\implies 100\\% + 12\\% = 112\\%$, szorzó: $1{,}12$. Új ár: $4500 \\cdot 1{,}12 = 5040\\text{ Ft}$.` },
      { text: `**c)** $120\\%$ drágulás $\\implies 100\\% + 120\\% = 220\\%$, szorzó: $2{,}2$. Új ár: $2500 \\cdot 2{,}2 = 5500\\text{ Ft}$.` },
    ],
    answer: `a) $10\\,200\\text{ Ft}$; b) $5040\\text{ Ft}$; c) $5500\\text{ Ft}$.`,
  },

  // ── Közepes feladatok (difficulty: 2) ──────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Mennyivel és hány százalékkal változott az ár?',
    difficulty: 2,
    basedOn: 'Hány százalékkal változott az ár?',
    problem: `a) Egy télikabát árát $12\\,000\\text{ Ft}$-ról $15\\,000\\text{ Ft}$-ra emelték. Hány százalékos volt az áremelés?
b) Egy társasjáték ára $6000\\text{ Ft}$-ról $4800\\text{ Ft}$-ra csökkent. Hány százalékos volt az akció?`,
    figure: <PriceChangeBar direction="increase" percent={25} originalLabel="12 000 Ft" newLabel="15 000 Ft" diffLabel="+3 000 Ft" hideUnknown="percent" title="Kabát áremelése: az eredeti ár (12 000 Ft) a 100%!" />,
    steps: [
      { text: `**a) 1. A változás összege:** $15\\,000 - 12\\,000 = 3000\\text{ Ft}$.` },
      { text: `**2. Viszonyítás az EREDETI árhoz ($12\\,000\\text{ Ft}$):** $\\frac{3000}{12\\,000} = \\frac{1}{4} = 25\\%$.` },
      { text: `**b) 1. A kedvezmény összege:** $6000 - 4800 = 1200\\text{ Ft}$.` },
      { text: `**2. Viszonyítás az EREDETI árhoz ($6000\\text{ Ft}$):** $\\frac{1200}{6000} = \\frac{1}{5} = 20\\%$.` },
    ],
    answer: `a) $25\\%$-os volt az áremelés; b) $20\\%$-os volt az akció.`,
  },
  {
    type: 'example',
    title: 'Eredeti mennyiség visszaszámolása következtetéssel',
    difficulty: 2,
    basedOn: 'Visszaszámolás az eredeti árra következtetéssel',
    levels: HATODIK,
    problem: `a) Egy termék ára $20\\%$-os leértékelés után $8000\\text{ Ft}$. Mennyi volt az eredeti ára?
b) Egy raktárban a tárolt burgonya $15\\%$-a megromlott. Így $510\\text{ kg}$ jó burgonya maradt. Hány kilogramm burgonya volt eredetileg a raktárban?`,
    steps: [
      { text: `**a)** A $20\\%$ kedvezmény miatt az $8000\\text{ Ft}$ az eredeti ár $100\\% - 20\\% = 80\\%$-a.` },
      { text: `Következtetés $10\\%$-ra vagy $1\\%$-ra: ha $80\\% = 8000\\text{ Ft}$, akkor $1\\% = 8000 : 80 = 100\\text{ Ft}$. Így az eredeti ár ($100\\%$): $100 \\cdot 100 = 10\\,000\\text{ Ft}$.` },
      { text: `**b)** Ha $15\\%$ megromlott, akkor a jó burgonya az eredeti készlet $100\\% - 15\\% = 85\\%$-a.` },
      { text: `Ha $85\\% = 510\\text{ kg}$, akkor $1\\% = 510 : 85 = 6\\text{ kg}$. Az eredeti mennyiség ($100\\%$): $100 \\cdot 6 = 600\\text{ kg}$. (Ellenőrzés: $600$ $15\\%$-a $90\\text{ kg}$, és $600 - 90 = 510\\text{ kg}$.)` },
    ],
    answer: `a) $10\\,000\\text{ Ft}$; b) $600\\text{ kg}$ burgonya volt eredetileg.`,
  },
  {
    type: 'example',
    title: 'Visszaszámolás osztással: áremelés és leértékelés előtt',
    difficulty: 2,
    basedOn: 'Szorzó-módszer és osztásos visszaszámolás',
    levels: NYOLCADIK,
    problem: `a) Egy roller ára $20\\%$-os leértékelés után $18\\,400\\text{ Ft}$. Mennyi volt az eredeti ára?
b) Egy kerékpár ára $25\\%$-os áremelés után $75\\,000\\text{ Ft}$ lett. Mennyibe került az áremelés előtt?`,
    figure: (
      <MultiplierMachine
        mode="increase"
        percentLabel="+25%"
        multiplierLabel="· 1,25"
        inverseLabel=": 1,25"
        originalValue="?"
        newValue="75 000 Ft"
        warningText="Áremelés visszaszámolása: az új árat elosztjuk 1,25-tel (NEM −25%!)."
        hideUnknown="original"
      />
    ),
    steps: [
      { text: `**a)** A $20\\%$-os csökkentés szorzója $1 - 0{,}20 = 0{,}8$. Tehát $\\text{eredeti ár} \\cdot 0{,}8 = 18\\,400\\text{ Ft}$.` },
      { text: `Osztással visszaszámolva: $\\text{eredeti ár} = 18\\,400 : 0{,}8 = 184\\,000 : 8 = 23\\,000\\text{ Ft}$. (Ellenőrzés: $23\\,000 \\cdot 0{,}8 = 18\\,400\\text{ Ft}$.)` },
      { text: `**b)** A $25\\%$-os emelés szorzója $1 + 0{,}25 = 1{,}25$. Tehát $\\text{eredeti ár} \\cdot 1{,}25 = 75\\,000\\text{ Ft}$.` },
      { text: `Osztással: $\\text{eredeti ár} = 75\\,000 : 1{,}25 = 75\\,000 : \\frac{5}{4} = 75\\,000 \\cdot \\frac{4}{5} = 60\\,000\\text{ Ft}$. (Ellenőrzés: $60\\,000 \\cdot 1{,}25 = 75\\,000\\text{ Ft}$.)` },
    ],
    answer: `a) $23\\,000\\text{ Ft}$; b) $60\\,000\\text{ Ft}$.`,
  },
  {
    type: 'example',
    title: 'Kamatemelés: százalékpont és százalék egyszerre',
    difficulty: 2,
    basedOn: 'Százalék vagy százalékpont?',
    levels: NYOLCADIK,
    problem: `Egy takarékszámla éves kamata $8\\%$-ról $10\\%$-ra emelkedett.
a) Hány **százalékponttal** nőtt a kamat?
b) Hány **százalékkal** emelkedett a kamat a korábbi kamathoz képest?`,
    steps: [
      { text: `**a) Százalékpont (abszolút különbség):** egyszerűen kivonjuk a két százalékszámot: $10 - 8 = 2$ százalékpont.` },
      { text: `**b) Százalék (relatív növekedés):** az eredeti $8\\%$-os kamat a $100\\%$ alap, ehhez képest $2$-vel nőtt: $\\frac{2}{8} = \\frac{1}{4} = 25\\%$.` },
    ],
    answer: `a) $2$ százalékponttal; b) $25\\%$-kal emelkedett a kamat.`,
  },

  // ── Nehéz feladatok (difficulty: 3) ────────────────────────
  { type: 'section', title: 'Nehéz feladatok' },
  {
    type: 'example',
    title: 'Két sportbolt hátizsák-akciójának összehasonlítása',
    difficulty: 3,
    basedOn: 'Visszaszámolás az eredeti árra következtetéssel',
    levels: HATODIK,
    problem: `Egy népszerű túrahátizsákot két boltban is akcióznak.
- Az **Alpesi Boltban** a hátizsák eredeti ára $16\\,000\\text{ Ft}$, és most $25\\%$ kedvezménnyel adják.
- A **Völgy Boltban** ugyanerre a hátizsákra $20\\%$ kedvezmény van, így most $12\\,400\\text{ Ft}$-ba kerül.

a) Melyik boltban volt olcsóbb a hátizsák **az akció előtt**, és mennyivel?
b) Melyik boltban érdemes most megvenni, és hány forintot spórolunk a másik bolthoz képest?`,
    steps: [
      { text: `**1. A Völgy Bolt eredeti ára:** a $12\\,400\\text{ Ft}$ a $20\\%$ kedvezmény utáni ár, tehát az eredeti ár $80\\%$-a.` },
      { text: `Számoljunk vissza $1\\%$-ra (vagy $20\\%$-ra): $20\\% = 12\\,400 : 4 = 3100\\text{ Ft}$, így az eredeti ár ($100\\%$): $5 \\cdot 3100 = 15\\,500\\text{ Ft}$.` },
      { text: `**2. Eredeti árak összehasonlítása (a):** a Völgy Boltban volt olcsóbb ($15\\,500\\text{ Ft}$ vs. $16\\,000\\text{ Ft}$), mégpedig $16\\,000 - 15\\,500 = 500\\text{ Ft}$-tal.` },
      { text: `**3. Az Alpesi Bolt akciós ára:** $25\\%$ kedvezmény $=$ negyede $= 16\\,000 : 4 = 4000\\text{ Ft}$ kedvezmény, tehát az akciós ár $16\\,000 - 4000 = 12\\,000\\text{ Ft}$.` },
      { text: `**4. Akciós árak összehasonlítása (b):** most az **Alpesi Boltban** olcsóbb ($12\\,000\\text{ Ft}$ vs. $12\\,400\\text{ Ft}$), $400\\text{ Ft}$-tal kevesebbért vehetjük meg.` },
    ],
    answer: `a) Az akció előtt a Völgy Boltban volt olcsóbb $500\\text{ Ft}$-tal ($15\\,500\\text{ Ft}$). b) Most az Alpesi Boltban éri meg jobban, $400\\text{ Ft}$-tal olcsóbb ($12\\,000\\text{ Ft}$).`,
  },
  {
    type: 'example',
    title: 'Relatív összehasonlítás és visszakövetkeztetés egységrészekkel',
    difficulty: 3,
    basedOn: 'Relatív összehasonlítás aszimmetriája',
    levels: NYOLCADIK,
    problem: `Egy középiskolai szakkörön a fiúk száma **$25\\%$-kal több**, mint a lányok száma. A szakkörre összesen $27$ diák jár.
a) Hány fiú és hány lány jár a szakkörre?
b) Hány százalékkal kevesebb a lányok száma a fiúk számánál?`,
    figure: <AsymmetryCompareBars labelA="Fiúk" labelB="Lányok" blocksA={5} blocksB={4} hideUnknown />,
    steps: [
      { text: `**a) 1. Megfelelő alap választása:** a mondat így szól: *„a lányok számánál $25\\%$-kal több”*, ezért a **lányok száma a $100\\%$** ($1$ egység, vagy $4$ negyedrész).` },
      { text: `Ekkor a fiúk száma $125\\% = 1{,}25 \\cdot L = \\frac{5}{4} L$ ($5$ ugyanolyan rész).` },
      { text: `**2. Összes diák:** a $4$ rész lány és $5$ rész fiú együtt $9$ egyenlő rész, ami $27$ fő. Így $1$ rész $= 27 : 9 = 3$ fő.` },
      { text: `Tehát a lányok száma $4 \\cdot 3 = 12$ fő, a fiúk száma $5 \\cdot 3 = 15$ fő. (Ellenőrzés: $12$-nek a $25\\%$-a $3$, és $12 + 3 = 15$, együtt $12 + 15 = 27$.)` },
      { text: `**b) Viszonyítás a fiúk számához:** most a **fiúk száma ($15$ fő) a $100\\%$**. A különbség $15 - 12 = 3$ fő, ami a fiúk számához viszonyítva: $\\frac{3}{15} = \\frac{1}{5} = 20\\%$.` },
    ],
    answer: `a) $15$ fiú és $12$ lány jár a szakkörre. b) A lányok száma $20\\%$-kal kevesebb a fiúkénál.`,
  },
  {
    type: 'example',
    title: 'Százalékpont és relatív növekedés összekapcsolt feladatban',
    difficulty: 3,
    basedOn: 'Százalék vagy százalékpont?',
    levels: NYOLCADIK,
    problem: `Egy online felmérésen két hónap alatt nőtt egy alkalmazás felhasználói elégedettsége. Januárban a válaszadók $60\\%$-a volt elégedett. Februárra az elégedettek aránya **$25\\%$-kal (relatíve)** emelkedett a januári arányhoz képest!
a) Hány százalék volt az elégedettek aránya februárban?
b) Hány **százalékponttal** nőtt az elégedettség januárról februárra?`,
    steps: [
      { text: `**a) Figyelem: itt relatív növekedést adtak meg ($+25\\%$)!** A januári $60\\%$ arány nőtt saját magának a $25\\%$-ával (negyedével).` },
      { text: `Szorzóval: $60\\% \\cdot 1{,}25 = 75\\%$ (hiszen $60$-nak a negyede $15$, és $60 + 15 = 75$). Februárban tehát a válaszadók $75\\%$-a volt elégedett.` },
      { text: `**b) Százalékpont-különbség:** a két százalékérték közvetlen különbsége $75 - 60 = 15$ százalékpont.` },
    ],
    answer: `a) Februárban $75\\%$ volt az elégedettek aránya. b) $15$ százalékponttal nőtt.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák feladatmegoldás közben' },
  {
    type: 'mistake',
    title: 'Az eredeti ár helyett az új árat veszi 100%-nak',
    wrong: `„Egy kerékpár $25\\%$ kedvezmény után $60\\,000\\text{ Ft}$. Akkor a kedvezmény $60\\,000 \\cdot 0{,}25 = 15\\,000\\text{ Ft}$, tehát eredetileg $75\\,000\\text{ Ft}$ volt.”`,
    why: `A $60\\,000\\text{ Ft}$ már a csökkentett ($75\\%$-os) ár! Ha $75\\,000\\text{ Ft}$-ból vonnál le $25\\%$-ot, az $56\\,250\\text{ Ft}$ lenne, nem $60\\,000\\text{ Ft}$.`,
    right: `A $60\\,000\\text{ Ft}$ felel meg a $75\\%$-nak ($\\frac{3}{4}$ résznek). Így $\\frac{1}{4}$ rész $= 20\\,000\\text{ Ft}$, az eredeti ($100\\%$) ár pedig **$80\\,000\\text{ Ft}$** (vagy $60\\,000 : 0{,}75 = 80\\,000\\text{ Ft}$).`,
  },
  {
    type: 'mistake',
    title: 'Felcseréli a „mennyivel változott” és a „mennyi az új ár” kérdést',
    wrong: `„Egy $8000\\text{ Ft}$-os pulóver ára $15\\%$-kal emelkedett. Mennyibe kerül most?” — Diák válasza: $1200\\text{ Ft}$.`,
    why: `Az $1200\\text{ Ft}$ csak az **áremelés összege**, nem az új ár!`,
    right: `Az új ár: $8000 + 1200 = 9200\\text{ Ft}$ (az eredeti ár $115\\%$-a).`,
  },
  {
    type: 'tip',
    title: 'Mindig ellenőrizd a végeredményt előrefelé számolással!',
    body: `Ha visszaszámoltál az eredeti árra (például $10\\,000\\text{ Ft}$-ot kaptál), tegyél egy **5 másodperces próbát előrefelé**: számold ki a kapott számból a megadott akciót vagy emelést! Ha $10\\,000\\text{ Ft}$-ból tényleg $20\\%$ kedvezménnyel $8000\\text{ Ft}$ jön ki, a megoldásod garantáltan hibátlan.`,
  },

  // ── Így jöhet a felvételin ─────────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Kerékpárbolt szezonvégi akciója (6. osztályos minta)',
    points: 5,
    levels: HATODIK,
    problem: `Egy kerékpárboltban szezonvégi kiárusítást tartanak.
a) Egy gördeszka eredeti ára $18\\,000\\text{ Ft}$, amelyet most $15\\%$-kal leértékelnek. Mennyibe kerül a gördeszka az akcióban?
b) Egy bukósisak ára $25\\%$-os kedvezménnyel $9000\\text{ Ft}$. Mennyi volt a bukósisak eredeti ára?
c) Egy kerékpáros kesztyű árát $4000\\text{ Ft}$-ról $4600\\text{ Ft}$-ra emelték. Hány százalékos volt az áremelés?`,
    steps: [
      { text: `**a)** A $15\\%$ kedvezmény: $10\\% = 1800\\text{ Ft}$, $5\\% = 900\\text{ Ft}$, együtt $2700\\text{ Ft}$. Az akciós ár: $18\\,000 - 2700 = 15\\,300\\text{ Ft}$.` },
      { text: `**b)** A $9000\\text{ Ft}$ az eredeti ár $100\\% - 25\\% = 75\\%$-a ($\\frac{3}{4}$ része). Így $\\frac{1}{4}$ rész ($25\\%$) $= 9000 : 3 = 3000\\text{ Ft}$, az eredeti ár ($100\\%$) $= 4 \\cdot 3000 = 12\\,000\\text{ Ft}$.` },
      { text: `**c)** Az emelés összege: $4600 - 4000 = 600\\text{ Ft}$. Az eredeti árhoz ($4000\\text{ Ft}$) viszonyítva: $\\frac{600}{4000} = \\frac{6}{40} = \\frac{15}{100} = 15\\%$.` },
    ],
    answer: `a) $15\\,300\\text{ Ft}$; b) $12\\,000\\text{ Ft}$; c) $15\\%$-os volt az áremelés.`,
    scoring: [
      `1 pont: a gördeszka $15\\%$-os kedvezményének kiszámítása ($2700\\text{ Ft}$).`,
      `1 pont: a gördeszka akciós árának megadása ($15\\,300\\text{ Ft}$).`,
      `2 pont: a bukósisak $75\\%$-ra való visszavezetése és az eredeti ár kiszámítása ($12\\,000\\text{ Ft}$).`,
      `1 pont: a kesztyű áremelésének százalékos meghatározása ($15\\%$).`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Sportfelszerelések árazása és összehasonlítása (8. osztályos 6. feladat)',
    points: 5,
    levels: NYOLCADIK,
    problem: `Egy sportszerüzletben egy futócipő ára $20\\%$-os leértékelés után $22\\,400\\text{ Ft}$. Ugyanebben az üzletben egy sportóra ára az előző havi $25\\,000\\text{ Ft}$-ról $28\\,000\\text{ Ft}$-ra emelkedett.

**Írd le a számolás menetét!**
a) Mennyi volt a futócipő eredeti ára az akció előtt?
b) Hány százalékkal emelkedett a sportóra ára?
c) Hány százalékkal drágább jelenleg a sportóra ($28\\,000\\text{ Ft}$), mint az akciós futócipő ($22\\,400\\text{ Ft}$)?`,
    steps: [
      { text: `**a) A futócipő eredeti ára:** a $20\\%$-os leértékelés szorzója $0{,}8$. Így az eredeti ár: $22\\,400 : 0{,}8 = 224\\,000 : 8 = 28\\,000\\text{ Ft}$. (Ellenőrzés: $28\\,000 \\cdot 0{,}8 = 22\\,400\\text{ Ft}$.)` },
      { text: `**b) A sportóra áremelkedése:** a növekedés $28\\,000 - 25\\,000 = 3000\\text{ Ft}$. Az eredeti $25\\,000\\text{ Ft}$-hoz viszonyítva: $\\frac{3000}{25\\,000} = \\frac{12}{100} = 12\\%$.` },
      { text: `**c) A két jelenlegi ár összehasonlítása:** a mondat szerint *„mint az akciós futócipő”*, tehát itt a **$22\\,400\\text{ Ft}$ a $100\\%$ alap**! A különbség $28\\,000 - 22\\,400 = 5600\\text{ Ft}$. Arány: $\\frac{5600}{22\\,400} = \\frac{56}{224} = \\frac{1}{4} = 25\\%$.` },
    ],
    answer: `a) $28\\,000\\text{ Ft}$; b) $12\\%$-kal emelkedett a sportóra ára; c) $25\\%$-kal drágább a sportóra az akciós futócipőnél.`,
    scoring: [
      `2 pont: a futócipő eredeti árának helyes visszaszámolása ($22\\,400 : 0{,}8 = 28\\,000\\text{ Ft}$).`,
      `1 pont: a sportóra áremelkedésének százalékos kiszámítása ($12\\%$).`,
      `2 pont: a helyes alap ($22\\,400\\text{ Ft}$) felismerése és a $25\\%$-os különbség levezetése a c) részben.`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: `Ha szeretnéd átismételni a szorzótáblázatot vagy a visszaszámolási lépéseket, térj vissza a Tananyag fülre!`,
  },
];
