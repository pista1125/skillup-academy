import type { LessonBlock } from '../../../types';
import {
  DryMatterBalance,
  OfferComparisonCard,
  SolutionMixingDiagram,
  SuccessiveChangeChain,
} from './figures';

/**
 * 5.6 Többlépéses százalékos feladatok – ELMÉLET (Tananyag fül, csak 8. osztályosoknak: '9-osztaly').
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const tobblepesesTheory: LessonBlock[] = [
  {
    type: 'text',
    body: `A 8. osztályos központi felvételin a százalékszámítás ritkán jelenik meg egyetlen puszta alapfeladatként: az **5. és 6. feladat** tipikusan **többlépéses szöveges feladat** (*„Írd le a számolás menetét!”*), ahol két egymást követő árváltozást kell követni, bolti akciókat kell összehasonlítani, vagy keverékek/oldatok töménységét kell meghatározni. Ezekben a feladatokban az alapgondolat az **5.5-ös leckéből ismert szorzó-módszer** és a **4.7-es leckéből ismert egyenletfelírás** összekapcsolása. Ebben a leckében az **összetett szorzótól** a **geometriai méretváltozáson** és a **bolti árrés–akció–haszon** láncolaton át egészen az **oldatkeverésig** és a **szárazanyag-megmaradásig** minden fontos típust megtanulsz.`,
  },

  // ── 1. Egymást követő százalékos változások és összetett szorzó ──
  { type: 'section', title: 'Egymást követő százalékos változások és összetett szorzó' },
  {
    type: 'definition',
    term: 'Összetett százalékos szorzó',
    body: `Ha egy mennyiséget egymás után többször változtatunk meg adott százalékkal, akkor a lépések **szorzószámai összeszorozhatók**:
- Ha az $A$ mennyiséget először $p\\%$-kal változtatjuk ($k_1$ szorzó), majd az új értéket $q\\%$-kal változtatjuk ($k_2$ szorzó), akkor a végső érték:
$$A_{\\text{végső}} = A \\cdot k_1 \\cdot k_2$$
- A **$k_{\\text{összetett}} = k_1 \\cdot k_2$** szorzó megmutatja a **kiindulási értékhez viszonyított** teljes változást:
  - ha $k_{\\text{összetett}} > 1$, akkor $(k_{\\text{összetett}} - 1) \\cdot 100\\%$ a nettó **növekedés**;
  - ha $k_{\\text{összetett}} < 1$, akkor $(1 - k_{\\text{összetett}}) \\cdot 100\\%$ a nettó **csökkenés**.`,
  },
  {
    type: 'figure',
    figure: <SuccessiveChangeChain />,
    caption: 'A +20%-os emelés (· 1,20) után a −20%-os csökkentés (· 0,80) már a megemelt 120 Ft-ból von le 20%-ot (24 Ft-ot!), ezért a végeredmény 96 Ft — vagyis 4%-os csökkenés!',
  },
  {
    type: 'rule',
    title: 'Számolás előre és visszafelé a szorzóláncon',
    body: `1. **Előre számolás:** Írd fel minden lépés szorzóját! Például egy $+10\\%$-os emelés ($\\cdot 1{,}10$), majd egy $-10\\%$-os csökkentés ($\\cdot 0{,}90$) összetett szorzója:
   $$1{,}10 \\cdot 0{,}90 = 0{,}99 \\implies -1\\%\\text{ csökkenés.}$$
   Két egymást követő emelésnél (pl. $+20\\%$, majd $+30\\%$):
   $$1{,}20 \\cdot 1{,}30 = 1{,}56 \\implies +56\\%\\text{ növekedés (NEM } 20\\% + 30\\% = 50\\%\\text{!).}$$
2. **Visszafelé számolás (eredeti ár keresése):** Ha a két változás utáni végső érték adott, **oszd el** a végső értéket az összetett szorzóval ($k_1 \\cdot k_2$), vagy haladj lépésről lépésre visszafelé osztással!
   Például ha $+10\\%$ majd $-10\\%$ után $99\\,000\\text{ Ft}$ lett az ár:
   $$A = \\frac{99\\,000}{1{,}10 \\cdot 0{,}90} = \\frac{99\\,000}{0{,}99} = 100\\,000\\text{ Ft}.$$`,
  },
  {
    type: 'mistake',
    title: 'A „+20%, majd −20% visszaadja az eredetit” tévhit',
    wrong: `„Ha egy kabát árát felemelik $20\\%$-kal, majd később $20\\%$-kal csökkentik, akkor az ára pont ugyanannyi lesz, mint az elején volt.”`,
    why: `A két százalék **nem ugyanarra az alapra** vonatkozik! A $+20\\%$ az eredeti árhoz ad hozzá ($100$-hoz $20$-at, így lesz $120$), míg a $-20\\%$ már a **megemelt** árból vesz el ($120$-ból $24$-et), ami több annál, mint amennyit hozzáadtunk!`,
    right: `Mindig szorozz össze: $1{,}20 \\cdot 0{,}80 = 0{,}96$, tehát a végső ár az eredeti $96\\%$-a ($4\\%$-kal **kisebb**). A sorrend viszont felcserélhető: $-20\\%$ majd $+20\\%$ is pontosan $0{,}80 \\cdot 1{,}20 = 0{,}96$-ot ad!`,
  },
  {
    type: 'tip',
    title: 'Nincs megadva a kezdőár? Válassz 100-at vagy 10 000-et!',
    body: `Ha a feladat csak százalékokat ad meg (pl. *„hány százalékkal változott összesen?”*), bátran vedd az eredeti értéket **$100$ egységnek** (vagy törtes eredménynél **$1000$-nek / $10\\,000$-nek**)! Az arányok függetlenek a kezdőértéktől, a $100$-ból viszont a végén azonnal leolvashatod a százalékos eltérést.`,
  },

  // ── 2. Geometriai méretváltozások és kamatos kamat ────────────
  { type: 'section', title: 'Geometriai méretváltozások és kamatos kamat' },
  {
    type: 'rule',
    title: 'Terület és térfogat változása az oldalhosszak változásakor',
    body: `Amikor egy síkidom oldalait vagy egy test éleit százalékosan megváltoztatjuk, a szorzószámok **a képletnek megfelelően** szorzódnak össze:
- **Téglalap területe ($T = a \\cdot b$):** ha az $a$ oldalt $k_a$-val, a $b$ oldalt $k_b$-vel szorozzuk, az új terület:
  $$T_{\\text{új}} = (k_a \\cdot a) \\cdot (k_b \\cdot b) = (k_a \\cdot k_b) \\cdot T$$
  - Ha a **terület változatlan** marad ($T_{\\text{új}} = T$), akkor **$k_a \\cdot k_b = 1$**! Például ha a hosszúságot $20\\%$-kal csökkentjük ($k_a = 0{,}8$), akkor a szélességet $k_b = \\frac{1}{0{,}8} = 1{,}25$-tel kell szorozni, vagyis **$25\\%$-kal** kell növelni!
- **Négyzet területe ($T = a^2$):** az oldal $k$ szorzója a területet **$k^2$-szeresére** változtatja (pl. $+10\\%$ oldal $\\implies 1{,}1^2 = 1{,}21 \\implies +21\\%$ terület).
- **Kocka térfogata ($V = a^3$):** az él $k$ szorzója a térfogatot **$k^3$-szeresére** változtatja!
  $$+10\\%\\text{ él} \\implies k = 1{,}1 \\implies k^3 = 1{,}1^3 = 1{,}331 \\implies \\mathbf{+33{,}1\\%\\text{ térfogat!}}$$`,
  },
  {
    type: 'text',
    body: `**Kamatos kamat (2–3 évre):** ha egy $T_0$ összeget évi $p\\%$-os **kamatos kamatra** teszünk be (vagyis minden év végén a már kamattal megnövelt összeg kamatozik tovább), akkor az egyes évek végén pontosan egymást követő, **azonos százalékos növekedések** történnek ($r = \\frac{p}{100}$):

| Időtartam | Képlet ($k = 1 + r$) | Példa: $100\\,000\\text{ Ft}$, évi $10\\%$ ($k = 1{,}1$) |
|---|---|---|
| $1$ év után | $T_0 \\cdot (1 + r)$ | $100\\,000 \\cdot 1{,}1 = 110\\,000\\text{ Ft}$ ($+10\\%$) |
| $2$ év után | $T_0 \\cdot (1 + r)^2$ | $100\\,000 \\cdot 1{,}21 = 121\\,000\\text{ Ft}$ ($+21\\%$) |
| $3$ év után | $T_0 \\cdot (1 + r)^3$ | $100\\,000 \\cdot 1{,}331 = 133\\,100\\text{ Ft}$ ($+33{,}1\\%$) |

Figyeld meg: az éves $10\\%$ kamat **2 év alatt $21\\%$**, **3 év alatt $33{,}1\\%$** teljes növekedést ad — éppen azért, mert a második évben már a kamat is kamatozik!`,
  },

  // ── 3. Akciók, árrés és ajánlatok összehasonlítása ──────────
  { type: 'section', title: 'Akciók, árrés és ajánlatok összehasonlítása' },
  {
    type: 'rule',
    title: 'Mennyiségi akciók átváltása százalékos kedvezményre',
    body: `A boltok sokszor nem százalékot írnak ki, hanem darabszámhoz kötött ajánlatot. Ezeket mindig **1 darabra jutó árral** (vagy közös darabszám árával) hasonlítjuk össze:
- **„$m$-et fizet, $n$-et vihet”** (pl. *„kettőt fizet, hármat vihet”*):
  - $n$ darab helyett csak $m$ darabot fizetsz ki, így $(n - m)$ darab van ingyen!
  - A tényleges darabarányos kedvezmény: $\\dfrac{n - m}{n} \\cdot 100\\%$.
  - Például *„2-t fizet, 3-at vihet”*: $\\dfrac{1}{3} \\approx \\mathbf{33{,}3\\%}$ kedvezmény; *„3-at fizet, 4-et vihet”*: $\\dfrac{1}{4} = \\mathbf{25\\%}$ kedvezmény.
- **„A második termék féláron”** (két egyforma árú termék vásárlásakor):
  - $2$ termék ára $1 + 0{,}5 = 1{,}5$ egységár $\\implies$ darabonként $0{,}75$ egységár $\\implies$ **$\\mathbf{25\\%}$ kedvezmény** a két darabra együtt!
- **Kombinált akciók** (pl. $20\\%$ leértékelés + további $10\\%$ törzsvásárlói kupon):
  - Az új ár szorzója $0{,}80 \\cdot 0{,}90 = 0{,}72$, vagyis a tényleges kedvezmény $100\\% - 72\\% = \\mathbf{28\\%}$ (és **nem** $30\\%$!).`,
  },
  {
    type: 'figure',
    figure: <OfferComparisonCard />,
    caption: 'Két ajánlat korrekt összehasonlítása: az „egységár” vagy az azonos darabszámra (itt 3 db-ra) fizetendő teljes összeg kiszámítása azonnal eldönti a versenyt.',
  },
  {
    type: 'text',
    body: `**Árrés + akció + haszon láncolata (klasszikus 8. osztályos kereskedős feladat):**
Amikor egy kereskedő beszerzi az árut (**beszerzési ár** $= B$), rátesz egy áremelést (**kikiáltási ár** $= K$), majd ebből engedményt ad (**eladási ár** $= E$), és megkérdezik a **hasznát** ($H$), két különböző alap szerepel a feladatban:
1. A **kedvezményt** mindig a **kikiáltási árból ($K$)** vonják le: $E = K \\cdot (1 - \\text{kedvezmény})$.
2. A **hasznot** viszont mindig a **beszerzési árhoz ($B$)** viszonyítják: $E = B \\cdot (1 + \\text{haszon})$.

Ha tehát a beszerzési ár $100\\text{ egység}$, $20\\%$ engedmény után is $10\\%$ haszna legyen ($E = 110$), akkor:
$$K \\cdot 0{,}80 = 110 \\implies K = \\frac{110}{0{,}80} = 137{,}5 \\implies \\mathbf{+37{,}5\\%\\text{-kal}}\\text{ kell a beszerzési ár fölé emelni!}$$`,
  },
  {
    type: 'mistake',
    title: 'A haszon és a kedvezmény alapjának összekeverése',
    wrong: `„Ha a kereskedő $20\\%$ engedmény után is $10\\%$ hasznot akar, akkor tegyen rá $20\\% + 10\\% = 30\\%$ áremelést.”`,
    why: `A $30\\%$-kal emelt ár ($130$) után a $20\\%$ kedvezmény a $130$-ból vonódik le ($130 \\cdot 0{,}8 = 104$), így csak $4\\%$ haszna maradna a $10\\%$ helyett!`,
    right: `Az eladási ár kétszer írható fel: $K \\cdot 0{,}80 = B \\cdot 1{,}10$, innen $K = B \\cdot \\frac{1{,}10}{0{,}80} = 1{,}375 B$, tehát **$37{,}5\\%$** árrés kell.`,
  },

  // ── 4. Oldatok keverése és hígítása ──────────────────────────
  { type: 'section', title: 'Oldatok keverése és hígítása' },
  {
    type: 'definition',
    term: 'Oldat töménysége (tömegszázalék)',
    body: `Egy oldat két fő részből áll: az **oldott anyagból** (pl. só, cukor, alkohol) és az **oldószerből** (általában tiszta víz). A kettő összege adja a **teljes oldat tömegét**:
$$m_{\\text{oldat}} = m_{\\text{oldott anyag}} + m_{\\text{víz}}$$
Az oldat töménysége (százalékos összetétele) megmutatja, hogy a teljes oldat hány százaléka az oldott anyag:
$$\\text{töménység} = \\frac{m_{\\text{oldott anyag}}}{m_{\\text{oldat}}} \\cdot 100\\%$$
Ebből azonnal következik a legfontosabb képlet: **$m_{\\text{oldott anyag}} = m_{\\text{oldat}} \\cdot \\frac{p}{100}$**.`,
  },
  {
    type: 'rule',
    title: 'A keverési feladatok aranyszabálya: az oldott anyag megmarad!',
    body: `Bármilyen keverési vagy hígítási feladatot két nagyon egyszerű megmaradási elvvel oldhatsz meg:
1. **Hígítás tiszta vízzel (vagy víz elpárologtatása):**
   - A tiszta víz **oldottanyag-tartalma $0\\%$**!
   - Ezért víz hozzáadásakor vagy elpárolgásakor a teljes oldat tömege megváltozik, de az **oldott anyag tömege állandó**!
   - Új töménység: $p_{\\text{új}} = \\dfrac{m_{\\text{oldott anyag}}}{m_{\\text{eredeti}} + m_{\\text{víz}}} \\cdot 100\\%$.
2. **Két különböző töménységű oldat összekeverése:**
   - A keverék teljes tömege a két tömeg összege: $m_{\\text{új}} = m_1 + m_2$.
   - A keverékben lévő oldott anyag a két oldott anyag összege:
     $$m_1 \\cdot \\frac{p_1}{100} + m_2 \\cdot \\frac{p_2}{100} = (m_1 + m_2) \\cdot \\frac{p_{\\text{új}}}{100}$$`,
  },
  {
    type: 'figure',
    figure: <SolutionMixingDiagram />,
    caption: 'Két oldat összekeverése: az első lombikból 40 g, a másodikból 50 g oldott anyag érkezik, így a 300 g-os keverékben 90 g oldott anyag lesz (90 / 300 = 30%).',
  },
  {
    type: 'tip',
    title: 'Két út: táblázatos egyenlet vagy keverési mérleg!',
    body: `Ha két ismert töménységű oldatból ($20\\%$ és $50\\%$) kell kikeverni egy közbülső töménységet ($30\\%$, összesen $300\\text{ g}$):
- **1. út (táblázat + egyenlet, biztos pontszerző a felvételin):** jelöld az első oldat tömegét $x$-szel, a másikét $(300 - x)$-szel, írd fel az oldott anyagok összegét: $0{,}20x + 0{,}50(300 - x) = 0{,}30 \\cdot 300$.
- **2. út (keverési mérleg, gyors ellenőrzéshez):** a $30\\%$ távolsága a $20\\%$-tól $10$, az $50\\%$-tól $20$. A tömegek fordított arányban állnak a távolságokkal: $\\frac{m_1}{m_2} = \\frac{20}{10} = \\frac{2}{1}$, tehát $2 : 1$ arányban kell keverni ($200\\text{ g}$ és $100\\text{ g}$)!`,
  },

  // ── 5. Szárazanyag-megmaradás és a számolás menetének leírása ──
  { type: 'section', title: 'Szárazanyag-megmaradás és a számolás menetének leírása' },
  {
    type: 'rule',
    title: 'Aszalás, szárítás: a szárazanyag tömege állandó',
    body: `A friss gyümölcsök, gombák vagy zöldségek két részből állnak: **vízből** és **szárazanyagból** (rostok, cukor, ásványi anyagok). Szárításkor (aszaláskor) **csak a víz párolog el**, a **szárazanyag tömege változatlan** marad!
1. Számold ki a **szárazanyag tömegét** a kiindulási (friss) anyagból: ha $80\\%$ a víz, akkor a szárazanyag $100\\% - 80\\% = 20\\%$.
2. Állapítsd meg, hány százalékot jelent ugyanez a szárazanyag az **aszalt** állapotban: ha az aszalt gyümölcsben már csak $20\\%$ a víz, akkor a szárazanyag $100\\% - 20\\% = 80\\%$!
3. Számold ki a teljes aszalt tömeget osztással (százalékalap keresése):
   $$m_{\\text{aszalt}} = \\frac{m_{\\text{száraz}}}{p_{\\text{száraz, új}} / 100}$$`,
  },
  {
    type: 'figure',
    figure: <DryMatterBalance />,
    caption: 'A sárga sáv (szárazanyag: 20 kg) pontosan ugyanakkora marad szárítás után is, csak a kék vízsáv zsugorodik 80 kg-ról 5 kg-ra. Így a 20 kg már az aszalt gyümölcs 80%-a!',
  },
  {
    type: 'tip',
    title: 'OH 8. osztályos 6. feladat: hogyan írd le a számolás menetét a maximális pontért?',
    body: `A központi felvételin a 6. feladat javítási útmutatója **részpontokat** ad a gondolatmenetre — önmagában egy jó végeredmény sokszor csak 1 pontot ér az 5–6-ból! Kövesd ezt a 4 lépéses sablont:
1. **Jelöld ki az alapot / ismeretlent** szövegesen (pl. *„Legyen az eredeti ár $x$ Ft”* vagy *„Számoljunk $100\\text{ Ft}$ beszerzési árral”*).
2. **Minden köztes lépést külön sorban, mértékegységgel írj le** (pl. *„$1$. lépés — $20\\%$ emelés után: $120\\text{ Ft}$”*, *„$2$. lépés — a szárazanyag tömege: $100 \\cdot 0{,}20 = 20\\text{ kg}$”*).
3. **Készíts rövid visszaellenőrzést** (vagy próbáld be az eredményt a szövegbe).
4. **Fogalmazz meg egyértelmű válaszmondatot** pontos mértékegységgel (Ft, kg, %, darab), és válaszolj pontosan a feltett kérdésre (*„hány százalékkal nőtt?”* vs. *„mennyi lett az új ár?”*)!`,
  },

  // ── Összefoglalás ──────────────────────────────────────────
  {
    type: 'summary',
    items: [
      `**Egymást követő változások:** a szorzókat össze kell szorozni ($k = k_1 \\cdot k_2$). A $+p\\%$ majd $-p\\%$ **mindig csökkenést** ad (pl. $+20\\%$, majd $-20\\% \\implies 1{,}2 \\cdot 0{,}8 = 0{,}96 \\implies -4\\%$).`,
      `**Visszaszámolás két lépésből:** az eredeti értékhez **osszuk el** a végső értéket az összetett szorzóval ($A = A_{\\text{végső}} : (k_1 \\cdot k_2)$).`,
      `**Geometria és kamatos kamat:** téglalapnál a két oldalszorzó összeszorzódik (változatlan területhez $k_a \\cdot k_b = 1$); kocka élének $k$ szorzója $k^3$ térfogatszorzót ad ($1{,}1^3 = 1{,}331 \\implies +33{,}1\\%$); $n$ éves kamatos kamatnál a szorzó $(1 + r)^n$.`,
      `**Akciók és árrés:** darabarányos akciónál („$m$-et fizet, $n$-et vihet”) a kedvezmény $\\frac{n-m}{n}$; kereskedős feladatban a kedvezmény a kikiáltási árból, a haszon a beszerzési árból számolandó.`,
      `**Oldatok és szárazanyag:** hígításkor/bepárláskor az **oldott anyag (vagy szárazanyag)** tömege állandó; keveréskor az oldott anyagok tömege összeadódik ($c_1 m_1 + c_2 m_2 = c_{\\text{új}}(m_1 + m_2)$).`,
    ],
  },

  // ── Villámellenőrzés ───────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Egy termék árát először $20\\%$-kal emelték, majd $20\\%$-kal csökkentették. Hány százaléka az új ár az eredetinek?`,
        options: ['$100\\%$', '$96\\%$', '$98\\%$'],
        correct: 1,
        feedback: `Összetett szorzó: $1{,}20 \\cdot 0{,}80 = 0{,}96$, vagyis a végső ár az eredeti **$96\\%$-a** ($4\\%$-os csökkenés).`,
      },
      {
        question: `Egy kocka minden élét $10\\%$-kal megnöveljük. Hány százalékkal nő a kocka térfogata?`,
        options: ['$30\\%$', '$21\\%$', '$33{,}1\\%$'],
        correct: 2,
        feedback: `Az él szorzója $1{,}1$, ezért a térfogat szorzója $1{,}1^3 = 1{,}331$, vagyis a növekedés **$33{,}1\\%$**.`,
      },
      {
        question: `Mekkora darabarányos kedvezménynek felel meg a „kettőt fizet, hármat vihet” akció?`,
        options: ['$33{,}3\\%$', '$50\\%$', '$25\\%$'],
        correct: 0,
        feedback: `$3$ termékből $1$ ingyenes, így a kedvezmény $\\frac{1}{3} \\approx$ **$33{,}3\\%$**.`,
      },
      {
        question: `Egy $200\\text{ g}$-os, $15\\%$-os sóoldathoz hozzáöntünk $100\\text{ g}$ tiszta vizet. Hány százalékos lesz az új oldat?`,
        options: ['$12\\%$', '$10\\%$', '$7{,}5\\%$'],
        correct: 1,
        feedback: `Az oldott só tömege változatlan: $200 \\cdot 0{,}15 = 30\\text{ g}$. Az új oldat tömege $200 + 100 = 300\\text{ g}$, így a töménység $\\frac{30}{300} = 0{,}10 =$ **$10\\%$**.`,
      },
      {
        question: `$100\\text{ kg}$ friss gomba $90\\%$ vizet tartalmaz. Mennyi lesz a tömege, ha a szárítás után a víztartalma $50\\%$-ra csökken?`,
        options: ['$20\\text{ kg}$', '$50\\text{ kg}$', '$40\\text{ kg}$'],
        correct: 0,
        feedback: `A friss gombában $10\\text{ kg}$ a szárazanyag ($10\\%$). Szárítás után ez a $10\\text{ kg}$ teszi ki a teljes tömeg $100\\% - 50\\% = 50\\%$-át, tehát az aszalt gomba tömege $10 : 0{,}50 =$ **$20\\text{ kg}$**.`,
      },
      {
        question: `Egy téglalap hosszát $20\\%$-kal csökkentjük. Hány százalékkal kell növelni a szélességét, hogy a területe változatlan maradjon?`,
        options: ['$20\\%$', '$30\\%$', '$25\\%$'],
        correct: 2,
        feedback: `Az új területhez $0{,}8 \\cdot k = 1 \\implies k = \\frac{1}{0{,}8} = 1{,}25$, ami **$25\\%$-os növelést** jelent.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Kidolgozott felvételi mintapéldák: egymást követő árváltozások, geometria és kamatos kamat, akciók összehasonlítása, keverési és aszalási feladatok, valamint pontozott 8. osztályos felvételi feladatok.`,
  },
];
