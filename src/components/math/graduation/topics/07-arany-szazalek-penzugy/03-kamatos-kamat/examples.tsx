import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  CompoundTimeline,
  LogTimeSolveFigure,
  SubAnnualCompoundingChart,
  TwoProcessesIntersection,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 7.3 Kamatos kamat, exponenciális növekedés és csökkenés – KIDOLGOZOTT FELADATOK.
 * A `basedOn` mezők a Tananyag (theory.tsx) szakaszcímeit hivatkozzák PONTOSAN.
 */
export const kamatosKamatExamples: GradLessonBlock[] = [
  // ── 1. Alap- és középszintű példák ─────────────────────────
  { type: 'section', title: 'Kamatos kamat és exponenciális változás' },
  {
    type: 'example',
    title: 'Egyszerű kamat és kamatos kamat összehasonlítása',
    difficulty: 1,
    basedOn: 'Egyszerű kamat és kamatos kamat',
    levels: KOZEP,
    problem: `Anna 500 000 Ft-ot tesz bankba 5 évre, évi 6%-os kamatlábbal. Mennyivel kap többet 5 év múlva kamatos kamatozással, mint egyszerű kamatozással? (Kerekíts forintra!)`,
    steps: [
      {
        text: `**Egyszerű kamattal** minden évben az eredeti 500 000 Ft $6\\%$-át kapja ($30\\,000$ Ft/év):
$$
T_{\\text{egyszerű}} = 500\\,000 \\cdot (1 + 5 \\cdot 0{,}06) = 500\\,000 \\cdot 1{,}3 = 650\\,000\\text{ Ft.}
$$`,
      },
      {
        text: `**Kamatos kamattal** a kamattényező $q = 1{,}06$, így 5 év múlva:
$$
T_{\\text{kamatos}} = 500\\,000 \\cdot 1{,}06^5 \\approx 500\\,000 \\cdot 1{,}3382256 \\approx 669\\,113\\text{ Ft.}
$$`,
      },
      {
        text: `A különbség: $669\\,113 - 650\\,000 = 19\\,113\\text{ Ft}$.`,
      },
    ],
    answer: `Kamatos kamattal **19 113 Ft-tal** kap többet (669 113 Ft a 650 000 Ft-tal szemben).`,
  },
  {
    type: 'example',
    title: 'Tőke és összes kamat kiszámítása',
    difficulty: 1,
    basedOn: 'A kamatos kamat képlete és a kamattényező',
    problem: `Egy 1 200 000 Ft-os betét 8 éven át évi 4,5%-os kamatos kamattal kamatozik.
a) Mennyi lesz a tőke a 8. év végén?
b) Mennyi kamatot termelt a betét összesen a 8 év alatt?`,
    steps: [
      {
        text: `**a)** A kamattényező $q = 1 + \\frac{4{,}5}{100} = 1{,}045$, az évek száma $n = 8$:
$$
T_8 = 1\\,200\\,000 \\cdot 1{,}045^8 \\approx 1\\,200\\,000 \\cdot 1{,}4221006 \\approx 1\\,706\\,521\\text{ Ft.}
$$`,
        figure: (
          <CompoundTimeline
            nodes={[
              { label: '1,20 M', sub: '0. év' },
              { label: '1,254 M', sub: '1. év' },
              { label: '1,310 M', sub: '2. év' },
              { label: '…', sub: '', tone: 'muted' },
              { label: '?', sub: '8. év', tone: 'unknown' },
            ]}
            stepLabel="· 1,045"
            summaryLabel="8 év alatt: · 1,045⁸"
          />
        ),
      },
      {
        text: `**b)** Az összes megtermelt kamat a végső és a kezdőtőke különbsége:
$$
K_8 = T_8 - T_0 = 1\\,706\\,521 - 1\\,200\\,000 = 506\\,521\\text{ Ft.}
$$`,
      },
    ],
    answer: `a) Kb. **1 706 521 Ft**; b) az összes kamat kb. **506 521 Ft**.`,
  },
  {
    type: 'example',
    title: 'Gépkocsi értékcsökkenése',
    difficulty: 1,
    basedOn: 'Egyenletes százalékos növekedés és csökkenés',
    problem: `Egy új személyautó ára 5 400 000 Ft. Az értéke évente 15%-kal csökken.
a) Mennyit ér az autó 4 év múlva?
b) Összesen hány százalékkal csökkent az értéke a 4 év alatt?`,
    steps: [
      {
        text: `**a)** Évi $15\\%$-os csökkenésnél a tényező $q = 1 - 0{,}15 = 0{,}85$. Négy év múlva:
$$
T_4 = 5\\,400\\,000 \\cdot 0{,}85^4 = 5\\,400\\,000 \\cdot 0{,}52200625 \\approx 2\\,818\\,834\\text{ Ft.}
$$`,
      },
      {
        text: `**b)** Négy év alatt az eredeti ár $0{,}85^4 \\approx 0{,}5220 = 52{,}20\\%$-a maradt meg, így a teljes csökkenés:
$$
(1 - 0{,}85^4) \\cdot 100\\% \\approx 47{,}80\\%.
$$
(Figyeld meg: **nem** $4 \\cdot 15\\% = 60\\%$!)`,
      },
    ],
    answer: `a) Kb. **2 818 834 Ft**; b) összesen **47,80%-kal** csökkent.`,
  },
  {
    type: 'example',
    title: 'Radioaktív izotóp felezési ideje',
    difficulty: 2,
    basedOn: 'Felezési idő és duplázódási idő',
    problem: `A jód-131 izotóp felezési ideje 8 nap. Egy laboratóriumi mintában kezdetben 240 mg jód-131 van.
a) Mennyi marad belőle 20 nap múlva?
b) Hány nap múlva csökken a mennyisége pontosan 15 mg-ra?`,
    steps: [
      {
        text: `**a)** A felezési idő $T_{1/2} = 8$ nap, tehát $t = 20$ nap alatt $\\frac{20}{8} = 2{,}5$ felezési idő telik el:
$$
N(20) = 240 \\cdot \\left(\\frac{1}{2}\\right)^{20/8} = 240 \\cdot 0{,}5^{2{,}5} \\approx 42{,}43\\text{ mg.}
$$`,
      },
      {
        text: `**b)** Oldjuk meg a $240 \\cdot \\left(\\frac{1}{2}\\right)^{t/8} = 15$ egyenletet:
$$
\\left(\\frac{1}{2}\\right)^{t/8} = \\frac{15}{240} = \\frac{1}{16} = \\left(\\frac{1}{2}\\right)^4 \\quad \\Longrightarrow \\quad \\frac{t}{8} = 4 \\quad \\Longrightarrow \\quad t = 32\\text{ nap.}
$$`,
      },
    ],
    answer: `a) Kb. **42,43 mg**; b) pontosan **32 nap** múlva.`,
  },
  {
    type: 'example',
    title: 'Kezdőtőke és átlagos éves növekedés visszaszámítása',
    difficulty: 2,
    basedOn: 'Kezdőérték és kamatláb visszaszámítása',
    problem: `a) Mekkora kezdőtőkét helyezett el valaki évi 5%-os kamatos kamatra, ha 4 év múlva pontosan 972 405 Ft-ot vehetett fel?
b) Egy kisváros lakossága 5 év alatt 25 000 főről 30 416 főre nőtt. Átlagosan évente hány százalékkal gyarapodott a lakosság?`,
    steps: [
      {
        text: `**a)** A $T_4 = T_0 \\cdot 1{,}05^4$ összefüggésből kifejezzük $T_0$-t:
$$
T_0 = \\frac{972\\,405}{1{,}05^4} = \\frac{972\\,405}{1{,}21550625} = 800\\,000\\text{ Ft.}
$$`,
      },
      {
        text: `**b)** Öt év alatt $q^5 = \\frac{30\\,416}{25\\,000} = 1{,}21664$. Ebből 5. gyököt vonunk:
$$
q = \\sqrt[5]{1{,}21664} \\approx 1{,}0400 \\quad \\Longrightarrow \\quad p = (1{,}04 - 1) \\cdot 100\\% = 4{,}00\\%.
$$
Ellenőrzés: $25\\,000 \\cdot 1{,}04^5 = 30\\,416{,}32 \\approx 30\\,416$ ✓.`,
      },
    ],
    answer: `a) **800 000 Ft** volt a kezdőtőke; b) átlagosan évi **4,00%-kal** nőtt.`,
  },
  {
    type: 'example',
    title: 'Időtartam kiszámítása növekedésnél',
    difficulty: 2,
    basedOn: 'Az időtartam kiszámítása logaritmussal',
    problem: `Egy 800 000 Ft-os betét évi 7%-os kamatos kamattal kamatozik. Legalább hány egész év múlva haladja meg a tőke az 1 500 000 Ft-ot?`,
    steps: [
      {
        text: `A feltétel: $800\\,000 \\cdot 1{,}07^n > 1\\,500\\,000$. Osszuk el mindkét oldalt $800\\,000$-rel:
$$
1{,}07^n > \\frac{1\\,500\\,000}{800\\,000} = 1{,}875.
$$`,
        figure: <LogTimeSolveFigure q={1.07} targetRatio={1.875} nExact={9.29} />,
      },
      {
        text: `Vegyük mindkét oldal 10-es alapú logaritmusát, majd osszunk $\\lg 1{,}07 > 0$-val (a relációjel **marad**):
$$
n > \\frac{\\lg 1{,}875}{\\lg 1{,}07} \\approx \\frac{0{,}27300}{0{,}02938} \\approx 9{,}29.
$$`,
      },
      {
        text: `Mivel $n$ egész év, felfelé kerekítünk: $n = 10$.
**Ellenőrzés:** $n = 9$-re $800\\,000 \\cdot 1{,}07^9 \\approx 1\\,470\\,767$ Ft (még kevés); $n = 10$-re $800\\,000 \\cdot 1{,}07^{10} \\approx 1\\,573\\,721$ Ft (már meghaladja) ✓.`,
      },
    ],
    answer: `Legalább **10 egész év** múlva haladja meg az 1 500 000 Ft-ot.`,
  },
  {
    type: 'example',
    title: 'Időtartam csökkenésnél – relációfordítás',
    difficulty: 2,
    basedOn: 'Exponenciális egyenlőtlenségek és a relációfordítás',
    problem: `Egy 4 000 000 Ft értékű ipari gép értéke évente 12%-kal csökken. Hány teljes év múlva esik az értéke először 1 500 000 Ft alá?`,
    steps: [
      {
        text: `A tényező $q = 1 - 0{,}12 = 0{,}88$. A feltétel:
$$
4\\,000\\,000 \\cdot 0{,}88^n < 1\\,500\\,000 \\iff 0{,}88^n < 0{,}375.
$$`,
      },
      {
        text: `Mindkét oldal logaritmusát véve: $n \\cdot \\lg 0{,}88 < \\lg 0{,}375$.
Mivel $\\lg 0{,}88 \\approx -0{,}0555 < 0$, **negatív számmal osztunk**, ezért a relációjel **megfordul**:
$$
n > \\frac{\\lg 0{,}375}{\\lg 0{,}88} \\approx \\frac{-0{,}42597}{-0{,}05552} \\approx 7{,}67.
$$`,
      },
      {
        text: `A legkisebb megfelelő egész szám $n = 8$.
**Ellenőrzés:** $n = 7$-re $4\\,000\\,000 \\cdot 0{,}88^7 \\approx 1\\,634\\,702$ Ft (még felette); $n = 8$-ra $4\\,000\\,000 \\cdot 0{,}88^8 \\approx 1\\,438\\,538$ Ft (már alatta) ✓.`,
      },
    ],
    answer: `**8 teljes év** múlva esik az értéke 1 500 000 Ft alá.`,
  },

  // ── 2. Emelt szintű modellezési példák ─────────────────────
  { type: 'section', title: 'Emelt szintű modellezési feladatok', levels: EMELT },
  {
    type: 'example',
    title: 'Három banki ajánlat összehasonlítása effektív kamattal',
    difficulty: 2,
    basedOn: 'Éven belüli tőkésítés és effektív éves kamatláb',
    levels: EMELT,
    problem: `Három bank ajánlata ugyanarra a megtakarításra:
- **A bank:** évi 6,00%, éves tőkésítés ($m = 1$);
- **B bank:** évi 5,88%, havi tőkésítés ($m = 12$);
- **C bank:** évi 5,92%, negyedéves tőkésítés ($m = 4$).
Melyik ajánlat a legkedvezőbb?`,
    steps: [
      {
        text: `Számoljuk ki mindhárom ajánlat **effektív éves kamatlábát** ($p_{\\text{eff}} = [(1 + \\frac{p}{100m})^m - 1] \\cdot 100\\%$):`,
        figure: <SubAnnualCompoundingChart />,
      },
      {
        text: `- **A bank:** $p_{\\text{eff}, A} = 6{,}00\\%$.
- **B bank:** $\\left(1 + \\frac{0{,}0588}{12}\\right)^{12} - 1 = 1{,}0049^{12} - 1 \\approx 0{,}060411 \\Rightarrow p_{\\text{eff}, B} \\approx 6{,}04\\%$.
- **C bank:** $\\left(1 + \\frac{0{,}0592}{4}\\right)^4 - 1 = 1{,}0148^4 - 1 \\approx 0{,}060527 \\Rightarrow p_{\\text{eff}, C} \\approx 6{,}05\\%$.`,
      },
      {
        text: `Összehasonlítva: $6{,}05\\% > 6{,}04\\% > 6{,}00\\%$, tehát a **C bank** adja a legmagasabb tényleges hozamot.`,
      },
    ],
    answer: `A **C bank** ajánlata a legkedvezőbb ($p_{\\text{eff}} \\approx 6{,}05\\%$).`,
  },
  {
    type: 'example',
    title: 'Két város lakosságának találkozása',
    difficulty: 3,
    basedOn: 'Két exponenciális folyamat összehasonlítása és utolérése',
    levels: EMELT,
    problem: `Jelenleg az A város lakossága 40 000 fő és évente 2,5%-kal nő, míg a B város lakossága 55 000 fő és évente 1,2%-kal csökken. Hány egész év múlva lesz először nagyobb az A város lakossága, mint a B városé?`,
    steps: [
      {
        text: `Írjuk fel a két város lakosságát $n$ év múlva:
$$
A(n) = 40\\,000 \\cdot 1{,}025^n, \\qquad B(n) = 55\\,000 \\cdot 0{,}988^n.
$$`,
        figure: (
          <TwoProcessesIntersection
            a0={40}
            qa={1.025}
            b0={55}
            qb={0.988}
            labelA="A: 40 · 1,025ⁿ"
            labelB="B: 55 · 0,988ⁿ"
            unit="ezer fő"
          />
        ),
      },
      {
        text: `A feltétel $A(n) > B(n)$, rendezzük az $n$-edik hatványokat a bal oldalra:
$$
\\left(\\frac{1{,}025}{0{,}988}\\right)^n > \\frac{55\\,000}{40\\,000} = 1{,}375.
$$
Mivel $\\frac{1{,}025}{0{,}988} > 1$, a logaritmusa pozitív, így a relációjel marad:
$$
n > \\frac{\\lg 1{,}375}{\\lg(1{,}025 / 0{,}988)} \\approx \\frac{0{,}13830}{0{,}01597} \\approx 8{,}66.
$$`,
      },
      {
        text: `**Ellenőrzés:** $n = 8$-ra $A(8) \\approx 48\\,736 < B(8) \\approx 49\\,937$; $n = 9$-re $A(9) \\approx 49\\,955 > B(9) \\approx 49\\,337$ ✓.`,
      },
    ],
    answer: `**9 egész év** múlva előzi meg az A város lakossága a B városét.`,
  },
  {
    type: 'example',
    title: 'Kamatadó és infláció együttes hatása',
    difficulty: 3,
    basedOn: 'Kamatadó, infláció és reálhozam',
    levels: EMELT,
    problem: `Egy 2 000 000 Ft-os betétet 5 évre helyeznek el évi 8%-os bruttó kamatra, a kamatadó 15%.
a) Mennyi lesz a nettó végső összeg, ha a kamatadót **minden év végén** levonják, és mennyi, ha **csak az 5. év végén**?
b) Mennyi a betét éves **reálkamatlába** és 5 év utáni **reálértéke** éves adólevonásnál, ha az éves infláció mind az 5 évben 4%?`,
    steps: [
      {
        text: `**a) Éves adólevonás:** a nettó kamatláb $p_{\\text{nettó}} = 8\\% \\cdot (1 - 0{,}15) = 6{,}8\\%$:
$$
T_{\\text{éves}} = 2\\,000\\,000 \\cdot 1{,}068^5 \\approx 2\\,778\\,985\\text{ Ft.}
$$
**Futamidő végi adólevonás:** előbb a bruttó tőke $T_{\\text{bruttó}} = 2\\,000\\,000 \\cdot 1{,}08^5 \\approx 2\\,938\\,656$ Ft, a teljes kamat $938\\,656$ Ft, ennek $85\\%$-a marad meg:
$$
T_{\\text{végső}} = 2\\,000\\,000 + 938\\,656 \\cdot 0{,}85 \\approx 2\\,797\\,858\\text{ Ft.}
$$`,
      },
      {
        text: `**b) Reálkamatláb és reálérték:** $q_{\\text{nettó}} = 1{,}068$, $q_{\\text{inf}} = 1{,}04$:
$$
p_{\\text{reál}} = \\left(\\frac{1{,}068}{1{,}04} - 1\\right) \\cdot 100\\% \\approx 2{,}69\\%.
$$
Az 5. év végi reálérték (mai vásárlóerőn):
$$
T_{\\text{reál}} = \\frac{2\\,778\\,985}{1{,}04^5} \\approx 2\\,284\\,123\\text{ Ft.}
$$`,
      },
    ],
    answer: `a) Éves levonással **2 778 985 Ft**, futamidő végivel **2 797 858 Ft** (18 873 Ft előny); b) reálkamatláb **2,69%**, reálérték **2 284 123 Ft**.`,
  },
  {
    type: 'example',
    title: 'Változó kamatláb és közbenső befizetés',
    difficulty: 3,
    basedOn: 'Változó kamatláb és összetett modellezés',
    levels: EMELT,
    problem: `Egy befektetési számlára 1 000 000 Ft-ot tesznek be. Az első 3 évben évi 5%-kal, a következő 2 évben évi 8%-kal kamatozik a tőke. A 3. év végén (közvetlenül a kamat jóváírása után) még 500 000 Ft-ot befizetnek a számlára.
a) Mennyi pénz lesz a számlán az 5. év végén?
b) A közbenső befizetéstől függetlenül mennyi volt a számla **átlagos éves kamatlába** az 5 év során?`,
    steps: [
      {
        text: `**a)** Számoljuk ki az egyenleget a 3. év végén, a kamatjóváírás után:
$$
T_3 = 1\\,000\\,000 \\cdot 1{,}05^3 = 1\\,157\\,625\\text{ Ft.}
$$
Hozzáadjuk az újabb 500 000 Ft-ot: $1\\,157\\,625 + 500\\,000 = 1\\,657\\,625$ Ft. Ez az összeg kamatozik még 2 évig évi $8\\%$-kal:
$$
T_5 = 1\\,657\\,625 \\cdot 1{,}08^2 = 1\\,657\\,625 \\cdot 1{,}1664 = 1\\,933\\,453{,}8 \\approx 1\\,933\\,454\\text{ Ft.}
$$`,
      },
      {
        text: `**b)** Az 5 év együttes kamattényezője $1{,}05^3 \\cdot 1{,}08^2$, az átlagos éves tényező ennek 5. gyöke:
$$
q_{\\text{átl}} = \\sqrt[5]{1{,}05^3 \\cdot 1{,}08^2} = \\sqrt[5]{1{,}3502538} \\approx 1{,}0619 \\quad \\Longrightarrow \\quad p_{\\text{átl}} \\approx 6{,}19\\%.
$$`,
      },
    ],
    answer: `a) Kb. **1 933 454 Ft**; b) az átlagos éves kamatláb kb. **6,19%**.`,
  },

  // ── 3. Tipikus hibák (5 db) ────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'Kamatos kamat helyett egyszerű kamattal számolás',
    wrong: `„500 000 Ft 5 évig évi 6%-kal: az 5 · 6% = 30%, tehát 500 000 · 1,3 = 650 000 Ft.”`,
    why: `Ez csak egyszerű kamatozásnál igaz, amikor a kamat nem kamatozik tovább. Többéves lekötéseknél és egyenletes százalékos növekedésnél a tényezők **szorzódnak**, nem adódnak össze!`,
    right: `Kamatos kamatnál hatványozunk: $500\\,000 \\cdot 1{,}06^5 \\approx 669\\,113\\text{ Ft}$.`,
  },
  {
    type: 'mistake',
    title: 'Évi 10%-os értékcsökkenés 10 év alatt nem 0 Ft!',
    wrong: `„Ha egy gép értéke évente 10%-kal csökken, akkor 10 év alatt 10 · 10% = 100%-kal csökken, vagyis 0 Ft-ot ér.”`,
    why: `Minden évben az **aktuális** (egyre kisebb) érték $10\\%$-át veszíti el, vagyis mindig a $90\\%$-a marad meg. Pozitív számot $0{,}9$-cel szorozva soha nem kapunk nullát.`,
    right: `10 év múlva az eredeti érték $0{,}9^{10} \\approx 0{,}3487$, azaz még **34,87%-a** megvan (a csökkenés $65{,}13\\%$, nem $100\\%$).`,
  },
  {
    type: 'mistake',
    title: 'Átlagos éves növekedésnél n-edik gyök helyett osztás n-nel',
    wrong: `„A népesség 4 év alatt 20%-kal nőtt, tehát évente átlagosan 20% / 4 = 5%-kal.”`,
    why: `Ha évente $5\\%$-kal nőne, akkor 4 év alatt $1{,}05^4 \\approx 1{,}2155$, vagyis $21{,}55\\%$-kal nőne, nem $20\\%$-kal. A százalékos növekedések átlaga **mértani közép**, nem számtani.`,
    right: `Az éves tényező $q = \\sqrt[4]{1{,}20} \\approx 1{,}0466$, tehát az átlagos éves növekedés **4,66%**.`,
  },
  {
    type: 'mistake',
    title: 'Relációfordítás elmaradása csökkenő exponenciális egyenlőtlenségnél',
    wrong: `„$0{,}85^n < 0{,}5 \\Rightarrow n \\cdot \\lg 0{,}85 < \\lg 0{,}5 \\Rightarrow n < \\frac{\\lg 0{,}5}{\\lg 0{,}85} \\approx 4{,}27$.”`,
    why: `Mivel $0{,}85 < 1$, a logaritmusa **negatív** ($\\lg 0{,}85 \\approx -0{,}0706 < 0$). Negatív számmal való osztáskor az egyenlőtlenség iránya **megfordul**! (Józan ésszel is: a felénél kevesebb **több** idő múlva lesz, nem kevesebb.)`,
    right: `Osztáskor fordítsuk meg a jelet: $n > \\frac{\\lg 0{,}5}{\\lg 0{,}85} \\approx 4{,}27$, tehát legalább **5 év** múlva.`,
  },
  {
    type: 'mistake',
    title: 'Havi tőkésítésnél az éves kamatláb használata havi helyett',
    levels: EMELT,
    wrong: `„Évi 6%-os kamat havi tőkésítéssel 2 évre: $T = T_0 \\cdot 1{,}06^{24}$.”`,
    why: `Az $1{,}06^{24}$ azt jelentené, hogy **havonta** kap $6\\%$ kamatot (az évi több mint $100\\%$ lenne!). Az évi $6\\%$ névleges kamatot el kell osztani $m = 12$-vel.`,
    right: `Egy hónapra $\\frac{6\\%}{12} = 0{,}5\\%$ jut, így 24 hónapra: $T = T_0 \\cdot \\left(1 + \\frac{0{,}06}{12}\\right)^{24} = T_0 \\cdot 1{,}005^{24}$.`,
  },

  // ── 4. Érettségi feladatok pontozással (4 db) ──────────────
  { type: 'section', title: 'Így jöhet az érettségin' },
  {
    type: 'exam-task',
    title: 'Középszint I. rész – Bankbetét 6 év után',
    points: 4,
    levels: KOZEP,
    problem: `Balázs 1 500 000 Ft-ot helyez el egy bankban 6 évre, évi 4%-os kamatos kamattal (kamatadótól eltekintünk). Mennyi pénze lesz a 6. év végén? Válaszát ezer forintra kerekítve adja meg!`,
    steps: [
      {
        text: `A kamattényező $q = 1 + \\frac{4}{100} = 1{,}04$, az évek száma $n = 6$.`,
      },
      {
        text: `Behelyettesítve a kamatos kamat képletébe:
$$
T_6 = 1\\,500\\,000 \\cdot 1{,}04^6 \\approx 1\\,500\\,000 \\cdot 1{,}265319 \\approx 1\\,897\\,979\\text{ Ft.}
$$`,
      },
      {
        text: `Ezer forintra kerekítve: **1 898 000 Ft**.`,
      },
    ],
    answer: `Balázsnak a 6. év végén körülbelül **1 898 000 Ft-ja** lesz.`,
    scoring: [
      'A kamattényező ($q = 1{,}04$) helyes meghatározása: **1 pont**',
      'A $T_6 = 1\\,500\\,000 \\cdot 1{,}04^6$ összefüggés felírása: **1 pont**',
      'Helyes számolás ($1\\,897\\,979$ Ft): **1 pont**',
      'Ezer forintra kerekített válasz megadása ($1\\,898\\,000$ Ft): **1 pont**',
    ],
  },
  {
    type: 'exam-task',
    title: 'Középszint II. rész – Erdőállomány növekedése',
    points: 12,
    levels: KOZEP,
    problem: `Egy erdőgazdaság faállománya jelenleg $120\\,000\\text{ m}^3$, és becslések szerint évente egyenletesen $3{,}2\\%$-kal növekszik.
a) Mekkora lesz a faállomány 5 év múlva? (Válaszát egész $\\text{m}^3$-re kerekítse!)
b) Hány teljes év múlva haladja meg a faállomány a $160\\,000\\text{ m}^3$-t?
c) Egy másik erdőterület faállománya 5 év alatt $120\\,000\\text{ m}^3$-ről $145\\,000\\text{ m}^3$-re nőtt. Átlagosan évente hány százalékkal gyarapodott ez a terület? (Válaszát két tizedesjegyre kerekítse!)`,
    steps: [
      {
        text: `**a)** A növekedési tényező $q = 1{,}032$. Öt év múlva:
$$
T_5 = 120\\,000 \\cdot 1{,}032^5 \\approx 120\\,000 \\cdot 1{,}170573 \\approx 140\\,469\\text{ m}^3.
$$`,
      },
      {
        text: `**b)** A feltétel: $120\\,000 \\cdot 1{,}032^n > 160\\,000$, azaz $1{,}032^n > \\frac{4}{3}$.
Mindkét oldal logaritmusát véve és $\\lg 1{,}032 > 0$-val osztva:
$$
n > \\frac{\\lg(4/3)}{\\lg 1{,}032} \\approx \\frac{0{,}12494}{0{,}01368} \\approx 9{,}13.
$$
Tehát legalább **10 teljes év** kell. (Ellenőrzés: $n=9$-re $159\\,330\\text{ m}^3$, $n=10$-re $164\\,429\\text{ m}^3$ ✓.)`,
      },
      {
        text: `**c)** Öt év alatt $q^5 = \\frac{145\\,000}{120\\,000} = \\frac{29}{24} \\approx 1{,}20833$. Innen:
$$
q = \\sqrt[5]{\\frac{29}{24}} \\approx 1{,}03857 \\quad \\Longrightarrow \\quad p \\approx 3{,}86\\%.
$$`,
      },
    ],
    answer: `a) Kb. **140 469 m³**; b) **10 teljes év** múlva; c) átlagosan évi **3,86%-kal**.`,
    scoring: [
      '**a)** Képlet felírása ($120\\,000 \\cdot 1{,}032^5$) és helyes kerekített eredmény ($140\\,469\\text{ m}^3$): **3 pont**',
      '**b)** Egyenlőtlenség felírása és rendezése ($1{,}032^n > 4/3$): **2 pont**',
      '**b)** Logaritmizálás, $n > 9{,}13$ meghatározása és felfelé kerekítés ($10$ év): **3 pont**',
      '**c)** $q^5 = 145/120$ felírása: **1 pont**',
      '**c)** Ötödik gyök kiszámítása ($q \\approx 1{,}0386$) és százalékos válasz ($3{,}86\\%$): **3 pont**',
    ],
  },
  {
    type: 'exam-task',
    title: 'Emelt szint – Két befektetés adóval és inflációval',
    points: 14,
    levels: EMELT,
    problem: `Egy befektető 3 000 000 Ft-ot szeretne elhelyezni 4 évre. Két bank közül választhat, mindkettőnél 15%-os kamatadó terheli a kamatot:
- **A bank:** évi 6,2%-os bruttó kamat, éves tőkésítés, a kamatadót **minden év végén** levonják a jóváírt kamatból.
- **B bank:** évi 6,0%-os névleges bruttó kamat, **havi** tőkésítés, a kamatadót **csak a 4. év végén**, egy összegben vonják le a teljes kamatból.

a) Melyik bankban kap nagyobb nettó összeget a 4. év végén, és mennyivel? (Kerekítsen forintra!)
b) A kedvezőbb ajánlat esetén mennyi lesz a 4. év végi nettó összeg **mai vásárlóértéke (reálértéke)**, ha az éves infláció mind a 4 évben 3,5%?`,
    steps: [
      {
        text: `**a) A bank:** az éves nettó kamatláb $p_{\\text{nettó}} = 6{,}2\\% \\cdot 0{,}85 = 5{,}27\\%$, így:
$$
T_A = 3\\,000\\,000 \\cdot 1{,}0527^4 \\approx 3\\,684\\,171\\text{ Ft.}
$$`,
      },
      {
        text: `**B bank:** 4 év alatt $4 \\cdot 12 = 48$ hónap telik el, a havi bruttó kamatláb $\\frac{6{,}0\\%}{12} = 0{,}5\\%$. A bruttó végső tőke:
$$
T_{B,\\text{bruttó}} = 3\\,000\\,000 \\cdot 1{,}005^{48} \\approx 3\\,811\\,467\\text{ Ft.}
$$
A 4 év alatt megtermelt bruttó kamat $3\\,811\\,467 - 3\\,000\\,000 = 811\\,467$ Ft, ennek $85\\%$-a marad meg:
$$
T_B = 3\\,000\\,000 + 811\\,467 \\cdot 0{,}85 \\approx 3\\,689\\,747\\text{ Ft.}
$$
A különbség: $3\\,689\\,747 - 3\\,684\\,171 = 5\\,576$ Ft a **B bank** javára.`,
      },
      {
        text: `**b)** A 4 év együttes inflációs tényezője $1{,}035^4$. A B bank nettó összegének reálértéke:
$$
T_{\\text{reál}} = \\frac{3\\,689\\,747}{1{,}035^4} \\approx 3\\,215\\,402\\text{ Ft.}
$$`,
      },
    ],
    answer: `a) A **B bank** kedvezőbb **5 576 Ft-tal** (3 689 747 Ft vs 3 684 171 Ft); b) a reálérték kb. **3 215 402 Ft**.`,
    scoring: [
      '**a)** A bank nettó kamatlábának ($5{,}27\\%$) és végső tőkéjének ($3\\,684\\,171$ Ft) kiszámítása: **4 pont**',
      '**a)** B bank havi kamatlába ($0{,}5\\%$), $48$ periódus és bruttó tőke ($3\\,811\\,467$ Ft): **3 pont**',
      '**a)** B bank futamidő végi adólevonása ($3\\,689\\,747$ Ft) és a két ajánlat összehasonlítása ($5\\,576$ Ft különbség): **4 pont**',
      '**b)** Reálérték felírása ($T_B / 1{,}035^4$) és helyes kiszámítása ($3\\,215\\,402$ Ft): **3 pont**',
    ],
  },
  {
    type: 'exam-task',
    title: 'Emelt szint – Két baktériumtenyészet versenye',
    points: 16,
    levels: EMELT,
    problem: `Egy biológiai kísérletben két baktériumtörzs szaporodását figyelik meg azonos időpillanattól ($t = 0$ óra):
- Az **A törzs** kezdeti egyedszáma $2\\,000$, és duplázódási ideje $3$ óra.
- A **B törzs** kezdeti egyedszáma $12\\,000$, és egyedszáma óránként $15\\%$-kal növekszik.

a) Hány százalékkal nő az A törzs egyedszáma 1 óra alatt? (Két tizedesjegyre kerekítve!)
b) Mekkora a két törzs egyedszáma 6 óra elteltével?
c) Hány óra múlva lesz egyenlő a két törzs egyedszáma? (Két tizedesjegyre kerekítve!)
d) Hány teljes óra elteltével haladja meg először az A törzs egyedszáma a B törzs egyedszámának a **kétszeresét**?`,
    steps: [
      {
        text: `**a)** Az A törzs modellje $A(t) = 2\\,000 \\cdot 2^{t/3} = 2\\,000 \\cdot \\left(2^{1/3}\\right)^t$. Az óránkénti szorzó:
$$
q_A = \\sqrt[3]{2} \\approx 1{,}25992 \\quad \\Longrightarrow \\quad p_A \\approx 25{,}99\\%.
$$`,
      },
      {
        text: `**b)** Hat óra múlva ($t = 6$):
$$
A(6) = 2\\,000 \\cdot 2^{6/3} = 2\\,000 \\cdot 4 = 8\\,000,
$$
$$
B(6) = 12\\,000 \\cdot 1{,}15^6 \\approx 27\\,757.
$$`,
      },
      {
        text: `**c)** Egyenlőség: $2\\,000 \\cdot q_A^t = 12\\,000 \\cdot 1{,}15^t \\iff \\left(\\frac{2^{1/3}}{1{,}15}\\right)^t = 6$.
Logaritmizálva (pontos $2^{1/3}$-dal számolva):
$$
t = \\frac{\\lg 6}{\\frac{1}{3}\\lg 2 - \\lg 1{,}15} \\approx \\frac{0{,}77815}{0{,}10034 - 0{,}06070} = \\frac{0{,}77815}{0{,}03964} \\approx 19{,}63\\text{ óra.}
$$`,
      },
      {
        text: `**d)** A feltétel $A(t) > 2 \\cdot B(t)$, azaz $2\\,000 \\cdot q_A^t > 24\\,000 \\cdot 1{,}15^t \\iff \\left(\\frac{2^{1/3}}{1{,}15}\\right)^t > 12$.
Mivel $\\frac{2^{1/3}}{1{,}15} > 1$, a relációjel marad:
$$
t > \\frac{\\lg 12}{\\frac{1}{3}\\lg 2 - \\lg 1{,}15} \\approx \\frac{1{,}07918}{0{,}03964} \\approx 27{,}22.
$$
Tehát **28 teljes óra** elteltével haladja meg először a kétszeresét.`,
      },
    ],
    answer: `a) Kb. **25,99%/óra**; b) $A(6) = 8\\,000$, $B(6) \\approx 27\\,757$; c) kb. **19,63 óra** múlva; d) **28 teljes óra** múlva.`,
    scoring: [
      '**a)** $q_A = \\sqrt[3]{2} \\approx 1{,}2599$ és $25{,}99\\%$ meghatározása: **3 pont**',
      '**b)** $A(6) = 8\\,000$ és $B(6) \\approx 27\\,757$ kiszámítása: **3 pont**',
      '**c)** Az egyenlet felírása és rendezése $\\left(2^{1/3}/1{,}15\\right)^t = 6$ alakra: **2 pont**',
      '**c)** Logaritmusos megoldás és $t \\approx 19{,}63$ óra: **3 pont**',
      '**d)** Az $A(t) > 2 B(t)$ egyenlőtlenség felírása, megoldása ($t > 27{,}22$) és egész órára kerekítés ($28$ óra): **5 pont**',
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: 'Ha valamelyik képletet vagy szabályt felelevenítenéd, ugorj vissza a **Tananyag** fülre, vagy teszteld magad a **Gyakorló kvízben**!',
  },
];
