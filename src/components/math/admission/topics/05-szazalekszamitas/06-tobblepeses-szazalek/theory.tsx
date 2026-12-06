import type { LessonBlock } from '../../../types';
import {
  CommutativeOrderDiagram,
  CompoundInterestChart,
  DilutionEvaporationDiagram,
  DryMatterBalance,
  GeometryScalingDiagram,
  OfferComparisonCard,
  ReverseChainDiagram,
  SolutionMixingDiagram,
  SuccessiveChangeChain,
} from './figures';

/**
 * 5.6 Többlépéses százalékos feladatok – ELMÉLET (Tananyag fül, csak 8. osztályosoknak: '9-osztaly').
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői pontosan idézik – átnevezéskor ott is javítsd!
 */
export const tobblepesesTheory: LessonBlock[] = [
  {
    type: 'text',
    body: `A 8. osztályos központi felvételin a százalékszámítás ritkán jelenik meg egyetlen puszta alapfeladatként: az **5. és 6. feladat** tipikusan **többlépéses szöveges feladat** (*„Írd le a számolás menetét!”*), ahol két egymást követő árváltozást kell követni, bolti akciókat kell összehasonlítani, kamatos kamatot vagy geometriai méretváltozást kell számolni, esetleg oldatok töménységét és aszalási veszteséget kell meghatározni. Ezekben a feladatokban az alapgondolat az **5.5-ös leckéből ismert szorzó-módszer** és a **4.7-es leckéből ismert egyenletfelírás** összekapcsolása.`,
  },

  // ── 1. Egymást követő százalékos változások: miért nem adhatók össze a százalékok? ──
  { type: 'section', title: 'Egymást követő százalékos változások: miért nem adhatók össze a százalékok?' },
  {
    type: 'definition',
    term: 'Változó alap az egymást követő lépéseknél',
    body: `Amikor egy mennyiség először $p\\%$-kal, majd az **így kapott új érték** $q\\%$-kal változik, a két százalékos változás **nem ugyanarra az alapra** vonatkozik:
- Az **első változás** az eredeti érték ($100\\%$) alapján számolódik.
- A **második változás** már az **első lépés utáni megváltozott érték** alapján számolódik — ez lesz a második lépés új $100\\%$-a!

Ezért az egymást követő százalékokat **SOHA nem szabad egyszerűen összeadni vagy kivonni**!`,
  },
  {
    type: 'figure',
    figure: <SuccessiveChangeChain />,
    caption: 'A $+20\\%$-os emelés ($\\cdot 1{,}20$) után a $-20\\%$-os csökkentés ($\\cdot 0{,}80$) már a megemelt $120\\text{ Ft}$-ból von le $20\\%$-ot ($24\\text{ Ft}$-ot!), ezért a végeredmény $96\\text{ Ft}$ — vagyis $4\\%$-os csökkenés!',
  },
  {
    type: 'mistake',
    title: 'A „+20%, majd −20% visszaadja az eredetit” tévhit',
    wrong: `„Ha egy kabát árát felemelik $20\\%$-kal, majd később $20\\%$-kal csökkentik, akkor az ára pont ugyanannyi lesz, mint az elején volt. Két $10\\%$-os emelés pedig összesen $20\\%$-os emelés.”`,
    why: `A második lépés mindig a **már megváltozott árra** hat!
- $+20\\%$ majd $-20\\%$: a $100$-hoz $+20$-at adunk ($120$), de a $120$-ból már $24$-et vonunk le ($96$).
- $+10\\%$ majd $+10\\%$: a $100$-ból $110$ lesz, majd a $110$-nek a $10\\%$-a már $11$, így $121$ ($+21\\%$, nem $+20\\%$).`,
    right: `Mindig **lépésről lépésre** vagy **szorzók összeszorzásával** számolj: $+20\\%$ majd $-20\\% \\implies 1{,}20 \\cdot 0{,}80 = 0{,}96$ ($-4\\%$); $+10\\%$ majd $+10\\% \\implies 1{,}10 \\cdot 1{,}10 = 1{,}21$ ($+21\\%$).`,
  },
  {
    type: 'text',
    body: `**Miért vezet félre a puszta összeadás? Nézd meg a 4 legtipikusabb esetet $100\\text{ Ft}$-os kezdőárral!**

| Két egymást követő lépés | Hibás „összeadás” | Valódi számolás ($100\\text{ Ft}$-ból) | Valódi nettó változás |
|---|---|---|---|
| $+10\\%$, majd $+10\\%$ | $+20\\%$ | $100 \\to 110 \\to 121\\text{ Ft}$ | **$+21\\%$** |
| $-10\\%$, majd $-10\\%$ | $-20\\%$ | $100 \\to 90 \\to 81\\text{ Ft}$ | **$-19\\%$** |
| $+20\\%$, majd $-20\\%$ | $0\\%$ | $100 \\to 120 \\to 96\\text{ Ft}$ | **$-4\\%$** |
| $+50\\%$, majd $-50\\%$ | $0\\%$ | $100 \\to 150 \\to 75\\text{ Ft}$ | **$-25\\%$** |`,
  },
  {
    type: 'tip',
    title: 'Nincs megadva a kezdőár? Válassz 100-at vagy 10 000-et!',
    body: `Ha a feladat csak százalékokat ad meg (pl. *„hány százalékkal változott összesen?”*), bátran vedd az eredeti értéket **$100$ egységnek** (vagy törtes eredménynél **$1000$-nek / $10\\,000$-nek**)! Az arányok függetlenek a kezdőértéktől, a $100$-ból viszont a végén azonnal leolvashatod a százalékos eltérést.`,
  },

  // ── 2. Az összetett szorzó és a felcserélhetőség ────────────
  { type: 'section', title: 'Az összetett szorzó és a felcserélhetőség' },
  {
    type: 'rule',
    title: 'Összetett százalékos szorzó és sorrendi függetlenség',
    body: `Ha az $A$ mennyiséget először $k_1$ szorzóval, majd $k_2$ szorzóval változtatjuk meg, a végső érték:
$$A_{\\text{végső}} = A \\cdot k_1 \\cdot k_2 = A \\cdot k_{\\text{összetett}}$$
A **$k_{\\text{összetett}} = k_1 \\cdot k_2$** szorzó egyetlen számban mutatja meg az eredetihez viszonyított összváltozást:
- Ha $k_{\\text{összetett}} > 1$, a nettó **növekedés**: $(k_{\\text{összetett}} - 1) \\cdot 100\\%$.
- Ha $k_{\\text{összetett}} < 1$, a nettó **csökkenés**: $(1 - k_{\\text{összetett}}) \\cdot 100\\%$.

**Felcserélhetőség (kommutativitás):** mivel a szorzás felcserélhető ($k_1 \\cdot k_2 = k_2 \\cdot k_1$), **mindegy, melyik százalékos változás történik előbb!**

| 1. lépés | 2. lépés | Összetett szorzó | Nettó változás |
|---|---|---|---|
| $+20\\%$ ($\\cdot 1{,}2$) | $-20\\%$ ($\\cdot 0{,}8$) | $1{,}2 \\cdot 0{,}8 = 0{,}96$ | **$-4\\%$** |
| $+10\\%$ ($\\cdot 1{,}1$) | $-10\\%$ ($\\cdot 0{,}9$) | $1{,}1 \\cdot 0{,}9 = 0{,}99$ | **$-1\\%$** |
| $+20\\%$ ($\\cdot 1{,}2$) | $+30\\%$ ($\\cdot 1{,}3$) | $1{,}2 \\cdot 1{,}3 = 1{,}56$ | **$+56\\%$** |
| $-20\\%$ ($\\cdot 0{,}8$) | $-10\\%$ ($\\cdot 0{,}9$) | $0{,}8 \\cdot 0{,}9 = 0{,}72$ | **$-28\\%$** |
| $+25\\%$ ($\\cdot 1{,}25$) | $-20\\%$ ($\\cdot 0{,}8$) | $1{,}25 \\cdot 0{,}8 = 1{,}00$ | **$0\\%$ (változatlan!)** |`,
  },
  {
    type: 'figure',
    figure: <CommutativeOrderDiagram />,
    caption: 'Bár a köztes érték eltér ($120\\text{ Ft}$ vs. $80\\text{ Ft}$), a végeredmény a szorzás felcserélhetősége miatt mindkét sorrendben pontosan $96\\text{ Ft}$ ($-4\\%$).',
  },
  {
    type: 'tip',
    title: 'Figyelem: fix összegű kupon és százalékos akció NEM cserélhető fel!',
    body: `Két **százalékos** változás sorrendje mindig felcserélhető ($0{,}8 \\cdot 0{,}9 = 0{,}9 \\cdot 0{,}8$). De ha egy **fix forintos kupont** (pl. $-2000\\text{ Ft}$) kombinálnak egy **százalékos kedvezménnyel** (pl. $-20\\%$), akkor **számít a sorrend**:
- Előbb $-20\\%$, majd $-2000\\text{ Ft}$: $A \\cdot 0{,}8 - 2000$ (a vásárlónak **kedvezőbb**!).
- Előbb $-2000\\text{ Ft}$, majd $-20\\%$: $(A - 2000) \\cdot 0{,}8 = A \\cdot 0{,}8 - 1600$ ($400\\text{ Ft}$-tal drágább!).`,
  },

  // ── 3. Visszaszámolás több lépésen át ──────────────────────
  { type: 'section', title: 'Visszaszámolás több lépésen át' },
  {
    type: 'rule',
    title: 'Eredeti érték meghatározása két (vagy több) változás után',
    body: `Ha a két vagy három változás utáni **végső érték** adott, és az **eredeti értéket ($x$)** keressük, két ugyanolyan biztos módszerünk van:

1. **Egy lépésben az összetett szorzóval (leggyorsabb):**
   Számold ki az összetett szorzót ($k_{\\text{összetett}} = k_1 \\cdot k_2$), majd **oszd el** vele a végső értéket:
   $$x \\cdot k_1 \\cdot k_2 = A_{\\text{végső}} \\implies x = \\frac{A_{\\text{végső}}}{k_1 \\cdot k_2}$$
   Például $+10\\%$ majd $-10\\%$ után $99\\,000\\text{ Ft}$: $k = 1{,}10 \\cdot 0{,}90 = 0{,}99$, így $x = 99\\,000 : 0{,}99 = 100\\,000\\text{ Ft}$.

2. **Lépésről lépésre visszafelé (fordított sorrendben!):**
   Ha a változások között fix összegű hozzáadás/kivonás is van, **hátulról előre** haladva hajtsd végre az ellentétes műveleteket!
   - Előre: $\\cdot 0{,}80$, majd $-2000\\text{ Ft} = 10\\,000\\text{ Ft}$.
   - Visszafelé: előbb $+2000\\text{ Ft}$ ($12\\,000\\text{ Ft}$), majd $: 0{,}80$ ($15\\,000\\text{ Ft}$).`,
  },
  {
    type: 'figure',
    figure: <ReverseChainDiagram />,
    caption: 'Többlépéses visszaszámolás: a végső árat az összetett szorzóval ($0{,}99$) elosztva egyetlen művelettel visszakapjuk az eredeti $100\\,000\\text{ Ft}$-ot.',
  },
  {
    type: 'text',
    body: `**Két egyenlő százalékos lépés visszakeresése (klasszikus 8. o. vizsgakérdés):**
Ha egy ár két egymást követő, **egyenlő** százalékos csökkentéssel $16\\,000\\text{ Ft}$-ról $10\\,240\\text{ Ft}$-ra csökkent, akkor:
$$k^2 = \\frac{10\\,240}{16\\,000} = 0{,}64 \\implies k = 0{,}80 \\implies \\mathbf{-20\\%\\text{ lépésenként!}}$$
Ugyanígy két egyforma emelésnél: ha $k^2 = 1{,}21$, akkor $k = 1{,}10$ ($+10\\%$); ha $k^2 = 1{,}44$, akkor $k = 1{,}20$ ($+20\\%$).`,
  },

  {
    type: 'tip',
    title: 'Hasznos négyzetszámok két egyenlő lépés visszakereséséhez',
    body: `Ha két egyforma százalékos változás összetett szorzója ($k^2$) jön ki, ezeket érdemes azonnal felismerni:
- $k^2 = 0{,}64 \\implies k = 0{,}80$ (**$-20\\%$** lépésenként)
- $k^2 = 0{,}81 \\implies k = 0{,}90$ (**$-10\\%$** lépésenként)
- $k^2 = 1{,}21 \\implies k = 1{,}10$ (**$+10\\%$** lépésenként)
- $k^2 = 1{,}44 \\implies k = 1{,}20$ (**$+20\\%$** lépésenként)
- $k^2 = 1{,}5625 \\implies k = 1{,}25$ (**$+25\\%$** lépésenként)`,
  },
  {
    type: 'mistake',
    title: 'Rossz sorrendben számol vissza, ha fix összeg és százalék is van',
    wrong: `„Egy árból levontak $20\\%$-ot, majd még $2000\\text{ Ft}$-ot, így lett $10\\,000\\text{ Ft}$. Akkor előbb elosztom $0{,}8$-cal ($12\\,500$), majd hozzáadok $2000$-et ($14\\,500\\text{ Ft}$).”`,
    why: `A műveleteket visszafelé **fordított sorrendben** kell visszacsinálni! Utoljára a $2000\\text{ Ft}$-ot vonták le, ezért először azt kell visszaadni!`,
    right: `Helyes visszaszámolás: előbb $+2000\\text{ Ft}$ ($10\\,000 + 2000 = 12\\,000\\text{ Ft}$), utána $: 0{,}80$ ($12\\,000 : 0{,}80 = \\mathbf{15\\,000\\text{ Ft}}$).`,
  },

  // ── 4. Geometriai méretváltozások ──────────────────────────
  { type: 'section', title: 'Geometriai méretváltozások' },
  {
    type: 'rule',
    title: 'Kerület, terület és térfogat változása az oldalhosszak változásakor',
    body: `Amikor egy síkidom oldalait vagy egy test éleit százalékosan megváltoztatjuk, a szorzószámok **a geometriai képletnek megfelelően** szorzódnak össze:
- **Téglalap területe ($T = a \\cdot b$):** ha az $a$ oldalt $k_a$-val, a $b$ oldalt $k_b$-vel szorozzuk, az új terület:
  $$T_{\\text{új}} = (k_a \\cdot a) \\cdot (k_b \\cdot b) = (k_a \\cdot k_b) \\cdot T$$
  - Ha a **terület változatlan** marad ($T_{\\text{új}} = T$), akkor **$k_a \\cdot k_b = 1$**! Például $-20\\%$ hosszúság ($k_a = 0{,}8$) mellé $k_b = \\frac{1}{0{,}8} = 1{,}25$, vagyis **$+25\\%$** szélesség szükséges.
- **Négyzet és kör (egyetlen méret, $a$ vagy $r$, változik $k$-szorosára):**
  - **Kerület ($K = 4a$, illetve $K = 2r\\pi$):** lineáris, tehát **$k$-szorosára** változik ($+10\\%$ oldal $\\implies +10\\%$ kerület).
  - **Terület ($T = a^2$, illetve $T = r^2\\pi$):** négyzetes, tehát **$k^2$-szeresére** változik ($+10\\%$ oldal $\\implies 1{,}1^2 = 1{,}21 \\implies +21\\%$ terület; $+20\\%$ sugár $\\implies 1{,}2^2 = 1{,}44 \\implies +44\\%$ terület).
- **Kocka térfogata ($V = a^3$) és felszíne ($A = 6a^2$):**
  - Az él $k$ szorzója a **felszínt $k^2$-szeresére**, a **térfogatot $k^3$-szeresére** változtatja!
  $$+10\\%\\text{ él} \\implies k = 1{,}1 \\implies k^3 = 1{,}1^3 = 1{,}331 \\implies \\mathbf{+33{,}1\\%\\text{ térfogat!}}$$`,
  },
  {
    type: 'figure',
    figure: <GeometryScalingDiagram />,
    caption: 'Balra: $+25\\%$ hossz és $-20\\%$ szélesség esetén $1{,}25 \\cdot 0{,}8 = 1$, a terület változatlan. Jobbra: $+10\\%$ négyzetoldal $+21\\%$ területnövekedést ad ($1{,}1^2 = 1{,}21$).',
  },
  {
    type: 'text',
    body: `**Gyors összefoglaló táblázat geometriai méretváltozásokhoz (ha minden méret $+20\\%$-kal, azaz $k = 1{,}2$-szeresére nő):**

| Geometriai mennyiség | Képlet | Általános szorzó | Példa ($k = 1{,}2$, azaz $+20\\%$) | Százalékos növekedés |
|---|---|---|---|---|
| **Négyzet / kör kerülete** | $4a$ ill. $2r\\pi$ | $\\cdot k$ | $\\cdot 1{,}20$ | **$+20\\%$** |
| **Négyzet / kör területe** | $a^2$ ill. $r^2\\pi$ | $\\cdot k^2$ | $\\cdot 1{,}44$ | **$+44\\%$** |
| **Kocka felszíne** | $6a^2$ | $\\cdot k^2$ | $\\cdot 1{,}44$ | **$+44\\%$** |
| **Kocka térfogata** | $a^3$ | $\\cdot k^3$ | $\\cdot 1{,}728$ | **$+72{,}8\\%$** |`,
  },
  {
    type: 'mistake',
    title: 'A téglalap kerületének százalékos változása nem mindig számolható ki!',
    wrong: `„Egy téglalap egyik oldalát $20\\%$-kal növeljük, a másikat $20\\%$-kal csökkentjük, tehát a kerülete változatlan marad.”`,
    why: `A kerület $K = 2a + 2b$ **összeg**, nem szorzat! Ha $a = 10$ és $b = 2$ ($K = 24$), akkor az új oldalak $12$ és $1{,}6$ ($K_{\\text{új}} = 27{,}2$, azaz nőtt!). Csak négyzetnél (ha $a = b$) maradna változatlan a kerület.`,
    right: `Ha **mindkét** oldalt azonos százalékkal ($p\\%$) változtatjuk, akkor a kerület is pontosan $p\\%$-kal változik. Eltérő oldalváltozásoknál a **terület** változása mindig kiszámolható ($k_a \\cdot k_b$), a **kerületé** viszont csak akkor, ha az oldalak aránya ismert!`,
  },

  // ── 5. Egyszerű kamat és kamatos kamat ─────────────────────
  { type: 'section', title: 'Egyszerű kamat és kamatos kamat' },
  {
    type: 'definition',
    term: 'Egyszerű kamat vs. kamatos kamat (tőkésítés)',
    body: `Ha egy $T_0$ kezdeti tőkét évi $p\\%$-os kamatra ($r = \\frac{p}{100}$) helyezünk el $n$ évre, kétféle kamatozás létezik:
- **Egyszerű kamat:** minden évben **csak a kezdeti $T_0$ tőke** kamatozik (a kamatot kivesszük, nem adódik a tőkéhez). $n$ év után:
  $$T_n = T_0 \\cdot (1 + n \\cdot r)$$
- **Kamatos kamat (tőkésítés):** minden év végén a megkeresett kamat **hozzáíródik a tőkéhez**, és a következő évben már a kamat is kamatozik! $n$ év után:
  $$T_n = T_0 \\cdot (1 + r)^n$$`,
  },
  {
    type: 'figure',
    figure: <CompoundInterestChart />,
    caption: 'Az $1$. év végén még egyforma a két kamatozás ($110\\,000\\text{ Ft}$), a $2$. évtől azonban a kamatos kamat egyre jobban elhúz a „kamat kamata” miatt.',
  },
  {
    type: 'text',
    body: `Nézzük meg táblázatban **$100\\,000\\text{ Ft}$** alakulását **évi $10\\%$-os** kamatláb ($r = 0{,}10$, szorzó $k = 1{,}10$) mellett:

| Időtartam | Egyszerű kamat ($T_0 \\cdot (1 + n \\cdot 0{,}1)$) | Kamatos kamat ($T_0 \\cdot 1{,}1^n$) | Többlet (kamat kamata) |
|---|---|---|---|
| $1$ év után | $110\\,000\\text{ Ft}$ ($+10\\%$) | $110\\,000\\text{ Ft}$ ($+10\\%$) | $0\\text{ Ft}$ |
| $2$ év után | $120\\,000\\text{ Ft}$ ($+20\\%$) | $121\\,000\\text{ Ft}$ ($+21\\%$) | $+1000\\text{ Ft}$ |
| $3$ év után | $130\\,000\\text{ Ft}$ ($+30\\%$) | $133\\,100\\text{ Ft}$ ($+33{,}1\\%$) | $+3100\\text{ Ft}$ |

A 8. osztályos felvételin a kamatos kamatot jellemzően $2$ vagy $3$ évre kérik — érdemes fejből ismerni az $1{,}1^2 = 1{,}21$, $1{,}1^3 = 1{,}331$, $1{,}05^2 = 1{,}1025$ értékeket!`,
  },

  {
    type: 'mistake',
    title: 'Összekeveri az egyszerű kamatot a kamatos kamattal',
    wrong: `„$200\\,000\\text{ Ft}$-ot beteszünk $2$ évre évi $10\\%$ kamatos kamatra. A $2$ év alatt $2 \\cdot 10\\% = 20\\%$ kamatot kapunk, tehát $240\\,000\\text{ Ft}$ lesz.”`,
    why: `A $2 \\cdot 10\\% = 20\\%$ az **egyszerű kamat** képlete! Kamatos kamatnál a második évben már az első év kamata ($20\\,000\\text{ Ft}$) is kamatozik tovább ($+2000\\text{ Ft}$)!`,
    right: `Kamatos kamattal: $200\\,000 \\cdot 1{,}10^2 = 200\\,000 \\cdot 1{,}21 = \\mathbf{242\\,000\\text{ Ft}}$.`,
  },
  {
    type: 'tip',
    title: 'Kezdeti tőke visszaszámolása kamatos kamatnál',
    body: `Ha azt kérdezik, mennyi pénzt kellett betenni $2$ éve évi $10\\%$ kamatos kamatra, hogy ma $121\\,000\\text{ Ft}$ legyen a számlán, egyszerűen **ossz** $(1+r)^2$-tel:
$$T_0 = \\frac{121\\,000}{1{,}10^2} = \\frac{121\\,000}{1{,}21} = 100\\,000\\text{ Ft}$$`,
  },

  // ── 6. Akciók, árrés, haszon és ajánlatok összehasonlítása ──
  { type: 'section', title: 'Akciók, árrés, haszon és ajánlatok összehasonlítása' },
  {
    type: 'rule',
    title: 'Mennyiségi akciók átváltása százalékos kedvezményre',
    body: `A boltok sokszor nem százalékot írnak ki, hanem darabszámhoz kötött ajánlatot. Ezeket mindig **1 darabra jutó árral** (vagy közös darabszám árával) hasonlítjuk össze:
- **„$m$-et fizet, $n$-et vihet”** (pl. *„kettőt fizet, hármat vihet”*):
  - $n$ darab helyett csak $m$ darabot fizetsz ki, így $(n - m)$ darab van ingyen!
  - A tényleges darabarányos kedvezmény: $\\dfrac{n - m}{n} \\cdot 100\\%$.
  - *„2-t fizet, 3-at vihet”*: $\\dfrac{1}{3} \\approx \\mathbf{33{,}3\\%}$ kedvezmény; *„3-at fizet, 4-et vihet”*: $\\dfrac{1}{4} = \\mathbf{25\\%}$ kedvezmény.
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
Amikor egy kereskedő beszerzi az árut (**beszerzési ár** $= B$), rátesz egy árrést (**kikiáltási ár** $= K$), majd ebből engedményt ad (**eladási ár** $= E$), és megkérdezik a **hasznát** ($H$), két különböző alap szerepel a feladatban:
1. A **kedvezményt** mindig a **kikiáltási árból ($K$)** vonják le: $E = K \\cdot (1 - \\text{kedvezmény})$.
2. A **hasznot** viszont mindig a **beszerzési árhoz ($B$)** viszonyítják: $E = B \\cdot (1 + \\text{haszon})$.

Ha tehát a beszerzési ár $100\\text{ egység}$, és $20\\%$ engedmény után is $10\\%$ haszna legyen ($E = 110$), akkor:
$$K \\cdot 0{,}80 = 110 \\implies K = \\frac{110}{0{,}80} = 137{,}5 \\implies \\mathbf{+37{,}5\\%\\text{-kal}}\\text{ kell a beszerzési ár fölé emelni!}$$`,
  },
  {
    type: 'figure',
    figure: (
      <SuccessiveChangeChain
        title="Kereskedői árlánc: Beszerzési ár → Kikiáltási ár → Eladási ár"
        startLabel="100 Ft"
        middleLabel="137,5 Ft"
        endLabel="110 Ft"
        step1={{ percentLabel: '+37,5%', multiplierLabel: '· 1,375', positive: true }}
        step2={{ percentLabel: '−20%', multiplierLabel: '· 0,80', positive: false }}
        netLabel="1,375 · 0,80 = 1,10 → pontosan +10% haszon a beszerzési áron!"
      />
    ),
    caption: 'A beszerzési árból $+37{,}5\\%$ árréssel jutunk a kikiáltási árhoz, amelyből $-20\\%$ engedmény után pontosan $+10\\%$ haszon marad.',
  },
  {
    type: 'mistake',
    title: 'A haszon és a kedvezmény alapjának összekeverése',
    wrong: `„Ha a kereskedő $20\\%$ engedmény után is $10\\%$ hasznot akar, akkor tegyen rá $20\\% + 10\\% = 30\\%$ áremelést.”`,
    why: `A $30\\%$-kal emelt ár ($130$) után a $20\\%$ kedvezmény a $130$-ból vonódik le ($130 \\cdot 0{,}8 = 104$), így csak $4\\%$ haszna maradna a $10\\%$ helyett!`,
    right: `Az eladási ár kétszer írható fel: $K \\cdot 0{,}80 = B \\cdot 1{,}10$, innen $K = B \\cdot \\frac{1{,}10}{0{,}80} = 1{,}375 B$, tehát **$37{,}5\\%$** árrés kell.`,
  },

  // ── 7. Oldatok keverése és töménysége ──────────────────────
  { type: 'section', title: 'Oldatok keverése és töménysége' },
  {
    type: 'definition',
    term: 'Oldat töménysége (tömegszázalék)',
    body: `Egy oldat két fő részből áll: az **oldott anyagból** (pl. só, cukor, alkohol) és az **oldószerből** (általában tiszta víz). A kettő összege adja a **teljes oldat tömegét**:
$$m_{\\text{oldat}} = m_{\\text{oldott anyag}} + m_{\\text{víz}}$$
Az oldat töménysége (százalékos összetétele) megmutatja, hogy a teljes oldat hány százaléka az oldott anyag:
$$\\text{töménység} = \\frac{m_{\\text{oldott anyag}}}{m_{\\text{oldat}}} \\cdot 100\\%$$
Ebből azonnal következik a legfontosabb alapösszefüggés:
$$m_{\\text{oldott anyag}} = m_{\\text{oldat}} \\cdot \\frac{p}{100}$$`,
  },
  {
    type: 'rule',
    title: 'Táblázatos módszer két oldat összekeveréséhez',
    body: `Két különböző töménységű oldat összekeverésekor a **teljes tömegek** is összeadódnak, és az **oldott anyagok tömegei** is összeadódnak:
$$m_1 \\cdot \\frac{p_1}{100} + m_2 \\cdot \\frac{p_2}{100} = (m_1 + m_2) \\cdot \\frac{p_{\\text{új}}}{100}$$

| Komponens | Oldat tömege ($m$) | Töménység ($p\\%$) | Oldott anyag ($m \\cdot \\frac{p}{100}$) |
|---|---|---|---|
| $1$. oldat | $200\\text{ g}$ | $20\\%$ | $200 \\cdot 0{,}20 = 40\\text{ g}$ |
| $2$. oldat | $100\\text{ g}$ | $50\\%$ | $100 \\cdot 0{,}50 = 50\\text{ g}$ |
| **Keverék** | **$300\\text{ g}$** | **$30\\%$** | **$40 + 50 = 90\\text{ g}$** |

Ha az egyik oldat tömege ismeretlen ($x$), a táblázat utolsó oszlopából közvetlenül kiolvasható a lineáris egyenlet!`,
  },
  {
    type: 'figure',
    figure: <SolutionMixingDiagram />,
    caption: 'Két oldat összekeverése: az első lombikból $40\\text{ g}$, a másodikból $50\\text{ g}$ oldott anyag érkezik, így a $300\\text{ g}$-os keverékben $90\\text{ g}$ oldott anyag lesz ($90 / 300 = 30\\%$).',
  },
  {
    type: 'tip',
    title: 'Gyors ellenőrzés: keverési mérleg!',
    body: `Ha $20\\%$-os és $50\\%$-os oldatból kell $30\\%$-osat kikeverni:
- A $30\\%$ távolsága a $20\\%$-tól $10$, az $50\\%$-tól $20$.
- A tömegek **fordított arányban** állnak a távolságokkal: $\\frac{m_1}{m_2} = \\frac{20}{10} = \\frac{2}{1}$, tehát $2 : 1$ arányban kell keverni ($200\\text{ g}$ és $100\\text{ g}$)!
A keverék töménysége **mindig a két kiindulási töménység közé esik**, és ahhoz van közelebb, amelyikből több van.`,
  },

  {
    type: 'mistake',
    title: 'A két töménység számtani átlagát veszi eltérő tömegeknél',
    wrong: `„Összekeverünk $200\\text{ g}$ $20\\%$-os és $100\\text{ g}$ $50\\%$-os oldatot. A keverék töménysége $\\frac{20\\% + 50\\%}{2} = 35\\%$.”`,
    why: `A két töménység egyszerű átlagát **csak egyenlő tömegek** keverésekor kapjuk! Mivel itt a $20\\%$-os oldatból **kétszer annyi** van, a keverék töménysége közelebb lesz a $20\\%$-hoz!`,
    right: `Mindig az oldott anyagokat add össze: $40\\text{ g} + 50\\text{ g} = 90\\text{ g}$ só a $300\\text{ g}$ keverékben $\\implies \\frac{90}{300} = \\mathbf{30\\%}$.`,
  },

  // ── 8. Hígítás és töményítés ───────────────────────────────
  { type: 'section', title: 'Hígítás és töményítés' },
  {
    type: 'rule',
    title: 'Három speciális keverési eset: víz hozzáadása, elpárolgás, só hozzáadása',
    body: `A táblázatos módszer ugyanúgy működik akkor is, ha az oldathoz **tiszta vizet** vagy **tiszta oldott anyagot** (pl. sót, cukrot) adunk, illetve ha víz **elpárolog**:
1. **Hígítás (tiszta víz hozzáadása — $0\\%$-os oldat):**
   - Az oldott anyag tömege **változatlan**, a teljes oldat tömege **nő** ($m_{\\text{új}} = m + m_{\\text{víz}}$).
   - Például $200\\text{ g}$ $15\\%$-os sóoldat ($30\\text{ g}$ só) $+ 100\\text{ g}$ víz $\\implies 300\\text{ g}$ oldat, töménység: $\\frac{30}{300} = 10\\%$.
2. **Töményítés víz elpárologtatásával (negatív $0\\%$-os oldat):**
   - Az oldott anyag tömege **változatlan**, a teljes oldat tömege **csökken** ($m_{\\text{új}} = m - m_{\\text{elpárolgott}}$).
   - Például $200\\text{ g}$ $15\\%$-os sóoldat ($30\\text{ g}$ só) $- 50\\text{ g}$ víz $\\implies 150\\text{ g}$ oldat, töménység: $\\frac{30}{150} = 20\\%$.
3. **Töményítés tiszta só/cukor hozzáadásával ($100\\%$-os „oldat”):**
   - Mind az **oldott anyag**, mind a **teljes oldat** tömege nő a hozzáadott só tömegével!
   - Például $180\\text{ g}$ $10\\%$-os cukoroldat ($18\\text{ g}$ cukor) $+ 20\\text{ g}$ tiszta cukor $\\implies 200\\text{ g}$ oldatban $38\\text{ g}$ cukor $\\implies \\frac{38}{200} = 19\\%$.`,
  },
  {
    type: 'figure',
    figure: <DilutionEvaporationDiagram />,
    caption: 'Hígításkor ($+100\\text{ g}$ víz) és bepárláskor ($-50\\text{ g}$ víz) a pohárban lévő $30\\text{ g}$ só végig változatlan marad — csak a nevezőben lévő teljes oldattömeg változik.',
  },
  {
    type: 'text',
    body: `**Gyors áttekintő: mi változik és mi marad állandó a három folyamatban?**

| Folyamat | Teljes oldat tömege | Oldott anyag tömege | Töménység |
|---|---|---|---|
| **Hígítás** ($+\\text{víz}$) | nő ($m + m_{\\text{víz}}$) | **állandó** | csökken |
| **Bepárlás** ($-\\text{víz}$) | csökken ($m - m_{\\text{víz}}$) | **állandó** | nő |
| **Só/cukor hozzáadása** | nő ($m + m_{\\text{só}}$) | nő ($m_{\\text{oldott}} + m_{\\text{só}}$) | nő |`,
  },
  {
    type: 'mistake',
    title: 'Tiszta só hozzáadásakor elfelejti a teljes oldat tömegét is növelni',
    wrong: `„$180\\text{ g}$ $10\\%$-os cukoroldathoz adunk $20\\text{ g}$ cukrot: a cukor $18 + 20 = 38\\text{ g}$, így a töménység $\\frac{38}{180} \\approx 21{,}1\\%$.”`,
    why: `A hozzáadott $20\\text{ g}$ cukor **az oldat teljes tömegét is megnöveli** ($180 + 20 = 200\\text{ g}$-ra)!`,
    right: `Mindkettő nő $20\\text{ g}$-mal: a számláló $18 + 20 = 38\\text{ g}$, a nevező $180 + 20 = 200\\text{ g}$, így a töménység $\\frac{38}{200} = \\mathbf{19\\%}$.`,
  },

  // ── 9. Szárazanyag-megmaradás ──────────────────────────────
  { type: 'section', title: 'Szárazanyag-megmaradás' },
  {
    type: 'rule',
    title: 'Aszalás, gomba szárítása: a szárazanyag tömege állandó!',
    body: `A friss gyümölcsök, gombák vagy zöldségek két részből állnak: **vízből** és **szárazanyagból** (rostok, cukor, ásványi anyagok). Szárításkor (aszaláskor) **csak a víz párolog el**, a **szárazanyag tömege változatlan** marad!

**A biztos 3 lépéses recept:**
1. **Számold ki a szárazanyag tömegét a friss anyagból:** ha a friss gyümölcs $80\\%$-a víz, akkor a szárazanyag $100\\% - 80\\% = 20\\%$.
   - $100\\text{ kg}$ friss gyümölcsben: $100 \\cdot 0{,}20 = 20\\text{ kg}$ szárazanyag.
2. **Határozd meg a szárazanyag új százalékát az aszalt állapotban:** ha az aszalt gyümölcsben már csak $20\\%$ a víz, akkor a szárazanyag $100\\% - 20\\% = 80\\%$!
3. **Számold ki a teljes aszalt tömeget osztással (százalékalap keresése):**
   $$m_{\\text{aszalt}} = \\frac{m_{\\text{száraz}}}{p_{\\text{száraz, új}} / 100} = \\frac{20}{0{,}80} = 25\\text{ kg}$$`,
  },
  {
    type: 'figure',
    figure: <DryMatterBalance />,
    caption: 'A sárga sáv (szárazanyag: $20\\text{ kg}$) pontosan ugyanakkora marad szárítás után is, csak a kék vízsáv zsugorodik $80\\text{ kg}$-ról $5\\text{ kg}$-ra. Így a $20\\text{ kg}$ már az aszalt gyümölcs $80\\%$-a!',
  },
  {
    type: 'mistake',
    title: 'A víztartalom százalékait arányosítja a szárazanyag helyett',
    wrong: `„$100\\text{ kg}$ friss gomba $90\\%$ vizet tartalmaz, szárítás után $50\\%$ vizet. Mivel a víz $90\\%$-ról $50\\%$-ra csökkent, biztosan $40\\text{ kg}$ víz párolgott el, és $60\\text{ kg}$ gomba maradt.”`,
    why: `A $90\\%$ és az $50\\%$ **teljesen más teljes tömegre** vonatkozik! Ha $60\\text{ kg}$ maradt volna, abban $10\\text{ kg}$ szárazanyag és $50\\text{ kg}$ víz lenne, ami még mindig $\\frac{50}{60} \\approx 83{,}3\\%$ víz, nem $50\\%$!`,
    right: `Mindig a változatlan szárazanyagból indulj ki: $10\\text{ kg}$ szárazanyag az új állapotban $100\\% - 50\\% = 50\\%$, tehát a teljes aszalt tömeg $10 : 0{,}50 = \\mathbf{20\\text{ kg}}$ (vagyis $80\\text{ kg}$ víz párolgott el!).`,
  },
  {
    type: 'tip',
    title: 'OH 8. osztályos 6. feladat: hogyan írd le a számolás menetét a maximális pontért?',
    body: `A központi felvételin a 6. feladat javítási útmutatója **részpontokat** ad a gondolatmenetre — önmagában egy jó végeredmény sokszor csak 1 pontot ér az 5–6-ból! Kövesd ezt a 4 lépéses sablont:
1. **Jelöld ki az alapot / ismeretlent** szövegesen (pl. *„Legyen az eredeti ár $x$ Ft”* vagy *„Számoljunk $100\\text{ Ft}$ beszerzési árral”*).
2. **Minden köztes lépést külön sorban, mértékegységgel írj le** (pl. *„$1$. lépés — a szárazanyag tömege: $100 \\cdot 0{,}20 = 20\\text{ kg}$”*).
3. **Készíts rövid visszaellenőrzést** (próbáld be az eredményt a feladat szövegébe).
4. **Fogalmazz meg egyértelmű válaszmondatot** pontos mértékegységgel (Ft, kg, g, %, darab)!`,
  },

  // ── Összefoglalás ──────────────────────────────────────────
  {
    type: 'summary',
    items: [
      `**Egymást követő változások:** a százalékok NEM adhatók össze; a szorzókat kell összeszorozni ($k = k_1 \\cdot k_2$). A $+p\\%$ majd $-p\\%$ **mindig csökkenést** ad (pl. $+20\\%$, majd $-20\\% \\implies 1{,}2 \\cdot 0{,}8 = 0{,}96 \\implies -4\\%$), és a két százalékos lépés sorrendje felcserélhető.`,
      `**Visszaszámolás több lépésből:** az eredeti értékhez **osszuk el** a végső értéket az összetett szorzóval ($A = A_{\\text{végső}} : (k_1 \\cdot k_2)$), vagy haladjunk hátulról előre az ellentétes műveletekkel.`,
      `**Geometria:** kerület $\\to \\cdot k$, terület/felszín $\\to \\cdot k^2$ (téglalapnál $k_a \\cdot k_b$; változatlan területhez $k_a \\cdot k_b = 1$), kocka térfogata $\\to \\cdot k^3$ ($1{,}1^3 = 1{,}331 \\implies +33{,}1\\%$).`,
      `**Kamatozás:** egyszerű kamatnál $T_n = T_0(1 + nr)$, kamatos kamatnál $T_n = T_0(1 + r)^n$ (mert a kamat is kamatozik!).`,
      `**Akciók és árrés:** darabarányos akciónál („$m$-et fizet, $n$-et vihet”) a kedvezmény $\\frac{n-m}{n}$; kereskedős feladatban a kedvezmény a kikiáltási árból, a haszon a beszerzési árból számolandó.`,
      `**Oldatok és szárazanyag:** keveréskor az oldott anyagok tömege összeadódik ($c_1 m_1 + c_2 m_2 = c_{\\text{új}}(m_1 + m_2)$); hígításkor, bepárláskor és aszaláskor az **oldott anyag / szárazanyag** tömege állandó!`,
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
        question: `$100\\,000\\text{ Ft}$-ot teszünk bankba évi $10\\%$ **kamatos kamatra** $2$ évre. Mennyi pénzünk lesz a $2$. év végén?`,
        options: ['$120\\,000\\text{ Ft}$', '$121\\,000\\text{ Ft}$', '$122\\,000\\text{ Ft}$'],
        correct: 1,
        feedback: `Kamatos kamatnál $100\\,000 \\cdot 1{,}1^2 = 100\\,000 \\cdot 1{,}21 =$ **$121\\,000\\text{ Ft}$** (a $120\\,000\\text{ Ft}$ az egyszerű kamat lenne).`,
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
    body: `Kidolgozott felvételi mintapéldák: egymást követő árváltozások, visszaszámolás, geometria és kamatos kamat, akciók összehasonlítása, keverési, hígítási és aszalási feladatok, valamint pontozott 8. osztályos felvételi feladatok.`,
  },
];
