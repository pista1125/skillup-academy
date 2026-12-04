import type { LessonBlock } from '../../../types';
import { AtLeastAtMostCards, InequalityNumberLine, NegativeFlipDiagram } from './figures';

/**
 * 4.5 Egyenlőtlenségek – ELMÉLET (Tananyag fül, csak 8. osztályosoknak: '9-osztaly').
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const egyenlotlensegekTheory: LessonBlock[] = [
  {
    type: 'text',
    body: `Az egyenleteknél pontosan egy (vagy néhány) megoldást keresünk: például $2x + 3 = 11$ esetén kizárólag az $x = 4$ jó. A mindennapokban és a 8. osztályos felvételin azonban sokszor **tartományok**, **alsó vagy felső korlátok** szerepelnek: *„legalább hány pont kell a továbbjutáshoz?”*, *„legfeljebb hány füzetet vehetsz 3000 Ft-ból?”*, *„mely egész számokra igaz az állítás?”*. Ezeket **egyenlőtlenségekkel** írjuk fel. Ebben a leckében megtanulod az egyenlőtlenségi jelek pontos jelentését, a számegyenesen való ábrázolást, a megoldás legfontosabb szabályát (a **negatív számmal való szorzás vagy osztás** csapdáját!), a kettős egyenlőtlenségeket és az egész megoldások összegyűjtését.`,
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
    why: `A **„legalább 40”** azt jelenti, hogy 40 ponttal **már** megvan a követelmény — ennél csak kevesebb nem lehet! A **„több mint 40”** szigorúbb: ott a 40 még nem elég.`,
    right: `„Legalább 40” $\\implies x \\ge 40$ (a 40 is jó). „Több mint 40” $\\implies x > 40$ (egész szám esetén 41-től jó). Ugyanígy: „legfeljebb 5” $\\implies x \\le 5$, „kevesebb mint 5” $\\implies x < 5$.`,
  },

  // ── 2. A megoldáshalmaz ábrázolása a számegyenesen ──────────
  { type: 'section', title: 'A megoldáshalmaz ábrázolása a számegyenesen' },
  {
    type: 'rule',
    title: 'Üres karika vagy teli pötty? — Számegyeneses jelölés',
    body: `Ha egy egyenlőtlenséget a **valós számok halmazán** ($\\mathbb{R}$) oldunk meg, a megoldás végtelen sok szám, amelyet a **számegyenesen** ábrázolunk:
1. **Végpont jelölése:**
   - **Üres karika ($\\circ$)** kerül a határszám fölé, ha **szigorú** a jel ($<$ vagy $>$) — vagyis maga a határszám **NEM** megoldás.
   - **Teli (befestett) pötty ($\\bullet$)** kerül a határszám fölé, ha **megengedett az egyenlőség** ($\\le$ vagy $\\ge$) — vagyis a határszám **IS** megoldás.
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
        footer="x ≥ 2: teli pötty a 2-nél (2 is megoldás), és jobbra tartó félegyenes"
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
        footer="x < 3: üres karika a 3-nál (3 már nem megoldás!), balra tartó félegyenes"
      />
    ),
    caption: 'Az x < 3 megoldáshalmaz: a 3-asnál üres karika van, mert a 3 nem kisebb 3-nál, viszont pl. a 2,99 vagy a −1,5 már megoldás.',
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
    title: 'Ekvivalens átalakítások — mikor fordul meg a relációjel?',
    body: `Az elsőfokú egyenlőtlenségeket szinte ugyanúgy oldjuk meg a **mérlegelvvel**, mint az egyenleteket — **egyetlen kritikus kivétellel**:

1. **Összeadás és kivonás:** ha mindkét oldalhoz ugyanazt a számot adjuk hozzá (vagy vonjuk ki belőle), a relációjel iránya **NEM változik**.
2. **Szorzás vagy osztás POZITÍV számmal ($c > 0$):** a relációjel iránya **NEM változik**.
   $$2x < 10 \\quad /:2 \\implies x < 5$$
3. **Szorzás vagy osztás NEGATÍV számmal ($c < 0$):** a relációjel iránya **ELLENTÉTESÉRE FORDUL** ($<$ helyett $>$, $\\le$ helyett $\\ge$)!
   $$-2x < 10 \\quad /:(-2) \\implies x > -5$$`,
  },
  {
    type: 'figure',
    figure: <NegativeFlipDiagram />,
    caption: 'Miért fordul meg a jel negatív szorzásnál? A 2 balra van az 5-től (2 < 5). Ha mindkettőt megszorozzuk (−1)-gyel, a számok átkerülnek a 0 túloldalára: a −2 jobbra kerül a −5-től, tehát −2 > −5!',
  },
  {
    type: 'text',
    body: `Nézzük meg, hogyan tudod **elkerülni** a hibát, ha bizonytalan vagy a negatív osztásban! Vegyük a $7 - 3x \\le 19$ egyenlőtlenséget kétféleképpen:
- **1. út (osztás negatívval + jelfordítás):**
  $$7 - 3x \\le 19 \\quad /-7 \\implies -3x \\le 12 \\quad /:(-3) \\implies \\mathbf{x \\ge -4}$$
- **2. út (vidd át az $x$-et pozitív oldalra!):**
  $$7 - 3x \\le 19 \\quad /+3x \\implies 7 \\le 19 + 3x \\quad /-19 \\implies -12 \\le 3x \\quad /:3 \\implies -4 \\le x \\iff \\mathbf{x \\ge -4}$$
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

  // ── 4. Kettős egyenlőtlenségek és az egész megoldások ────────
  { type: 'section', title: 'Kettős egyenlőtlenségek és az egész megoldások' },
  {
    type: 'definition',
    term: 'Kettős egyenlőtlenség és korlátos intervallum',
    body: `Ha két feltételnek egyszerre kell teljesülnie — például $x$ nagyobb $-2$-nél **és** kisebb vagy egyenlő $4$-nél —, azt egyetlen **kettős egyenlőtlenséggé** vonhatjuk össze:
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
    title: 'Egész megoldások keresése — mire figyelj a kérdésben?',
    body: `A felvételin nagyon gyakran nem az összes valós számot kérdezik, hanem a feltételt kielégítő **egész számokat**. Mindig ellenőrizd a pontos halmazt:
- **Egész megoldások ($x \\in \\mathbb{Z}$):** a negatívak, a $0$ és a pozitívak is! Pl. $-2 < x \\le 3$ esetén: $-1, 0, 1, 2, 3$ (**5 darab**).
- **Pozitív egész megoldások ($x \\in \\mathbb{Z}^+$):** csak $1$-től felfelé ($0$ **nem** pozitív!). A fenti példában: $1, 2, 3$ (**3 darab**).
- **Nemnegatív egész megoldások ($x \\ge 0$, egész):** itt a **$0$ is** beleszámít! ($0, 1, 2, 3$).
- **Legkisebb / legnagyobb egész megoldás:** ha például $x > 3{,}4$, a legkisebb egész megoldás a **$4$**; ha $x < -2{,}1$, a legnagyobb egész megoldás a **$-3$** (vigyázz: a $-2$ nagyobb, mint $-2{,}1$, tehát már kívül esik!).`,
  },
  {
    type: 'text',
    body: `**Különleges esetek (azonosság és ellentmondás):** ahogy az egyenleteknél, itt is előfordulhat, hogy az $x$ kiesik a számolás közben:
- Ha az eredmény **mindig igaz** (pl. $0 \\cdot x < 5 \\iff 0 < 5$, vagy $2 \\ge 2$), akkor **minden valós szám** megoldás ($\\mathbb{R}$).
- Ha az eredmény **hamis** (pl. $0 \\cdot x > 3 \\iff 0 > 3$, vagy $4 < 4$ — szigorú jelnél az egyenlőség nem jó!), akkor **nincs megoldás** (üres halmaz, $\\emptyset$).`,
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

  // ── Összefoglalás ──────────────────────────────────────────
  {
    type: 'summary',
    items: [
      `**Kulcsszavak:** *legalább* $\\to \\ge$, *több mint* $\\to >$, *legfeljebb* $\\to \\le$, *kevesebb mint* $\\to <$.`,
      `**Számegyenes:** $<$ és $>$ esetén **üres karika ($\\circ$)**, $\\le$ és $\\ge$ esetén **teli pötty ($\\bullet$)**; a kisebb számok balra, a nagyobbak jobbra vannak.`,
      `**Negatív szorzás/osztás:** ha egy egyenlőtlenség mindkét oldalát **negatív** számmal szorozzuk vagy osztjuk, a relációjel iránya **megfordul**! (Összeadáskor, kivonáskor és pozitívval való szorzáskor/osztáskor nem változik.)`,
      `**Kettős egyenlőtlenség:** az $a < cx + d \\le b$ alakú feltételben mindhárom részen egyszerre végezzük el ugyanazt a műveletet.`,
      `**Egész megoldások:** figyelj a végpontokra (üres vagy teli?) és arra, hogy *egész*, *pozitív egész* ($1$-től) vagy *nemnegatív egész* ($0$-tól) megoldásokat kérnek-e.`,
      `**Szöveges feladatban** a határszámot mindig kerekítsd a feltétel irányába (maximum $\\to$ lefelé, minimum $\\to$ felfelé), és ellenőrizd a szövegben!`,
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
        feedback: `A $-2$ nem tartozik bele (szigorú $<$), a $2$ viszont igen ($\\le$), tehát az egész megoldások: $-1, 0, 1, 2$ — ez **4 darab**.`,
      },
      {
        question: `Egy füzet $380\\text{ Ft}$-ba kerül. Marci $2500\\text{ Ft}$-ból legfeljebb hány füzetet vehet?`,
        options: ['6 darabot', '7 darabot', '5 darabot'],
        correct: 0,
        feedback: `$380x \\le 2500 \\implies x \\le \\frac{2500}{380} \\approx 6{,}58$. Mivel egész darabot vehet, lefelé kerekítünk: **6 darabot** ($6 \\cdot 380 = 2280\\text{ Ft} \\le 2500\\text{ Ft}$, a 7 már $2660\\text{ Ft}$ lenne).`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Kidolgozott felvételi mintapéldák: alap- és összetett egyenlőtlenségek, negatív együtthatós csapdák, kettős egyenlőtlenségek egész megoldásai, szöveges feladatok és pontozott felvételi példák.`,
  },
];
