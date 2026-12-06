import type { LessonBlock } from '../../../types';
import {
  AtLeastAtMostCards,
  EquationVsInequality,
  InequalityNumberLine,
  NegativeFlipDiagram,
  SpecialCasesLines,
  TestPointsLine,
} from './figures';

/**
 * 4.5 Egyenlőtlenségek – ELMÉLET (Tananyag fül, csak 8. osztályosoknak: '9-osztaly').
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const egyenlotlensegekTheory: LessonBlock[] = [
  {
    type: 'text',
    body: `Az egyenleteknél pontosan egy (vagy néhány) megoldást keresünk: például $2x + 3 = 11$ esetén kizárólag az $x = 4$ jó. A mindennapokban és a 8. osztályos felvételin azonban sokszor **tartományok**, **alsó vagy felső korlátok** szerepelnek: *„legalább hány pont kell a továbbjutáshoz?”*, *„legfeljebb hány füzetet vehetsz 3000 Ft-ból?”*, *„mely egész számokra igaz az állítás?”*. Ezeket **egyenlőtlenségekkel** írjuk fel. Ebben a leckében megtanulod az egyenlőtlenségi jelek pontos jelentését, a számegyenesen való ábrázolást, a megoldás legfontosabb szabályát (a **negatív számmal való szorzás vagy osztás** csapdáját!), a kettős egyenlőtlenségeket és az egész megoldások összegyűjtését.`,
  },

  // ── 0. Mit jelent az egyenlőtlenség megoldása? ──────────────
  { type: 'section', title: 'Mit jelent az egyenlőtlenség megoldása?' },
  {
    type: 'definition',
    term: 'Megoldás és megoldáshalmaz',
    body: `Egy szám az egyenlőtlenség **megoldása**, ha behelyettesítve **igaz** állítást kapunk. Az összes megoldás együtt a **megoldáshalmaz**.
Például a $2x + 1 < 7$ egyenlőtlenségnél:
- $x = 2$: $2 \\cdot 2 + 1 = 5 < 7$ igaz, tehát a $2$ megoldás;
- $x = 3$: $2 \\cdot 3 + 1 = 7 < 7$ hamis (a $7$ nem kisebb önmagánál), tehát a $3$ nem megoldás;
- $x = 4$: $2 \\cdot 4 + 1 = 9 < 7$ hamis.

A megoldáshalmaz: $x < 3$, vagyis **minden** $3$-nál kisebb szám.`,
  },
  {
    type: 'figure',
    figure: (
      <TestPointsLine
        min={-2}
        max={6}
        boundary={3}
        points={[
          { value: -1, status: 'ok' },
          { value: 0, status: 'ok' },
          { value: 1, status: 'ok' },
          { value: 2, status: 'ok' },
          { value: 3, status: 'bad' },
          { value: 4, status: 'bad' },
          { value: 5, status: 'bad' },
        ]}
        title="Kipróbált számok: 2x + 1 < 7"
        footer="A 3-tól balra igaz, a 3-nál és tőle jobbra hamis"
      />
    ),
    caption: 'Ha sok számot kipróbálunk, látszik a „határ”: a 3-nál a két oldal éppen egyenlő (7 = 7), ettől balra az egyenlőtlenség igaz, jobbra hamis.',
  },
  {
    type: 'text',
    body: `**Miért van végtelen sok megoldás?** Mert nemcsak az egész számok jók: a $2{,}5$ is megoldás ($2 \\cdot 2{,}5 + 1 = 6 < 7$), és a $2{,}99$ is ($6{,}98 < 7$). A $3$ alatt **bármilyen közel** a $3$-hoz találunk még megoldást, lefelé pedig nincs vége a sornak ($-100$, $-1000$ is jó). Ezért a megoldást nem soroljuk fel, hanem **egy egyenlőtlenséggel** ($x < 3$) vagy a **számegyenesen** adjuk meg.

Ha a feladat csak **egész** számokat enged meg (darabszám, pontszám, életkor), akkor a megoldások már felsorolhatók vagy megszámolhatók: ezt a „Kettős egyenlőtlenségek és az egész megoldások” szakasz mutatja meg.`,
  },

  // ── 1. Az egyenlőtlenségi jelek és a magyar kulcsszavak ─────
  { type: 'section', title: 'Az egyenlőtlenségi jelek és a magyar kulcsszavak' },
  {
    type: 'definition',
    term: 'Szigorú és nem szigorú egyenlőtlenség',
    body: `Két kifejezést négyféle egyenlőtlenségi jellel hasonlíthatunk össze. A nyitott „száj” mindig a **nagyobb** szám felé fordul, a csúcsa pedig a **kisebb** felé mutat:
- **Szigorú egyenlőtlenségek** (az egyenlőség **nem** megengedett):
  - $<$ : *kisebb, mint* ($a < b$)
  - $>$ : *nagyobb, mint* ($a > b$)
- **Nem szigorú egyenlőtlenségek** (az egyenlőség **is** megengedett, erre utal az aláhúzás):
  - $\\le$ : *kisebb vagy egyenlő* ($a \\le b$)
  - $\\ge$ : *nagyobb vagy egyenlő* ($a \\ge b$)`,
  },
  {
    type: 'text',
    body: `A szöveges feladatoknál döntő, hogy a magyar kifejezést pontosan fordítsd le a megfelelő jelre. Nézd meg az alábbi összefoglaló táblázatot!

| Magyar megfogalmazás | Jel | Példa ($x \\in \\mathbb{Z}$ esetén) | A határszám ($4$) beletartozik? |
|---|---|---|---|
| több mint 4, 4-nél nagyobb | $>$ | $x > 4 \\implies 5, 6, 7, \\dots$ | Nem |
| legalább 4, minimum 4, 4-nél nem kisebb | $\\ge$ | $x \\ge 4 \\implies 4, 5, 6, \\dots$ | Igen |
| kevesebb mint 4, 4-nél kisebb | $<$ | $x < 4 \\implies \\dots, 1, 2, 3$ | Nem |
| legfeljebb 4, maximum 4, 4-nél nem nagyobb | $\\le$ | $x \\le 4 \\implies \\dots, 2, 3, 4$ | Igen |`,
  },
  {
    type: 'figure',
    figure: <AtLeastAtMostCards />,
    caption: 'A négy kulcskifejezés vizuális összehasonlítása: a „legalább” és a „legfeljebb” mindig megengedi az egyenlőséget is (teli pötty), a „több mint” és a „kevesebb mint” viszont szigorú (üres karika).',
  },
  {
    type: 'mistake',
    title: 'A „legalább 4” és a „több mint 4” összekeverése',
    wrong: `„Ha egy dolgozathoz legalább 40 pont kell, akkor $x > 40$, vagyis minimum 41 pont kell.”`,
    why: `A **„legalább 40”** azt jelenti, hogy 40 ponttal **már** megvan a követelmény, csak kevesebb nem lehet! A **„több mint 40”** szigorúbb: ott a 40 még nem elég.`,
    right: `„Legalább 40” $\\implies x \\ge 40$ (a 40 is jó). „Több mint 40” $\\implies x > 40$ (egész szám esetén 41-től jó). Ugyanígy: „legfeljebb 5” $\\implies x \\le 5$, „kevesebb mint 5” $\\implies x < 5$.`,
  },

  // ── 2. A megoldáshalmaz ábrázolása a számegyenesen ──────────
  { type: 'section', title: 'A megoldáshalmaz ábrázolása a számegyenesen' },
  {
    type: 'rule',
    title: 'Üres karika vagy teli pötty? Számegyeneses jelölés',
    body: `Ha egy egyenlőtlenséget a **valós számok halmazán** ($\\mathbb{R}$) oldunk meg, a megoldás végtelen sok szám, amelyet a **számegyenesen** ábrázolunk:
1. **Végpont jelölése:**
   - **Üres karika ($\\circ$)** kerül a határszám fölé, ha **szigorú** a jel ($<$ vagy $>$), vagyis maga a határszám **NEM** megoldás.
   - **Teli (befestett) pötty ($\\bullet$)** kerül a határszám fölé, ha **megengedett az egyenlőség** ($\\le$ vagy $\\ge$), vagyis a határszám **IS** megoldás.
2. **Félegyenes iránya:**
   - Ha $x > a$ vagy $x \\ge a$, a határszámtól **jobbra** (a nagyobb számok felé) húzzuk a megoldási félegyenest.
   - Ha $x < a$ vagy $x \\le a$, a határszámtól **balra** (a kisebb számok felé) húzzuk a megoldási félegyenest.`,
  },
  {
    type: 'figure',
    figure: (
      <InequalityNumberLine
        min={-4}
        max={6}
        interval={{ from: 2, fromInclusive: true, color: 'purple' }}
        title="x ≥ 2 ábrázolása a valós számok halmazán"
        footer="x ≥ 2: teli pötty a 2-nél, jobbra tartó félegyenes"
      />
    ),
    caption: 'Az x ≥ 2 megoldáshalmaz: a 2-esnél teli pötty áll, mert a 2 is kielégíti az egyenlőtlenséget, és jobbra minden valós szám megoldás.',
  },
  {
    type: 'figure',
    figure: (
      <InequalityNumberLine
        min={-4}
        max={6}
        interval={{ to: 3, toInclusive: false, color: 'indigo' }}
        title="x < 3 ábrázolása a valós számok halmazán"
        footer="x < 3: üres karika a 3-nál, balra tartó félegyenes"
      />
    ),
    caption: 'Az x < 3 megoldáshalmaz: a 3-asnál üres karika van, mert a 3 nem kisebb 3-nál, viszont pl. a 2,99 vagy a −1,5 már megoldás.',
  },
  {
    type: 'text',
    body: `**Miért kell üres karika, miért nem elég a 2-nél befejezni a vonalat?** Mert az $x < 3$ megoldásai között **nincs legnagyobb**: a $2{,}9$ után jön a $2{,}99$, a $2{,}999$ és így tovább, mind kisebb $3$-nál. A vonal tehát egészen a $3$-ig tart, de magát a $3$-at nem tartalmazza. Az üres karika pontosan ezt mondja: „idáig, de ez a pont már nem”. A teli pötty azt jelenti: „idáig, és ez a pont is”.`,
  },
  {
    type: 'tip',
    title: 'Mindig írd az ismeretlent a bal oldalra a leolvasáshoz!',
    body: `Ha a számolás végén azt kapod, hogy $5 < x$, olvasd visszafelé az $x$ szemszögéből: ha $5$ kisebb $x$-nél, akkor **$x$ nagyobb $5$-nél**, vagyis $x > 5$! Így a relációjel csúcsa továbbra is az $5$ felé mutat, és nem fogsz véletlenül balra húzni a számegyenesen.`,
  },

  // ── 3. Egyenlőtlenségek megoldása és a negatív szorzás szabálya ──
  { type: 'section', title: 'Egyenlőtlenségek megoldása és a negatív szorzás szabálya' },
  {
    type: 'rule',
    title: 'Ekvivalens átalakítások: mikor fordul meg a relációjel?',
    body: `Az elsőfokú egyenlőtlenségeket szinte ugyanúgy oldjuk meg a **mérlegelvvel**, mint az egyenleteket, **egyetlen kritikus kivétellel**:

1. **Összeadás és kivonás:** ha mindkét oldalhoz ugyanazt a számot adjuk hozzá (vagy vonjuk ki belőle), a relációjel iránya **NEM változik**.
2. **Szorzás vagy osztás POZITÍV számmal ($c > 0$):** a relációjel iránya **NEM változik**. Például: $2x < 10 \\;/:2 \\implies x < 5$.
3. **Szorzás vagy osztás NEGATÍV számmal ($c < 0$):** a relációjel iránya **ELLENTÉTESÉRE FORDUL** ($<$ helyett $>$, $\\le$ helyett $\\ge$)! Például: $-2x < 10 \\;/:(-2) \\implies x > -5$.`,
  },
  {
    type: 'figure',
    figure: <NegativeFlipDiagram />,
    caption: 'Miért fordul meg a jel negatív szorzásnál? A 2 balra van az 5-től (2 < 5). Ha mindkettőt megszorozzuk (−1)-gyel, a számok átkerülnek a 0 túloldalára: a −2 jobbra kerül a −5-től, tehát −2 > −5!',
  },
  {
    type: 'text',
    body: `**Miért szabad hozzáadni, és miért fordul meg a jel negatív szorzáskor?** Gondolj a számegyenesre: $a < b$ azt jelenti, hogy $a$ **balra** van $b$-től.
- **Hozzáadás, kivonás:** ha mindkét számot ugyanannyival toljuk el (pl. $+5$), a sorrendjük nem változik: $2 < 5$ és $7 < 10$.
- **Szorzás pozitív számmal:** a $0$-tól mért távolságok ugyanannyiszorosra nyúlnak, a számok a $0$ ugyanazon oldalán maradnak: $2 < 5$ és $6 < 15$.
- **Szorzás $(-1)$-gyel:** minden szám a $0$-ra **tükröződik**: ami jobbra volt, balra kerül. A $2$ és az $5$ közül az $5$ volt a jobboldalibb, a tükörkép $-5$ lesz a **baloldalibb**: $-2 > -5$. A sorrend megfordul, ezért a jelet is meg kell fordítani.

Minden negatív szám $(-1)$-szer egy pozitív szám (pl. $-3 = (-1) \\cdot 3$), ezért a negatívval való szorzás egy „nyújtás” és egy „tükrözés”: a tükrözés miatt fordul meg a jel. Osztásnál ugyanez a helyzet, mert a $-3$-mal osztás ugyanaz, mint a $-\\frac{1}{3}$-dal szorzás.`,
  },
  {
    type: 'text',
    body: `Nézzük meg, hogyan tudod **elkerülni** a hibát, ha bizonytalan vagy a negatív osztásban! Vegyük a $7 - 3x \\le 19$ egyenlőtlenséget kétféleképpen:
- **1. út (osztás negatívval + jelfordítás):** $7 - 3x \\le 19 \\;/-7 \\implies -3x \\le 12 \\;/:(-3) \\implies \\mathbf{x \\ge -4}$
- **2. út (vidd át az $x$-et pozitív oldalra!):** $7 - 3x \\le 19 \\;/+3x \\implies 7 \\le 19 + 3x \\;/-19 \\implies -12 \\le 3x \\;/:3 \\implies -4 \\le x$, vagyis $\\mathbf{x \\ge -4}$

Látod? A második úton csak **pozitív 3-mal** osztottunk, mégis pontosan ugyanazt kaptuk! Hasznos ellenőrzés, ha mindkét módszerre gondolsz.`,
  },
  {
    type: 'mistake',
    title: 'Akkor is megfordítja a jelet, amikor a jobb oldal negatív, pedig pozitívval oszt!',
    wrong: `„$3x < -12 \\quad /:3 \\implies x > -4$, mert a $-12$ negatív szám!”`,
    why: `Nem az számít, hogy a jobb oldalon álló szám negatív-e, hanem **kizárólag az, hogy MIVEL szorzunk vagy osztunk**! Itt $+3$-mal (pozitív számmal) osztottunk, ezért a sorrend nem fordul meg: ha $x = -5$, akkor $3 \\cdot (-5) = -15 < -12$, ami igaz!`,
    right: `$3x < -12 \\quad /:3 \\implies x < -4$. A relációjel **csak akkor** fordul meg, ha az osztó vagy szorzó **negatív** (pl. $-3x < 12 \\implies x > -4$).`,
  },
  {
    type: 'text',
    body: `**Törtes és zárójeles egyenlőtlenségek:** ugyanúgy bontjuk fel a zárójeleket és szorozzuk be a közös nevezővel (pozitív számmal!), mint az egyenleteknél:

$$\\frac{x - 1}{2} - \\frac{x + 3}{3} \\ge 1 \\quad /\\cdot 6$$

Figyelj a második tört előtti **mínusz jelre**:

$$3(x - 1) - 2(x + 3) \\ge 6 \\implies 3x - 3 - 2x - 6 \\ge 6 \\implies x - 9 \\ge 6 \\implies x \\ge 15$$`,
  },

  // ── 3/b. Egyenlet és egyenlőtlenség összevetése ─────────────
  { type: 'section', title: 'Egyenlet és egyenlőtlenség: mi azonos, mi más?' },
  {
    type: 'text',
    body: `Oldjuk meg egymás mellett a $3x - 5 = 7$ egyenletet és a $3x - 5 < 7$ egyenlőtlenséget!

| | Egyenlet | Egyenlőtlenség |
|---|---|---|
| feladat | $3x - 5 = 7$ | $3x - 5 < 7$ |
| $+5$ | $3x = 12$ | $3x < 12$ |
| $:3$ | $x = 4$ | $x < 4$ |
| megoldás | **egyetlen szám** | **végtelen sok szám** |
| ábra | egy pont | félegyenes |

**Ami azonos:** ugyanazokat a lépéseket tesszük (mindkét oldalhoz ugyanazt adjuk, mindkét oldalt ugyanazzal osztjuk), és a **határpont** ($4$) éppen az egyenlet megoldása.
**Ami más:** a negatív számmal való szorzásnál és osztásnál az egyenlőtlenség jele megfordul (az egyenlőségjelnek nincs iránya, ezért ott ez fel sem tűnik), és a végén nem egy számot, hanem egy **tartományt** kapunk.`,
  },
  {
    type: 'figure',
    figure: <EquationVsInequality />,
    caption: 'Az egyenlet megoldása egyetlen pont a számegyenesen, az egyenlőtlenségé egy egész félegyenes. A kettő a határpontban (x = 4) találkozik.',
  },
  {
    type: 'text',
    body: `**Miért éppen az egyenlet megoldása a határpont?** A bal oldal ($3x - 5$) egyenletesen nő, ahogy $x$ nő. Amíg kisebb $7$-nél, az egyenlőtlenség igaz; ahol **éppen eléri** a $7$-et, ott van az egyenlőség; utána már nagyobb. A „vált át igazból hamisba” pont tehát mindig ott van, ahol a két oldal egyenlő.

Ebből egy **biztonsági módszer** is következik, ha bizonytalan vagy a jel irányában:
- oldd meg az egyenletet (itt $x = 4$), ez a határpont;
- próbálj ki **egy** számot az egyik oldalról (pl. $x = 0$: $-5 < 7$ igaz);
- amelyik oldalon a próba igaz, az a megoldás ($x < 4$); a határpontot pedig a jel dönti el ($<$: üres karika, $\\le$: teli pötty).`,
  },

  // ── 4. Kettős egyenlőtlenségek és az egész megoldások ────────
  { type: 'section', title: 'Kettős egyenlőtlenségek és az egész megoldások' },
  {
    type: 'definition',
    term: 'Kettős egyenlőtlenség és korlátos intervallum',
    body: `Ha két feltételnek egyszerre kell teljesülnie (például $x$ nagyobb $-2$-nél **és** kisebb vagy egyenlő $4$-nél), azt egyetlen **kettős egyenlőtlenséggé** vonhatjuk össze:

$$-2 < x \\le 4$$

Ekkor az átalakításokat egyszerre végezzük el mind a **három** részen (bal, közép, jobb)! Például:

$$-3 < 2x + 1 \\le 7 \\quad /-1 \\implies -4 < 2x \\le 6 \\quad /:2 \\implies -2 < x \\le 3$$`,
  },
  {
    type: 'figure',
    figure: (
      <InequalityNumberLine
        min={-4}
        max={5}
        interval={{ from: -2, to: 3, fromInclusive: false, toInclusive: true, color: 'emerald' }}
        integerDots={[-1, 0, 1, 2, 3]}
        title="−2 < x ≤ 3 és egész megoldásai"
        footer="Egész megoldások: −1, 0, 1, 2, 3 (összesen 5 db)"
      />
    ),
    caption: 'A −2 < x ≤ 3 tartomány ábrázolása: a −2 üres karika (nem tartozik bele), a 3 teli pötty (beletartozik). A zöld pöttyök az egész megoldásokat mutatják.',
  },
  {
    type: 'rule',
    title: 'Egész megoldások keresése: mire figyelj a kérdésben?',
    body: `A felvételin nagyon gyakran nem az összes valós számot kérdezik, hanem a feltételt kielégítő **egész számokat**. Mindig ellenőrizd a pontos halmazt:
- **Egész megoldások ($x \\in \\mathbb{Z}$):** a negatívak, a $0$ és a pozitívak is! Pl. $-2 < x \\le 3$ esetén: $-1, 0, 1, 2, 3$ (**5 darab**).
- **Pozitív egész megoldások ($x \\in \\mathbb{Z}^+$):** csak $1$-től felfelé ($0$ **nem** pozitív!). A fenti példában: $1, 2, 3$ (**3 darab**).
- **Nemnegatív egész megoldások ($x \\ge 0$, egész):** itt a **$0$ is** beleszámít! ($0, 1, 2, 3$).
- **Legkisebb / legnagyobb egész megoldás:** ha például $x > 3{,}4$, a legkisebb egész megoldás a **$4$**; ha $x < -2{,}1$, a legnagyobb egész megoldás a **$-3$** (vigyázz: a $-2$ nagyobb, mint $-2{,}1$, tehát már kívül esik!).`,
  },
  {
    type: 'text',
    body: `**Az egész megoldások megszámolása tört végpontoknál.** Nézzük a $-1{,}5 \\le x < 4{,}5$ tartományt! Először a végpontokat **egészre igazítjuk**:
- alul: a $-1{,}5$-nél nem kisebb legkisebb egész a $-1$ (felfelé lépünk);
- felül: a $4{,}5$-nél kisebb legnagyobb egész a $4$ (lefelé lépünk).

Itt a végpontok nem egészek, ezért mindegy, hogy karika vagy pötty: egyik sem egész szám. Az egész megoldások: $-1, 0, 1, 2, 3, 4$, vagyis $4 - (-1) + 1 = 6$ darab.`,
  },
  {
    type: 'figure',
    figure: (
      <InequalityNumberLine
        min={-3}
        max={6}
        interval={{ from: -1.5, to: 4.5, fromInclusive: true, toInclusive: false, color: 'emerald' }}
        integerDots={[-1, 0, 1, 2, 3, 4]}
        title="−1,5 ≤ x < 4,5 egész megoldásai"
        footer="Egész megoldások: −1, 0, 1, 2, 3, 4 (6 darab)"
      />
    ),
    caption: 'A tört végpontok között a zöld pöttyök jelzik az egész számokat. A −2 és az 5 már kívül esik a színes sávon.',
  },
  {
    type: 'text',
    body: `**Miért „nagyobb − kisebb + 1” a darabszám?** Ha a legkisebb egész megoldás $a$, a legnagyobb $b$, akkor $b - a$ azt adja meg, hány **lépés** van $a$-tól $b$-ig. Pontból viszont eggyel több van, mint lépésből (gondolj a kerítésoszlopokra: $3$ köz között $4$ oszlop áll). Ezért a darabszám $b - a + 1$. Az $1$-től $5$-ig: $5 - 1 + 1 = 5$ szám; a $-3$-tól $3$-ig: $3 - (-3) + 1 = 7$ szám.`,
  },
  {
    type: 'mistake',
    title: 'A darabszámnál kimarad a nulla vagy az egyik végpont',
    wrong: `„A $-3 \\le x \\le 3$ egész megoldásainak száma $3 - (-3) = 6$.”`,
    why: `A $3 - (-3) = 6$ a lépések száma, nem a számoké. Ha felsorolod: $-3, -2, -1, 0, 1, 2, 3$, ez $7$ szám. A leggyakrabban a **nulla** marad ki, pedig az is egész szám.`,
    right: `Darabszám $= b - a + 1 = 3 - (-3) + 1 = 7$. Rövid tartománynál a legbiztosabb a felsorolás.`,
  },

  // ── 4/b. Különleges esetek ──────────────────────────────────
  { type: 'section', title: 'Ha az x kiesik: minden szám vagy egyik sem' },
  {
    type: 'text',
    body: `**Különleges esetek (azonosság és ellentmondás):** ahogy az egyenleteknél, itt is előfordulhat, hogy az $x$ kiesik a számolás közben:
- Ha az eredmény **mindig igaz** (pl. $0 \\cdot x < 5 \\iff 0 < 5$, vagy $2 \\ge 2$), akkor **minden valós szám** megoldás ($\\mathbb{R}$).
- Ha az eredmény **hamis** (pl. $0 \\cdot x > 3 \\iff 0 > 3$, vagy $4 < 4$, mert szigorú jelnél az egyenlőség nem jó!), akkor **nincs megoldás** (üres halmaz, $\\emptyset$).

Például: $3(x + 2) \\le 3x + 8 \\implies 3x + 6 \\le 3x + 8 \\quad /-3x \\implies 6 \\le 8$. Ez igaz, és már nincs benne $x$, tehát **minden valós szám** megoldás.`,
  },
  {
    type: 'figure',
    figure: <SpecialCasesLines />,
    caption: 'Azonosságnál a teljes számegyenes megoldás, ellentmondásnál egyetlen pont sem.',
  },
  {
    type: 'text',
    body: `**Miért nem függ az eredmény $x$-től?** Ha a két oldalon ugyanannyi $x$ áll (pl. $3x$ és $3x$), akkor bármelyik számot írod $x$ helyére, a két oldal **ugyanannyival** változik. A különbségük ezért mindig ugyanaz: a $3x + 8$ mindig $2$-vel nagyobb, mint a $3x + 6$. Így az állítás vagy minden számra igaz, vagy egyikre sem. Próbáld ki: $x = 0$-ra $6 \\le 8$, $x = 10$-re $36 \\le 38$, mindkettő igaz.`,
  },

  // ── 5. Szöveges feladatok egyenlőtlenséggel ──────────────────
  { type: 'section', title: 'Szöveges feladatok egyenlőtlenséggel' },
  {
    type: 'rule',
    title: 'Szöveges feladatok megoldási lépései és egészre kerekítés',
    body: `1. **Jelöld $x$-szel** a keresett mennyiséget, és figyelj az alaphalmazra (darabszám, pontszám, életkor csak **egész** vagy **nemnegatív** szám lehet!).
2. **Fordítsd le a kulcsszót:** *„legalább”* $\\to \\ge$, *„legfeljebb”* $\\to \\le$, *„több mint”* $\\to >$, *„kevesebb mint”* $\\to <$.
3. **Oldd meg az egyenlőtlenséget**, majd **értelmezd az eredményt a szövegben!**
   - Ha *„legfeljebb hány darabot vehet?”* a kérdés, és $x \\le 7{,}8$ jön ki, akkor nem vehet $8$ darabot ($8 > 7{,}8$), így a válasz **lefelé** kerekítve **$7$ darab**!
   - Ha *„legalább hány pont / darab kell?”* a kérdés, és $x \\ge 12{,}2$ jön ki, akkor a $12$ még kevés, így a válasz **felfelé** kerekítve **$13$**!
4. **Ellenőrizd a határszámot** és a mellette lévő egész számot közvetlenül a szövegbe behelyettesítve!`,
  },
  {
    type: 'text',
    body: `**Miért ennyire fontos a $\\le$ és a $<$ különbsége?** Mert egész számoknál a határszám pontosan egy darabbal változtatja meg a választ. Nézd meg ugyanazt a helyzetet kétféle szöveggel!

Réka $2400\\text{ Ft}$-ért vesz $300\\text{ Ft}$-os jégkrémeket ($x$ darabot):
- „**legfeljebb** $2400\\text{ Ft}$-ot költhet” $\\implies 300x \\le 2400 \\implies x \\le 8$, tehát **$8$ darab** a válasz;
- „**kevesebb mint** $2400\\text{ Ft}$-ot költhet” $\\implies 300x < 2400 \\implies x < 8$, tehát csak **$7$ darab**.

A különbség csak akkor számít, ha a határszám **egész**, mint itt a $8$. Ha a határ $6{,}58$ lenne, a $\\le$ és a $<$ ugyanazt adná ($6$ darab).`,
  },
  {
    type: 'figure',
    figure: (
      <InequalityNumberLine
        min={0}
        max={10}
        interval={{ to: 8, toInclusive: true, color: 'purple' }}
        integerDots={[0, 1, 2, 3, 4, 5, 6, 7, 8]}
        title="„Legfeljebb 2400 Ft”: 300x ≤ 2400, vagyis x ≤ 8"
        footer="A 8 is jó (teli pötty); „kevesebb mint” esetén kiesne"
      />
    ),
    caption: 'Darabszámnál a 0 is szóba jöhet (nem vesz semmit). A „legfeljebb” miatt a 8 darab is belefér, mert 8 · 300 = 2400 Ft éppen annyi, amennyi van.',
  },
  {
    type: 'text',
    body: `**Kapcsolat a következtetéssel (4.6):** a „legfeljebb hány darabot vehet?” kérdést osztással is megoldhatod: $2500 : 380 = 6$, maradék $220$. Az egyenlőtlenség ($380x \\le 2500$) ugyanezt mondja ki betűkkel: a $6$ darab belefér, a $7.$ már nem, mert a maradék kisebb egy darab áránál.

**Miért lefelé, illetve felfelé kerekítünk?** A „legfeljebb” felső korlát: ha $x \\le 6{,}58$, akkor a $7$ már túllépné, így a legnagyobb belefért egész a $6$. A „legalább” alsó korlát: ha $x \\ge 12{,}2$, akkor a $12$ még nem éri el, így a legkisebb jó egész a $13$. Mindig **a megoldáshalmazon belül** maradunk: a kerekítés nem szabály, hanem a „melyik a legközelebbi egész a színes sávban?” kérdés válasza.`,
  },

  // ── 6. Ellenőrzés ───────────────────────────────────────────
  { type: 'section', title: 'Ellenőrzés: belső pont, külső pont és a határpont' },
  {
    type: 'rule',
    title: 'Hárompontos ellenőrzés',
    body: `Egy egyenlőtlenség megoldását nem lehet minden számra kipróbálni, de **három** jól választott szám szinte minden hibát kiszűr. Mindig az **eredeti** egyenlőtlenségbe helyettesíts!
- **Határpont:** itt a két oldalnak **egyenlőnek** kell lennie. Ha nem az, elszámoltad a határszámot.
- **Belső pont** (a megoldáshalmazból): az egyenlőtlenségnek **igaznak** kell lennie.
- **Külső pont** (a halmazon kívülről): az egyenlőtlenségnek **hamisnak** kell lennie. Ha mégis igaz, elfelejtetted megfordítani a jelet.

Végül a jel dönti el, hogy a határpont benne van-e: $\\le, \\ge$ esetén igen, $<, >$ esetén nem.`,
  },
  {
    type: 'text',
    body: `**Példa:** a $7 - 2x \\ge 1$ megoldása $-2x \\ge -6 \\implies x \\le 3$.
- határpont, $x = 3$: $7 - 6 = 1$, és $1 = 1$ ✓, tehát a határszám jó;
- belső pont, $x = 0$: $7 - 0 = 7 \\ge 1$ igaz ✓;
- külső pont, $x = 5$: $7 - 10 = -3 \\ge 1$ hamis ✓, ahogy kell.

Ha valaki elfelejtette volna a jelfordítást ($x \\ge 3$), a külső pontként választott $x = 0$ lebuktatná: arra az eredeti egyenlőtlenség igaz, pedig az $x \\ge 3$ szerint nem lehetne megoldás.`,
  },
  {
    type: 'figure',
    figure: (
      <TestPointsLine
        min={-2}
        max={7}
        boundary={3}
        points={[
          { value: 0, status: 'ok', tag: 'belső' },
          { value: 3, status: 'edge', tag: 'határ' },
          { value: 5, status: 'bad', tag: 'külső' },
        ]}
        title="7 − 2x ≥ 1, megoldás: x ≤ 3"
        footer="Határon egyenlő, belül igaz, kívül hamis"
      />
    ),
    caption: 'A hárompontos ellenőrzés: a határpontban a két oldal egyenlő, a belső pont igaz, a külső hamis.',
  },
  {
    type: 'text',
    body: `**Miért elég ennyi?** Egy elsőfokú egyenlőtlenségnél a számegyenes a határpontnál **két részre** esik: az egyik oldalon minden szám igaz, a másikon minden szám hamis (ezt láttad a „Mit jelent az egyenlőtlenség megoldása?” szakaszban). Ha tehát a határpont stimmel, és egy-egy szám mindkét oldalról a várt eredményt adja, akkor az egész oldal is úgy viselkedik.`,
  },

  // ── Összefoglalás ──────────────────────────────────────────
  {
    type: 'summary',
    items: [
      `**Megoldás:** az a szám, amelyre behelyettesítve igaz állítást kapunk. Egy egyenlőtlenségnek általában **végtelen sok** megoldása van, ezeket egyenlőtlenséggel vagy számegyenesen adjuk meg.`,
      `**Egyenlet és egyenlőtlenség:** a lépések ugyanazok, a határpont az egyenlet megoldása; a különbség a jelfordítás negatívnál és az, hogy tartomány a végeredmény.`,
      `**Kulcsszavak:** *legalább* $\\to \\ge$, *több mint* $\\to >$, *legfeljebb* $\\to \\le$, *kevesebb mint* $\\to <$.`,
      `**Számegyenes:** $<$ és $>$ esetén **üres karika ($\\circ$)**, $\\le$ és $\\ge$ esetén **teli pötty ($\\bullet$)**; a kisebb számok balra, a nagyobbak jobbra vannak.`,
      `**Negatív szorzás/osztás:** ha egy egyenlőtlenség mindkét oldalát **negatív** számmal szorozzuk vagy osztjuk, a relációjel iránya **megfordul**! (Összeadáskor, kivonáskor és pozitívval való szorzáskor/osztáskor nem változik.)`,
      `**Kettős egyenlőtlenség:** az $a < cx + d \\le b$ alakú feltételben mindhárom részen egyszerre végezzük el ugyanazt a műveletet.`,
      `**Egész megoldások:** figyelj a végpontokra (üres vagy teli?) és arra, hogy *egész*, *pozitív egész* ($1$-től) vagy *nemnegatív egész* ($0$-tól) megoldásokat kérnek-e.`,
      `**Szöveges feladatban** a határszámot mindig kerekítsd a feltétel irányába (maximum $\\to$ lefelé, minimum $\\to$ felfelé), és ellenőrizd a szövegben! Egész határszámnál a $\\le$ és a $<$ egy darab különbséget jelent.`,
      `**Egész megoldások száma:** $b - a + 1$, ahol $a$ a legkisebb, $b$ a legnagyobb egész megoldás. Ha az $x$ kiesik: igaz állítás $\\to$ minden szám, hamis $\\to$ nincs megoldás.`,
      `**Ellenőrzés:** határpont (egyenlőség), egy belső pont (igaz) és egy külső pont (hamis), mindig az eredeti egyenlőtlenségbe.`,
    ],
  },

  // ── Villámellenőrzés ───────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Melyik egyenlőtlenség jelenti azt, hogy „$x$ **legfeljebb** 12”?`,
        options: ['$x < 12$', '$x \\le 12$', '$x \\ge 12$'],
        correct: 1,
        feedback: `A „legfeljebb 12” azt jelenti, hogy $12$-nél nem nagyobb, tehát a $12$ még megengedett: $x \\le 12$.`,
      },
      {
        question: `Milyen végpontot rajzolunk a számegyenesre az $x > -3$ megoldáshalmaznál?`,
        options: [
          'Üres karikát a $-3$-nál, és jobbra húzzuk a félegyenest',
          'Teli pöttyöt a $-3$-nál, és jobbra húzzuk a félegyenest',
          'Üres karikát a $-3$-nál, és balra húzzuk a félegyenest',
        ],
        correct: 0,
        feedback: `Szigorú jel ($>$) miatt a $-3$ nem megoldás (üres karika), a $-3$-nál nagyobb számok pedig jobbra találhatók.`,
      },
      {
        question: `Mi a megoldása a $-4x \\ge 20$ egyenlőtlenségnek?`,
        options: ['$x \\ge -5$', '$x \\le 5$', '$x \\le -5$'],
        correct: 2,
        feedback: `Mivel **negatív** számmal ($-4$-gyel) osztunk, a $\\ge$ jel megfordul $\\le$-re: $x \\le -5$.`,
      },
      {
        question: `Mi a megoldása az $5x < -15$ egyenlőtlenségnek?`,
        options: ['$x > -3$', '$x < -3$', '$x < 3$'],
        correct: 1,
        feedback: `Itt **pozitív** számmal ($+5$-tel) osztunk, ezért a relációjel iránya **nem** változik: $x < -3$.`,
      },
      {
        question: `Hány **egész** megoldása van a $-2 < x \\le 2$ kettős egyenlőtlenségnek?`,
        options: ['3 darab', '4 darab', '5 darab'],
        correct: 1,
        feedback: `A $-2$ nem tartozik bele (szigorú $<$), a $2$ viszont igen ($\\le$), tehát az egész megoldások: $-1, 0, 1, 2$, ez **4 darab**.`,
      },
      {
        question: `Egy füzet $380\\text{ Ft}$-ba kerül. Marci $2500\\text{ Ft}$-ból legfeljebb hány füzetet vehet?`,
        options: ['6 darabot', '7 darabot', '5 darabot'],
        correct: 0,
        feedback: `$380x \\le 2500 \\implies x \\le \\frac{2500}{380} \\approx 6{,}58$. Mivel egész darabot vehet, lefelé kerekítünk: **6 darabot** ($6 \\cdot 380 = 2280\\text{ Ft} \\le 2500\\text{ Ft}$, a 7 már $2660\\text{ Ft}$ lenne).`,
      },
      {
        question: `Hány egész megoldása van a $-4 \\le x \\le 4$ egyenlőtlenségnek?`,
        options: ['8 darab', '9 darab', '7 darab'],
        correct: 1,
        feedback: `Darabszám $= 4 - (-4) + 1 = 9$: a $-4$-től $4$-ig, a $0$-val együtt. A $4 - (-4) = 8$ csak a lépések száma.`,
      },
      {
        question: `Zoli a $9 - 3x > 3$ megoldására $x > 2$-t kapott. Melyik próbaszám mutatja meg, hogy hibázott?`,
        options: [
          '$x = 0$: az eredeti egyenlőtlenség igaz ($9 > 3$), pedig az $x > 2$ szerint a $0$ nem megoldás',
          '$x = 2$: mindkét oldal $3$, ez rendben van',
          'Egyik sem, a megoldás jó',
        ],
        correct: 0,
        feedback: `A $0$ a Zoli szerinti halmazon kívül van, mégis igazat ad. A helyes megoldás: $-3x > -6 \\implies x < 2$ (negatívval osztottunk, a jel megfordul).`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Kidolgozott felvételi mintapéldák: alap- és összetett egyenlőtlenségek, negatív együtthatós csapdák, kettős egyenlőtlenségek egész megoldásai, szöveges feladatok és pontozott felvételi példák.`,
  },
];
