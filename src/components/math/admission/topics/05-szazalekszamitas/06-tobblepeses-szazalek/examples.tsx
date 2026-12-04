import type { LessonBlock } from '../../../types';
import {
  DryMatterBalance,
  OfferComparisonCard,
  SolutionMixingDiagram,
  SuccessiveChangeChain,
} from './figures';

/**
 * 5.6 Többlépéses százalékos feladatok – KIDOLGOZOTT FELADATOK (csak 8. osztályosoknak: '9-osztaly').
 * Minden `basedOn` mezőnek karakterre pontosan egyeznie kell a `theory.tsx` egyik szakaszcímével!
 */
export const tobblepesesExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    body: `A 8. osztályos központi felvételin a **6. feladat** hagyományosan egy $5$ pontos, *„Írd le a számolás menetét!”* típusú szöveges feladat az arányok és a többlépéses százalékszámítás köréből. A javítási útmutató minden részlépésre külön pontot ad: önmagában a végeredmény nem elég a teljes pontszámhoz. Gyakori típusok az egymást követő áremelések–leértékelések, két bolti ajánlat összehasonlítása, a téglalap/kocka méretváltozása, valamint az oldatok keverése és a szárazanyag-megmaradás.`,
    typicalTasks: [
      'Egy áru árát először 10%-kal emelték, majd az új árat 10%-kal csökkentették. Mennyi lett az ára, illetve mennyi volt eredetileg?',
      'Hasonlítsd össze a „Kettőt fizet, hármat vihet” és a „30% kedvezmény” ajánlatot! Melyik olcsóbb és hány forinttal / százalékkal?',
      'Hány gramm 20%-os és 50%-os cukoroldatot kell összekeverni, hogy 300 g 30%-os oldatot kapjunk?',
    ],
  },

  // ── Alapfeladatok (difficulty: 1) ──────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Egymást követő +10% és −10% árváltozás',
    difficulty: 1,
    basedOn: 'Egymást követő százalékos változások és összetett szorzó',
    problem: `Egy kerékpár árát tavasszal $10\\%$-kal megemelték, majd ősszel az új árat $10\\%$-kal csökkentették.
a) Hány százaléka az őszi ár az eredeti árnak?
b) Ha az eredeti ár $80\\,000\\text{ Ft}$ volt, mennyi lett az őszi ár?`,
    figure: (
      <SuccessiveChangeChain
        title="Tavasszal +10%, ősszel −10% árváltozás"
        startLabel="100%"
        middleLabel="110%"
        endLabel="99%"
        step1={{ percentLabel: '+10%', multiplierLabel: '· 1,10', positive: true }}
        step2={{ percentLabel: '−10%', multiplierLabel: '· 0,90', positive: false }}
        netLabel="Összetett szorzó: 1,10 · 0,90 = 0,99 → 99% (−1% csökkenés)"
      />
    ),
    steps: [
      {
        text: `**a)** Számoljuk ki az összetett szorzót:
- Tavaszi emelés ($+10\\%$): szorzó $1{,}10$.
- Őszi csökkentés ($-10\\%$): szorzó $0{,}90$.
- Összetett szorzó: $1{,}10 \\cdot 0{,}90 = 0{,}99$, tehát az őszi ár az eredeti **$99\\%$-a** ($1\\%$-kal kevesebb!).`,
      },
      {
        text: `**b)** Szorozzuk meg az eredeti árat az összetett szorzóval:
$$80\\,000 \\cdot 0{,}99 = \\mathbf{79\\,200\\text{ Ft}}$$
*(Ellenőrzés lépésenként: $80\\,000 \\cdot 1{,}10 = 88\\,000\\text{ Ft}$, majd $88\\,000 \\cdot 0{,}90 = 79\\,200\\text{ Ft}$. ✓)*`,
      },
    ],
    answer: `a) Az eredeti ár $99\\%$-a ($1\\%$-os csökkenés); b) $79\\,200\\text{ Ft}$.`,
  },
  {
    type: 'example',
    title: 'Bolti ajánlatok összehasonlítása (Kettőt fizet, hármat vihet)',
    difficulty: 1,
    basedOn: 'Akciók, árrés és ajánlatok összehasonlítása',
    problem: `Egy könyvesboltban egy $1500\\text{ Ft}$-os füzetcsomagot kétféle akcióval kínálnak két egymás melletti napon:
- **A ajánlat:** *„Kettőt fizet, hármat vihet!”*
- **B ajánlat:** *„Minden termék árából $30\\%$ kedvezmény!”*
Melyik ajánlat kedvezőbb $3$ csomag vásárlásakor, és hány forinttal olcsóbb?`,
    figure: (
      <OfferComparisonCard
        title="3 csomag füzet ára (egységár: 1500 Ft)"
        offerA={{
          name: 'A ajánlat',
          headline: '2-t fizet, 3-at vihet',
          detailLine1: '3 db ára: 2 · 1500 = 3000 Ft',
          detailLine2: '1 db ára: 1000 Ft',
          discountBadge: '≈ 33,3% kedvezmény',
        }}
        offerB={{
          name: 'B ajánlat',
          headline: '30% kedvezmény',
          detailLine1: '1 db akciósan: 1500 · 0,7 = 1050 Ft',
          detailLine2: '3 db ára: 3 · 1050 = 3150 Ft',
          discountBadge: '30% kedvezmény',
        }}
        verdict="Az A ajánlat 150 Ft-tal olcsóbb 3 csomagnál!"
      />
    ),
    steps: [
      {
        text: `**A ajánlatnál** $3$ csomag elviteléhez csak $2$ csomag árát kell kifizetni:
$$2 \\cdot 1500\\text{ Ft} = 3000\\text{ Ft} \\quad (\\text{darabár: } 1000\\text{ Ft, kedvezmény: } \\frac{1}{3} \\approx 33{,}3\\%)$$`,
      },
      {
        text: `**B ajánlatnál** minden csomagra $30\\%$ kedvezmény jár ($\\cdot 0{,}70$):
$$3 \\cdot (1500 \\cdot 0{,}70) = 3 \\cdot 1050\\text{ Ft} = 3150\\text{ Ft}$$`,
      },
      {
        text: `**Különbség:** $3150 - 3000 = \\mathbf{150\\text{ Ft}}$-tal olcsóbb az **A ajánlat**.`,
      },
    ],
    answer: `Az A ajánlat kedvezőbb, $3$ csomagnál $150\\text{ Ft}$-tal olcsóbb ($3000\\text{ Ft}$ a $3150\\text{ Ft}$ helyett).`,
  },
  {
    type: 'example',
    title: 'Oldat hígítása tiszta vízzel',
    difficulty: 1,
    basedOn: 'Oldatok keverése és hígítása',
    problem: `Egy $250\\text{ grammos}$, $16\\%$-os sóoldathoz hozzáöntünk $150\\text{ gramm}$ tiszta vizet. Hány százalékos lesz a kapott sóoldat?`,
    figure: (
      <SolutionMixingDiagram
        title="Hígítás tiszta vízzel (0%-os oldat)"
        left={{ label: 'Eredeti oldat', mass: '250 g', percent: '16%-os', solute: '40 g só' }}
        right={{ label: 'Tiszta víz', mass: '150 g', percent: '0%-os', solute: '0 g só' }}
        result={{ label: 'Hígított oldat', mass: '400 g', percent: '10%-os', solute: '40 g só' }}
        equationText="40 g só + 0 g só = 40 g só  →  40 / 400 = 10%"
      />
    ),
    steps: [
      {
        text: `Számoljuk ki, hány gramm só van az eredeti oldatban:
$$250\\text{ g} \\cdot 0{,}16 = \\mathbf{40\\text{ g só}}$$`,
      },
      {
        text: `Mivel csak tiszta vizet adtunk hozzá, a só tömege **nem változik** (marad $40\\text{ g}$), viszont a teljes oldat tömege megnő:
$$m_{\\text{új}} = 250\\text{ g} + 150\\text{ g} = \\mathbf{400\\text{ g}}$$`,
      },
      {
        text: `Az új oldat töménysége:
$$\\frac{40}{400} \\cdot 100\\% = \\frac{1}{10} \\cdot 100\\% = \\mathbf{10\\%}$$`,
      },
    ],
    answer: `A kapott sóoldat $10\\%$-os lesz.`,
  },

  // ── Közepes feladatok (difficulty: 2) ──────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Visszakövetkeztetés két lépésből és kamatos kamat',
    difficulty: 2,
    basedOn: 'Egymást követő százalékos változások és összetett szorzó',
    problem: `a) Egy város lakossága az $1$. évben $10\\%$-kal nőtt, a $2$. évben $10\\%$-kal csökkent. Ha most $99\\,000$ lakosa van, mennyi volt a lakosság $2$ évvel ezelőtt?
b) Egy bankbetét $2$ év alatt évi azonos százalékos kamatos kamattal $21\\%$-ot növekedett. Hány százalékos volt az éves kamatláb?`,
    steps: [
      {
        text: `**a)** Jelöljük a $2$ évvel ezelőtti lakosságot $x$-szel. Az $1$. év szorzója $1{,}10$, a $2$. év szorzója $0{,}90$:
$$x \\cdot 1{,}10 \\cdot 0{,}90 = 99\\,000 \\implies 0{,}99x = 99\\,000 \\implies x = \\frac{99\\,000}{0{,}99} = \\mathbf{100\\,000}$$
Tehát $2$ évvel ezelőtt **$100\\,000$ lakosa** volt a városnak.`,
      },
      {
        text: `**b)** Ha az éves kamatláb $p\\%$ és az éves szorzó $k = 1 + \\frac{p}{100}$, akkor $2$ év alatt a tőke $k^2$-szeresére nő. A $21\\%$-os növekedés $1{,}21$-szerest jelent:
$$k^2 = 1{,}21 \\implies k = 1{,}10 \\quad (\\text{mert } 1{,}1 \\cdot 1{,}1 = 1{,}21)$$
Az $1{,}10$ szorzó **$10\\%$-os** éves kamatlábat jelent.`,
      },
    ],
    answer: `a) $100\\,000$ lakos; b) $10\\%$-os éves kamatláb.`,
  },
  {
    type: 'example',
    title: 'Téglalap területtartása és kocka térfogatváltozása',
    difficulty: 2,
    basedOn: 'Geometriai méretváltozások és kamatos kamat',
    problem: `a) Egy téglalap hosszúságát $20\\%$-kal csökkentjük. Hány százalékkal kell növelni a szélességét, hogy a területe változatlan maradjon?
b) Egy kocka minden élét $10\\%$-kal megnöveljük. Hány százalékkal nő a kocka térfogata?`,
    steps: [
      {
        text: `**a)** A téglalap eredeti oldalai $a$ és $b$, területe $T = a \\cdot b$. Az új hossz $0{,}8 \\cdot a$. Ha a szélesség szorzója $k$, akkor a változatlan területhez:
$$(0{,}8 \\cdot a) \\cdot (k \\cdot b) = a \\cdot b \\implies 0{,}8 \\cdot k = 1 \\implies k = \\frac{1}{0{,}8} = \\frac{10}{8} = 1{,}25$$
Az $1{,}25$-ös szorzó **$25\\%$-os növelést** jelent.`,
      },
      {
        text: `**b)** Legyen a kocka eredeti éle $a$, térfogata $V = a^3$. A $+10\\%$ után az új él $1{,}1 \\cdot a$, így az új térfogat:
$$V_{\\text{új}} = (1{,}1 \\cdot a)^3 = 1{,}1^3 \\cdot a^3 = 1{,}331 \\cdot a^3$$
*(Számolás: $1{,}1 \\cdot 1{,}1 = 1{,}21$, majd $1{,}21 \\cdot 1{,}1 = 1{,}331$.)*
A térfogat szorzója $1{,}331$, tehát a növekedés **$33{,}1\\%$**.`,
      },
    ],
    answer: `a) $25\\%$-kal kell növelni a szélességet; b) $33{,}1\\%$-kal nő a térfogat.`,
  },
  {
    type: 'example',
    title: 'Két különböző töménységű cukoroldat összekeverése',
    difficulty: 2,
    basedOn: 'Oldatok keverése és hígítása',
    problem: `Hány gramm $20\\%$-os és hány gramm $50\\%$-os cukoroldatot kell összekeverni, hogy pontosan $300\\text{ gramm}$ $30\\%$-os cukoroldatot kapjunk?`,
    figure: (
      <SolutionMixingDiagram
        title="20%-os és 50%-os oldat keverése 30%-osra"
        left={{ label: '20%-os oldat', mass: 'x g', percent: '20%-os', solute: '0,20x g cukor' }}
        right={{ label: '50%-os oldat', mass: '(300 − x) g', percent: '50%-os', solute: '0,50(300−x) g' }}
        result={{ label: 'Kívánt oldat', mass: '300 g', percent: '30%-os', solute: '90 g cukor' }}
        equationText="0,20x + 0,50(300 − x) = 90  →  x = 200 g, 300 − x = 100 g"
      />
    ),
    steps: [
      {
        text: `**1. Táblázat és egyenlet felírása:**
Legyen a $20\\%$-os oldat tömege $x\\text{ g}$. Mivel a teljes keverék $300\\text{ g}$, az $50\\%$-os oldat tömege $(300 - x)\\text{ g}$.
A keverékben lévő cukor összesen: $300 \\cdot 0{,}30 = \\mathbf{90\\text{ g}}$.`,
      },
      {
        text: `**2. Az oldott cukor egyenlete:**
$$0{,}20x + 0{,}50(300 - x) = 90$$
$$0{,}20x + 150 - 0{,}50x = 90 \\implies -0{,}30x = -60 \\implies x = \\frac{60}{0{,}30} = \\mathbf{200\\text{ g}}$$`,
      },
      {
        text: `**3. A másik oldat és ellenőrzés:**
Az $50\\%$-os oldat tömege: $300 - 200 = \\mathbf{100\\text{ g}}$.
*Ellenőrzés:* $200 \\cdot 0{,}20 + 100 \\cdot 0{,}50 = 40 + 50 = 90\\text{ g}$ cukor, ami $300\\text{ g}$-ban pontosan $\\frac{90}{300} = 30\\%$. ✓`,
      },
    ],
    answer: `$200\\text{ g}$ a $20\\%$-os és $100\\text{ g}$ az $50\\%$-os cukoroldatból.`,
  },

  // ── Nehéz feladatok (difficulty: 3) ────────────────────────
  { type: 'section', title: 'Nehéz feladatok' },
  {
    type: 'example',
    title: 'Árrés, kedvezmény és elvárt haszon',
    difficulty: 3,
    basedOn: 'Akciók, árrés és ajánlatok összehasonlítása',
    problem: `Egy kereskedő úgy szeretné meghatározni az áruk kikiáltási (címke) árát, hogy a $20\\%$-os szezonvégi engedmény megadása után is **$10\\%$ haszna** maradjon a beszerzési árhoz képest. Hány százalékkal tegye a beszerzési ár fölé a kikiáltási árat?`,
    steps: [
      {
        text: `Válasszuk a **beszerzési árat** $100\\text{ Ft}$-nak (vagy jelöljük $B$-vel)!
A $10\\%$ haszon azt jelenti, hogy a végső (akciós) eladási árnak $100 \\cdot 1{,}10 = \\mathbf{110\\text{ Ft}}$-nak kell lennie.`,
      },
      {
        text: `Ez a $110\\text{ Ft}$-os eladási ár úgy keletkezik, hogy a keresett kikiáltási árból ($K$) levonunk $20\\%$-ot, vagyis $K$-t megszorozzuk $0{,}80$-nal:
$$K \\cdot 0{,}80 = 110 \\implies K = \\frac{110}{0{,}80} = \\frac{1100}{8} = \\mathbf{137{,}5\\text{ Ft}}$$`,
      },
      {
        text: `Mivel a beszerzési ár $100\\text{ Ft}$ volt, a kikiáltási ár $137{,}5 - 100 = \\mathbf{37{,}5\\%}$-kal magasabb a beszerzési árnál!
*(Ellenőrzés: $137{,}5 \\cdot 0{,}80 = 110$, ami pontosan $+10\\%$ a $100$-hoz képest. ✓)*`,
      },
    ],
    answer: `A beszerzési ár fölé $37{,}5\\%$-kal kell tenni a kikiáltási árat.`,
  },
  {
    type: 'example',
    title: 'Aszalt gyümölcs és a szárazanyag-megmaradás',
    difficulty: 3,
    basedOn: 'Szárazanyag-megmaradás és a számolás menetének leírása',
    problem: `A friss szilva víztartalma $80\\%$. Szárítás (aszalás) után az aszalt szilva víztartalma $20\\%$-ra csökken. Hány kilogramm aszalt szilvát kapunk $120\\text{ kg}$ friss szilvából? Írd le a számolás menetét!`,
    figure: (
      <DryMatterBalance
        title="120 kg friss szilva aszalása (80% vízből 20% víz)"
        freshTotalLabel="120 kg friss szilva"
        freshDryShort="24 kg"
        freshDryLabel="24 kg szárazanyag (20%)"
        freshWaterLabel="96 kg víz (80%)"
        driedTotalLabel="30 kg aszalt szilva"
        driedDryShort="80%"
        driedWaterShort="20%"
        driedBreakdownLabel="24 kg szárazanyag + 6 kg víz"
        footer="A 24 kg szárazanyag az aszalt szilva 80%-a → 24 : 0,80 = 30 kg!"
      />
    ),
    steps: [
      {
        text: `**1. Szárazanyag aránya és tömege a friss szilvában:**
Ha a friss szilva $80\\%$-a víz, akkor a szárazanyag aránya $100\\% - 80\\% = 20\\%$.
$$m_{\\text{száraz}} = 120\\text{ kg} \\cdot 0{,}20 = \\mathbf{24\\text{ kg}}$$`,
      },
      {
        text: `**2. Szárazanyag aránya az aszalt szilvában:**
Aszalás során csak a víz távozik, tehát a szárazanyag továbbra is pontosan **$24\\text{ kg}$**. Az aszalt szilvában a víz $20\\%$, ezért a szárazanyag $100\\% - 20\\% = \\mathbf{80\\%}$!`,
      },
      {
        text: `**3. Az aszalt szilva teljes tömege:**
A $24\\text{ kg}$ tehát az aszalt szilva tömegének $80\\%$-a ($0{,}80$-szorosa):
$$m_{\\text{aszalt}} = \\frac{24}{0{,}80} = \\frac{240}{8} = \\mathbf{30\\text{ kg}}$$
*(Ellenőrzés: $30\\text{ kg}$ aszalt szilvában $24\\text{ kg}$ szárazanyag és $6\\text{ kg}$ víz van; $\\frac{6}{30} = 20\\%$ víz. ✓)*`,
      },
    ],
    answer: `$120\\text{ kg}$ friss szilvából $30\\text{ kg}$ aszalt szilvát kapunk.`,
  },
  {
    type: 'example',
    title: 'Háromlépéses üzleti és kuponos ár-összehasonlítás',
    difficulty: 3,
    basedOn: 'Akciók, árrés és ajánlatok összehasonlítása',
    problem: `Egy sportcipő eredeti ára két webáruházban egyaránt $24\\,000\\text{ Ft}$:
- A **Párduc Webshop** előbb $25\\%$-os szezonális kedvezményt ad, majd a leértékelt árból a hűségkártyával további $10\\%$ engedményt ad.
- A **Villám Webshop** előbb ad egy $3000\\text{ Ft}$-os kupont, majd a fennmaradó összegből levon $20\\%$-ot.
Melyik webáruházban olcsóbb a cipő, és mennyivel?`,
    steps: [
      {
        text: `**1. Párduc Webshop ára (két egymást követő százalékos engedmény):**
- $25\\%$ engedmény szorzója: $0{,}75$; további $10\\%$ szorzója: $0{,}90$.
- Összetett szorzó: $0{,}75 \\cdot 0{,}90 = 0{,}675$.
$$24\\,000 \\cdot 0{,}675 = \\mathbf{16\\,200\\text{ Ft}}$$
*(Lépésenként: $24\\,000 \\cdot 0{,}75 = 18\\,000\\text{ Ft}$, majd $18\\,000 \\cdot 0{,}90 = 16\\,200\\text{ Ft}$.)*`,
      },
      {
        text: `**2. Villám Webshop ára (előbb fix kupon, utána százalékos kedvezmény):**
- A $3000\\text{ Ft}$-os kupon levonása után: $24\\,000 - 3000 = 21\\,000\\text{ Ft}$.
- Ebből $20\\%$ kedvezmény ($\\cdot 0{,}80$):
$$21\\,000 \\cdot 0{,}80 = \\mathbf{16\\,800\\text{ Ft}}$$`,
      },
      {
        text: `**3. Összehasonlítás:**
$16\\,800 - 16\\,200 = 600\\text{ Ft}$. A **Párduc Webshopban** olcsóbb a cipő **$600\\text{ Ft}$-tal**.`,
      },
    ],
    answer: `A Párduc Webshopban olcsóbb a cipő $600\\text{ Ft}$-tal ($16\\,200\\text{ Ft}$ vs. $16\\,800\\text{ Ft}$).`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'A százalékok puszta összeadása vagy kivonása szorzás helyett',
    wrong: `„Ha egy telefon ára kétszer csökken $10\\%$-kal, akkor összesen $10\\% + 10\\% = 20\\%$-kal lett olcsóbb.”`,
    why: `A második $10\\%$-os csökkentés már a **csökkentett árból** ($90\\%$-ból) vonódik le, ami csak $9\\text{ százalékpont}$, nem $10$!`,
    right: `Szorozd össze a szorzókat: $0{,}90 \\cdot 0{,}90 = 0{,}81$, tehát a teljes csökkenés $100\\% - 81\\% = \\mathbf{19\\%}$.`,
  },
  {
    type: 'mistake',
    title: 'Víztartalom arányosítása szárazanyag helyett aszalásnál',
    wrong: `„A friss gyümölcsben $80\\%$ víz volt, az aszaltban $20\\%$, vagyis a víz negyedére csökkent, így a tömeg is $100 : 4 = 25\\text{ kg}$ — vagy $100 \\cdot 0{,}2 = 20\\text{ kg}$.”`,
    why: `A víztartalom százalékai **más-más teljes tömeghez** viszonyulnak, ezért közvetlenül nem szabad elosztani őket! Mindig a **változatlan mennyiségre** (a szárazanyagra vagy az oldott anyagra) kell építeni.`,
    right: `Számold ki a szárazanyag tömegét ($100 \\cdot 0{,}20 = 20\\text{ kg}$), majd nézd meg, hány százalék ez az új állapotban ($80\\%$), végül ossz: $20 : 0{,}80 = 25\\text{ kg}$.`,
  },
  {
    type: 'mistake',
    title: 'Oldat tömegének elfelejtett növelése hígításnál',
    wrong: `„$200\\text{ g}$ $10\\%$-os sóoldathoz $50\\text{ g}$ vizet öntünk: a só $20\\text{ g}$, így a töménység $\\frac{20}{200} \\dots$ vagy a $50\\text{ g}$-hoz viszonyítjuk.”`,
    why: `A töménység nevezője mindig a **teljes új oldat tömege** ($m_{\\text{eredeti}} + m_{\\text{víz}}$), nem az eredeti tömeg és nem is a hozzáadott víz tömege!`,
    right: `Új tömeg: $200 + 50 = 250\\text{ g}$, só: $20\\text{ g}$, töménység: $\\frac{20}{250} = 0{,}08 = \\mathbf{8\\%}$.`,
  },
  {
    type: 'tip',
    title: 'Gyors realitás-ellenőrzés minden többlépéses feladat végén',
    body: `- **Egymást követő $+p\\%$, $-p\\%$:** az eredmény mindig **kisebb** az eredetinél!
- **Keverés:** a keverék töménysége mindig **szigorúan a két kiindulási töménység közé** esik (és ahhoz van közelebb, amelyikből több van!).
- **Aszalás / hígítás:** szárazanyag vagy só nem keletkezhet a semmiből — ellenőrizd a végén, hogy ugyanannyi gramm/kg van-e az új állapotban is!`,
  },

  // ── Így jöhet a felvételin (exam-task) ─────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'OH 8. osztályos 6. feladat minta — Tavaszi akciók és egyenlő árcsökkentések',
    points: 5,
    problem: `Egy elektronikai üzletben egy fejhallgató eredeti ára $16\\,000\\text{ Ft}$.
a) Az üzlet áprilisban $25\\%$-kal csökkenti az árát, majd májusban a csökkentett árból még egy $2000\\text{ Ft}$-os kupont is be lehet váltani. Mennyibe kerül a fejhallgató májusban a kuponnal?
b) Egy másik üzletben ugyanaz a $16\\,000\\text{ Ft}$-os fejhallgató úgy kerül $10\\,240\\text{ Ft}$-ba, hogy két egymást követő, **egyenlő százalékos** árcsökkentést adtak rá. Hány százalékos volt egy-egy lépésben a kedvezmény? *(Írd le a számolás menetét!)*`,
    steps: [
      {
        text: `**a)** Először számoljuk ki a $25\\%$-os árcsökkentés ($\\cdot 0{,}75$) utáni áprilisi árat:
$$16\\,000 \\cdot 0{,}75 = 12\\,000\\text{ Ft}$$
Ebből vonjuk le a $2000\\text{ Ft}$-os kupont:
$$12\\,000 - 2000 = \\mathbf{10\\,000\\text{ Ft}}$$`,
      },
      {
        text: `**b)** Számoljuk ki, hányszorosára csökkent az ár a két egyenlő lépés során összesen:
$$k_{\\text{összetett}} = \\frac{10\\,240}{16\\,000} = \\frac{1024}{1600} = \\frac{64}{100} = 0{,}64$$
Mivel mindkét lépésben ugyanazzal a $k$ szorzóval szoroztunk:
$$k^2 = 0{,}64 \\implies k = 0{,}80 \\quad (\\text{mert } 0{,}8 \\cdot 0{,}8 = 0{,}64)$$
A $0{,}80$-as szorzó **$20\\%$-os** csökkentést jelent lépésenként.
*(Ellenőrzés: $16\\,000 \\cdot 0{,}80 = 12\\,800\\text{ Ft}$, majd $12\\,800 \\cdot 0{,}80 = 10\\,240\\text{ Ft}$. ✓)*`,
      },
    ],
    answer: `a) $10\\,000\\text{ Ft}$; b) lépésenként $20\\%$-os volt a kedvezmény.`,
    scoring: [
      `a) 2 pont: 1 pont az áprilisi ár ($12\\,000\\text{ Ft}$) meghatározásáért, 1 pont a kupon levonásáért ($10\\,000\\text{ Ft}$).`,
      `b) 3 pont: 1 pont a teljes szorzó ($0{,}64$) felírásáért, 1 pont a $k = 0{,}80$ meghatározásáért, 1 pont a helyes válaszért ($20\\%$).`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Összetett felvételi feladat — Oldatok keverése és téglalap területe',
    points: 6,
    problem: `Oldd meg az alábbi két szöveges feladatot! *(Írd le a számolás menetét!)*
a) Egy laboratóriumban $300\\text{ g}$ $12\\%$-os sóoldatot összekevernek $200\\text{ g}$ $27\\%$-os sóoldattal. Hány százalékos lesz a kapott keverék?
b) Egy téglalap egyik oldalát $25\\%$-kal megnöveljük, a másik oldalát $20\\%$-kal csökkentjük. Hány százalékkal változik meg a téglalap területe?`,
    steps: [
      {
        text: `**a)** Számoljuk ki az egyes oldatokban lévő só tömegét:
- Az $1$. oldatban: $300 \\cdot 0{,}12 = 36\\text{ g}$ só.
- A $2$. oldatban: $200 \\cdot 0{,}27 = 54\\text{ g}$ só.
Összes só: $36 + 54 = 90\\text{ g}$. Teljes oldattömeg: $300 + 200 = 500\\text{ g}$.
A keverék töménysége:
$$\\frac{90}{500} \\cdot 100\\% = \\frac{18}{100} \\cdot 100\\% = \\mathbf{18\\%}$$`,
      },
      {
        text: `**b)** Legyen az eredeti téglalap két oldala $a$ és $b$, területe $T = a \\cdot b$.
- A $+25\\%$-kal növelt oldal: $1{,}25 \\cdot a$.
- A $-20\\%$-kal csökkentett oldal: $0{,}80 \\cdot b$.
Az új terület:
$$T_{\\text{új}} = (1{,}25 \\cdot a) \\cdot (0{,}80 \\cdot b) = (1{,}25 \\cdot 0{,}80) \\cdot a \\cdot b = 1{,}00 \\cdot T$$
Mivel az összetett szorzó pontosan $1$, a téglalap területe **nem változik meg ($0\\%$ változás)**!`,
      },
    ],
    answer: `a) $18\\%$-os lesz a keverék; b) a téglalap területe nem változik ($0\\%$ változás).`,
    scoring: [
      `a) 3 pont: 1 pont a két sómennyiség ($36\\text{ g}$ és $54\\text{ g}$) kiszámításáért, 1 pont a teljes tömeg ($500\\text{ g}$) és az összes só ($90\\text{ g}$) felírásáért, 1 pont a végeredményért ($18\\%$).`,
      `b) 3 pont: 1 pont a két oldalszorzó ($1{,}25$ és $0{,}80$) felírásáért, 1 pont az összetett szorzó ($1{,}25 \\cdot 0{,}80 = 1$) kiszámításáért, 1 pont a helyes következtetésért (nem változik).`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: 'Ha átismételnéd az összetett szorzó vagy az oldatkeverés szabályait, térj vissza a Tananyag fülre.',
  },
];
