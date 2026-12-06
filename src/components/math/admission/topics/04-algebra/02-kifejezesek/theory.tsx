import type { ExamType, LessonBlock } from '../../../types';
import {
  AlgebraTiles,
  DigitPlaceValue,
  DotRectangles,
  ExpressionTranslationCards,
  FruitBaskets,
  LikeTermsGrouping,
  MatchstickRow,
  ShapePerimeterModel,
  SubstitutionFlowBox,
  SubstitutionPitfalls,
  TermAnatomy,
  ValueTable,
  VariableMachine,
} from './figures';

// Szintek (ez az altéma a 6. és a 8. osztályosoknak szól)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_HATODIK = [
  `**A betű jelentése:** a betű (változó) helyére **bármilyen szám** kerülhet; a kifejezés egy szabály, amely minden beírt számhoz egy értéket ad.`,
  `**Változó és együttható:** a $3a$ jelentése $3 \\cdot a$; az $1 \\cdot x$ helyett röviden $x$-et írunk, a $0 \\cdot x$ értéke mindig $0$.`,
  `**Szövegből betűs kifejezés:** *„$a$-nál $5$-tel több”* $\\to a + 5$; *„$x$ kétszerese”* $\\to 2x$; *„$n$ fele”* $\\to \\frac{n}{2}$; *„$b$-ből kivonunk $3$-at”* $\\to b - 3$.`,
  `**Helyettesítési érték:** a betű helyére írd be a megadott számot (negatív számnál tegyél zárójelet!), majd végezd el a műveleteket a műveleti sorrend szerint.`,
  `**Egynemű kifejezések:** csak az azonos betűs tagok vonhatók össze ($3a + 2a = 5a$, $7x - x = 6x$). A különböző betűk ($3a + 2b$) és a számok ($4a + 5$) nem vonhatók össze!`,
  `**Mintázatból kifejezés:** keresd meg, mennyivel nő a darabszám ábráról ábrára, és mi van az elején: négyzetsornál $1 + 3n$ szál. Ellenőrizd az első ábrákon!`,
  `**Kerület betűkkel:** téglalapnál add össze a négy oldalt, majd vond össze az egynemű tagokat (pl. $K = 2(a + b)$ vagy $a + b + a + b$).`,
  `**Ellenőrzés próbaszámmal:** az összevonás előtti és utáni alak minden számra ugyanazt adja. Próbáld ki $2$-vel vagy $3$-mal (az $1$ elrejtheti a hibát)!`,
];

const SUMMARY_NYOLCADIK = [
  `**Rövidített írásmód:** $3a = 3 \\cdot a$, $-x = -1 \\cdot x$, $x \\cdot x = x^2$, és a tényezők sorrendje felcserélhető ($2xy = 2yx$).`,
  `**Helyettesítési csapda:** negatív szám behelyettesítésekor **mindig használj zárójelet**! Különösen hatványozásnál: $(-2)^2 = +4$, míg $-2^2 = -4$.`,
  `**Egynemű vs. különnemű:** két tag csak akkor egynemű, ha betűrésze **minden változójában és azok kitevőjében is** megegyezik! ($3x$ és $3x^2$ **nem** egynemű, de $2xy$ és $-5yx$ **igen**!)`,
  `**Összevonás menete:** rendezd csoportokba az azonos betűrészes tagokat (előjelükkel együtt!), add össze az együtthatóikat, majd írd le csökkenő hatványfok szerint.`,
  `**Számok általános alakja:** páros $2k$, páratlan $2k + 1$, kétjegyű szám $10a + b$ (nem $ab$!). Ezekkel oszthatósági állításokat lehet **minden számra** igazolni.`,
  `**Mintázatok:** állandó növekedésnél a kifejezés „növekmény szorozva $n$-nel, plusz egy igazító szám” alakú (pl. $3n + 1$); ha a növekmény is nő, gondolj téglalapra vagy négyzetre ($n(n + 1)$, $n^2$).`,
  `**Geometriai kifejezések:** összetett alakzatok kerületét és területét úgy írjuk fel, hogy minden hiányzó oldalt előbb kifejezünk a megadott betűkkel, végül összevonjuk.`,
  `**Egyenlőség ellenőrzése:** két kifejezés csak akkor egyenlő, ha **minden** számra ugyanazt adja; egyetlen eltérő érték (ellenpélda) elég ahhoz, hogy kimutasd: nem egyenlők.`,
];

/**
 * 4.2 Betűs kifejezések, helyettesítési érték, összevonás – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const kifejezesekTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: HATODIK,
    body: `Az algebrában számok helyett gyakran **betűket** ($x$, $y$, $a$, $b$, $n$) használunk, ha egy általános szabályt vagy egy még ismeretlen mennyiséget szeretnénk leírni. A 6. osztályos felvételin rendszeresen kérdezik, hogyan írj fel egy szöveges állítást betűkkel, hogyan számold ki egy kifejezés értékét adott számoknál, és hogyan egyszerűsítsd (vond össze) a hosszabb összegzéseket.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin az algebrai kifejezések magabiztos kezelése alapvető eszköz: erre épül a zárójelfelbontás, az egyenletek, az egyenlőtlenségek és a szöveges feladatok megoldása is. Fontos, hogy ne csak a könnyű kifejezésekkel boldogulj, hanem **negatív számokkal, törtekkel és hatványokkal** is hiba nélkül számolj helyettesítési értéket, biztosan megkülönböztesd az egynemű és különnemű tagokat ($3x$ vs. $3x^2$, $2xy$ vs. $5yx$), és fel tudd írni összetett alakzatok kerületét vagy területét betűs alakban.`,
  },

  // ── 0. A változó jelentése ─────────────────────────────────
  { type: 'section', title: 'Mit jelent a betű? A változó' },
  {
    type: 'text',
    body: `Gondolj egy mozijegyre: $1$ jegy $1500$ Ft, $2$ jegy $3000$ Ft, $3$ jegy $4500$ Ft. Ahelyett, hogy minden darabszámra külön leírnánk az árat, elég **egyszer** megmondani a szabályt: *„a darabszám $1500$-szorosa”*. Ha a darabszámot $n$-nel jelöljük, a szabály röviden: $1500n$ forint.

A betűt **változónak** nevezzük, mert az értéke **változhat**: a helyére bármelyik szóba jöhető számot beírhatjuk. A betű tehát nem egy titkos, rögzített szám, hanem egy **üres hely**, amelybe majd számot teszünk.`,
  },
  {
    type: 'figure',
    figure: <VariableMachine />,
    caption: 'A $3n + 1$ kifejezés egy „szabálygép”: minden beírt számhoz kiszámolja a hozzá tartozó értéket.',
  },
  {
    type: 'text',
    body: `**Miért jó betűt használni?** Mert egyetlen rövid kifejezés **végtelen sok** számolást ír le egyszerre. A $3n + 1$ ugyanazt mondja, mint a „$3 \\cdot 1 + 1$, $3 \\cdot 2 + 1$, $3 \\cdot 10 + 1$, …” sorozat, csak sokkal rövidebben. Ezért amit a betűs kifejezéssel kiszámolunk vagy átalakítunk, az **minden** beírt számra igaz lesz.

A betű kétféle szerepben szokott előfordulni:
- **általános szám:** „egy tetszőleges szám kétszerese” $\\to 2n$, itt $n$ tényleg bármi lehet;
- **ismeretlen:** „gondoltam egy számot, a kétszerese $14$” $\\to 2x = 14$, itt csak egy szám jó ($x = 7$). Ezzel a 4.7 egyenletes leckéje foglalkozik.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A betű helyére a 8. osztályban már **negatív szám és tört** is kerülhet. Ha a feladat nem mondja másképp, gondolj arra, hogy a változó bármilyen racionális szám lehet. Néha a helyzet szűkíti a lehetőségeket: darabszám csak természetes szám, életkor nem negatív, tört nevezője nem lehet $0$ (így például az $\\frac{5}{x - 2}$ kifejezésben $x \\neq 2$).`,
  },

  // ── 1. Mi a betűs kifejezés? Jelölések és szorzás elhagyása ─
  { type: 'section', title: 'Mi a betűs kifejezés? Jelölések és szorzás elhagyása' },
  {
    type: 'definition',
    term: 'Algebrai (betűs) kifejezés, változó és együttható',
    body: `**Algebrai kifejezésnek** nevezzük a számokból, betűkből (**változókból**), műveleti jelekből és zárójelekből szabályosan felépített kifejezést (például $3a + 5$ vagy $2x^2 - 4x + 1$).
- Az összeadás- és kivonásjelekkel elválasztott részek a kifejezés **tagjai** (mindig az előttük álló előjellel együtt!).
- Egy betűs tag előtti számot **együtthatónak** nevezzük (pl. a $-4x$ tag együtthatója $-4$, betűrésze $x$).
- A betű nélküli számtagot **konstansnak** (állandó tagnak) hívjuk.`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: (
      <TermAnatomy
        terms={[
          { term: '5a', coef: '5', part: 'a' },
          { term: '−b', coef: '−1', part: 'b' },
          { term: '+7' },
        ]}
      />
    ),
    caption: 'Az $5a - b + 7$ három tagja. A $-b$ együtthatója $-1$, csak nem írjuk ki.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <TermAnatomy />,
    caption: 'A $-4x^2 + x - 7$ három tagja. Az együttható az előjellel együtt értendő, az $x$ együtthatója $+1$.',
  },
  {
    type: 'rule',
    title: 'A szorzásjel elhagyása és a rövidített írásmód',
    body: `Az algebrában a szorzásjelet ($\\cdot$) szám és betű, két különböző betű, illetve szám és zárójel között **szinte mindig elhagyjuk**:
- $3 \\cdot a = 3a$ (mindig a szám áll elöl: ne $a3$-at, hanem $3a$-t írj!)
- $1 \\cdot x = x$, és $-1 \\cdot x = -x$ (az $1$-es együtthatót nem írjuk ki!)
- $0 \\cdot x = 0$ (ha az együttható $0$, a tag eltűnik!)
- $x \\cdot x = x^2$, és $x \\cdot x \\cdot x = x^3$
- $a \\cdot b = ab$ (két különböző betű szorzata)
- $a : 2 = \\frac{a}{2}$ (az osztást az algebrában leggyakrabban törtvonallal jelöljük).

**Vigyázat:** két szám között ($3 \\cdot 5$) SOHA nem hagyjuk el a jelet, mert a $3 \\cdot 5$ nem $35$!`,
  },
  {
    type: 'text',
    body: `**Miért szabad elhagyni a szorzásjelet betű mellett?** Mert a betűs írásban nem keletkezhet félreértés: a $3a$-ról mindenki tudja, hogy nem egy „háromjegyű” szám, hanem $3 \\cdot a$. Két szám között viszont a $35$ már egy létező szám (harmincöt), ezért ott a jelet ki kell írni. Ugyanezért kell **behelyettesítéskor** visszaírni a szorzásjelet: ha $a = 4$, akkor $3a = 3 \\cdot 4 = 12$, nem $34$.`,
  },
  {
    type: 'mistake',
    title: 'Összetéveszti az x + x és az x · x kifejezéseket',
    wrong: `„$x + x = x^2$” és „$a \\cdot a = 2a$”`,
    why: `Az összeadásnál két darab $x$-et adunk össze, a szorzásnál viszont $x$-et szorozzuk önmagával. Próbáld ki $x = 3$-mal: $3 + 3 = 6 = 2 \\cdot 3$, míg $3 \\cdot 3 = 9 = 3^2$!`,
    right: `$x + x = 2x$ (összeadás $\\to$ kétszeres), és $x \\cdot x = x^2$ (szorzás $\\to$ négyzet).`,
  },

  // ── 2. Szövegből betűs kifejezés felírása ──────────────────
  { type: 'section', title: 'Szövegből betűs kifejezés felírása' },
  {
    type: 'text',
    body: `A szöveges feladatoknál az első és legfontosabb lépés, hogy a magyar mondatot **lefordítsuk a matematika nyelvére**. Mindig figyelj arra, melyik műveletet kell először elvégezni, és milyen sorrendben állnak a tagok (kivonásnál és osztásnál a sorrend számít!).`,
  },
  {
    type: 'figure',
    figure: <ExpressionTranslationCards />,
    caption: 'A leggyakoribb magyar szövegfordulatok és pontos betűs megfelelőik.',
  },
  {
    type: 'rule',
    title: 'Fontos szövegfordulatok és sorozatok',
    body: `| Szöveges megfogalmazás | Betűs kifejezés | Megjegyzés |
|---|---|---|
| $a$-nál $7$-tel nagyobb (több) | $a + 7$ | összeadásnál a sorrend mindegy |
| $a$-nál $7$-tel kisebb (kevesebb) | $a - 7$ | itt a sorrend kötött! |
| $b$-ből kivonunk $a$-t | $b - a$ | nem $a - b$! |
| $x$ és $y$ összegének a kétszerese | $2(x + y)$ | előbb az összeg $\\to$ kell zárójel! |
| $x$ kétszeresénél $3$-mal több | $2x + 3$ | előbb a szorzás, utána $+3$ |
| Három egymást követő egész szám | $n,\\; n+1,\\; n+2$ | különbségük $1$ |
| Három egymást követő páros (vagy páratlan) szám | $n,\\; n+2,\\; n+4$ | különbségük $2$! |`,
  },
  {
    type: 'text',
    body: `**Miért kell zárójel a $2(x + y)$-ban?** Mert a szöveg szerint **előbb** az összeget kell kiszámolni, és csak utána duplázni. Zárójel nélkül a $2x + y$ a műveleti sorrend miatt csak az $x$-et szorozná. Próbáld ki $x = 3$, $y = 4$ esetén: az összeg kétszerese $2 \\cdot (3 + 4) = 14$, míg $2 \\cdot 3 + 4 = 10$. A szöveg utolsó művelete („…kétszerese”) a kifejezés **utolsó** művelete lesz, ezért ami előtte történik, azt zárójelbe tesszük.`,
  },
  {
    type: 'rule',
    title: 'Visszafelé: betűs kifejezésből szöveg',
    body: `A fordítás a másik irányba is megy: a felvételin gyakran egy kifejezéshez kell a megfelelő mondatot kiválasztani. Olvasd a kifejezést **az utolsó művelettől** kezdve!

| Betűs kifejezés | Utolsó művelet | Szöveges megfogalmazás |
|---|---|---|
| $3x - 5$ | kivonás | $x$ háromszorosánál $5$-tel kisebb szám |
| $3(x - 5)$ | szorzás | $x$-nél $5$-tel kisebb szám háromszorosa |
| $\\frac{a}{2} + 4$ | összeadás | $a$ felénél $4$-gyel nagyobb szám |
| $\\frac{a + 4}{2}$ | osztás | $a$ és $4$ összegének a fele |
| $n + (n + 1)$ | összeadás | két szomszédos egész szám összege |`,
  },


  // ── 3. Mintázatból betűs kifejezés ─────────────────────────
  { type: 'section', title: 'Mintázatból betűs kifejezés' },
  {
    type: 'text',
    body: `A felvételin kedvelt feladat: egy ábrasorozat (gyufaszálak, pöttyök, csempék) első néhány tagját látod, és meg kell mondani, hány darab kell a **10.**, a **100.** vagy általában az **$n$-edik** ábrához. Ilyenkor a betűs kifejezés a sorozat „receptje”.`,
  },
  {
    type: 'figure',
    figure: <MatchstickRow note="4, 7, 10, … szál: az első piros szál után minden négyzet 3 új szálat kap → 1 + 3n" />,
    caption: 'Négyzetek sora gyufaszálakból. A színek mutatják, melyik szál melyik új négyzethez tartozik.',
  },
  {
    type: 'rule',
    title: 'Mintázatból kifejezés három lépésben',
    body: `- **Számold meg** az első $3$–$4$ ábra darabszámát, és írd táblázatba: $4,\\ 7,\\ 10,\\ 13, \\ldots$
- **Keresd a növekedést:** ábráról ábrára mennyivel több darab kell? Itt mindig $3$-mal, ezért a kifejezésben $3n$ szerepel.
- **Igazítsd az elejéhez:** az $n = 1$ helyen $3 \\cdot 1 = 3$ lenne, de $4$ kell, tehát még $+1$: a kifejezés $3n + 1$. Végül **ellenőrizd** egy másik ábrán: $n = 3$ esetén $3 \\cdot 3 + 1 = 10$ ✓.`,
  },
  {
    type: 'text',
    body: `**Miért éppen $3n + 1$?** Nézd a színeket az ábrán! A bal szélső piros szálat egyszer rakjuk le. Utána minden új négyzethez pontosan $3$ szál kell (felső, alsó és jobb oldali), mert a bal oldala már megvan: az előző négyzet jobb oldala. $n$ négyzethez tehát $n$-szer $3$ szál és még az az $1$ piros: $1 + 3n$. Ezért **nem** $4n$: a szomszédos négyzetek közös oldalát nem rakjuk le kétszer.`,
  },
  {
    type: 'mistake',
    title: 'Minden négyzetet 4 szállal számol',
    levels: HATODIK,
    wrong: `„Egy négyzethez $4$ szál kell, ezért $n$ négyzethez $4n$ szál.”`,
    why: `A sorban a szomszédos négyzetek **közös** oldala csak egy szál. A $4n$ minden közös oldalt kétszer számol. Próbáld ki: $2$ négyzethez $7$ szál kell, de $4 \\cdot 2 = 8$ jönne ki.`,
    right: `$n$ négyzethez $3n + 1$ szál kell. Ellenőrzés: $n = 2$ esetén $3 \\cdot 2 + 1 = 7$ ✓.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Ha a növekmény nem állandó.** Előfordul, hogy a darabszámok így nőnek: $2,\\ 6,\\ 12,\\ 20, \\ldots$ (a különbségek $4,\\ 6,\\ 8$). Ilyenkor nem $an + b$ alakú a kifejezés. Gyakran segít, ha az ábrát **téglalapnak** látod: az $n$-edik ábrán $n$ sor és $n + 1$ oszlop pötty van, így a darabszám $n(n + 1) = n^2 + n$. Ellenőrzés: $n = 3$ esetén $3 \\cdot 4 = 12$ ✓.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <DotRectangles showCounts />,
    caption: 'Az $n$-edik ábra $n$ sorból és $n + 1$ oszlopból áll, ezért $n(n + 1)$ pötty van rajta.',
  },

  // ── 4. Számok általános alakja (8. o.) ─────────────────────
  { type: 'section', title: 'Számok általános alakja: páros, páratlan, kétjegyű', levels: NYOLCADIK },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**8. osztályos különlegességek (helyiérték és oszthatóság betűkkel):**
- **Páros szám** általános alakja ($k$ egész számra): $2k$.
- **Páratlan szám** általános alakja: $2k + 1$ (vagy $2k - 1$).
- **Kétjegyű szám** felírása a $t$ tízesek és az $e$ egyesek számjegyével: **$10t + e$** (nem $te$, mert a $te$ szorzatot jelent!). Ha felcseréljük a számjegyeket, az új szám értéke $10e + t$.
- **Hárommal osztva $2$-t ad maradékul:** $3k + 2$.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <DigitPlaceValue />,
    caption: 'A tízesek számjegyét $10$-zel kell szorozni, ezért a kétjegyű szám értéke $10a + b$, a fordítottjáé $10b + a$.',
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Miért $10a + b$?** A tízes helyiértéken álló számjegy annyi **tízest** jelent, amennyi az értéke: a $47$-ben a $4$ valójában $40 = 10 \\cdot 4$. A számjegyek tehát nem egymás mellé „ragadnak”, hanem a helyiértékükkel szorozva összeadódnak. Ezzel a felírással egy állítást **minden** kétjegyű számra egyszerre be lehet bizonyítani. Például egy szám és a fordítottja összege $(10a + b) + (10b + a) = 11a + 11b = 11(a + b)$, ezért mindig osztható $11$-gyel. Próba: $47 + 74 = 121 = 11 \\cdot 11$ ✓.`,
  },


  // ── 3. Helyettesítési érték kiszámítása ────────────────────
  { type: 'section', title: 'Helyettesítési érték kiszámítása' },
  {
    type: 'definition',
    term: 'Helyettesítési érték',
    body: `Egy algebrai kifejezés **helyettesítési értékét** úgy kapjuk meg, hogy a kifejezés minden betűje helyére beírjuk a megadott számot, elvégezzük a kijelölt műveleteket, és egyetlen számértéket kapunk.`,
  },
  {
    type: 'rule',
    title: 'A biztonságos behelyettesítés 3 lépése',
    levels: HATODIK,
    body: `1. **Írd ki a rejtett szorzásjeleket!** Például $5a - 2b$ jelentése $5 \\cdot a - 2 \\cdot b$.
2. **Tedd a behelyettesített számot zárójelbe** (különösen, ha negatív számot vagy törtet írsz be)! Például $a = -3$ esetén $5 \\cdot (-3)$.
3. **Tartsd be a műveleti sorrendet:** először a zárójel, aztán a hatványozás, majd a szorzás/osztás, végül az összeadás/kivonás!`,
  },
  {
    type: 'rule',
    title: 'Helyettesítés negatív számokkal, törtekkel és hatványokkal',
    levels: NYOLCADIK,
    body: `A 8. osztályban a helyettesítési feladatok kedvenc csapdája a **negatív szám hatványozása** és a **törtek behelyettesítése**:
1. **Mindig csinálj „üres zárójeles sablont”** a betűk helyére, mielőtt beírod a számot:
   $3x^2 - 4x + 1 \\longrightarrow 3 \\cdot (\\;\\;)^2 - 4 \\cdot (\\;\\;) + 1$.
2. **Ügyelj a zárójelre a négyzetnél:** ha $x = -2$, akkor $x^2 = (-2)^2 = (-2)\\cdot(-2) = +4$, míg $-x^2 = -(-2)^2 = -4$!
3. **Kivonás és negatív szám találkozása:** ha $-4x$-be $x = -2$-t írunk, akkor $-4 \\cdot (-2) = +8$.
4. **Törtes kifejezésnél** először a számlálót és a nevezőt külön számold ki (a hosszú törtvonal olyan, mint egy zárójel!).`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <SubstitutionFlowBox />,
    caption: 'A zárójeles sablon megvéd az előjelhibáktól: a (−2)² mindig +4, a −4·(−2) pedig +8.',
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: (
      <SubstitutionFlowBox
        title="Helyettesítés lépésről lépésre (a = 4, b = 3)"
        inputLabel="a = 4, b = 3"
        templateLabel="5 · (   ) − 2 · (   ) + 1"
        substitutedLabel="5 · (4) − 2 · (3) + 1"
        breakdownLabel="20 − 6 + 1"
        resultLabel="15"
        warningNote="Először a szorzásokat végezd el, utána vonj ki és adj össze!"
      />
    ),
    caption: 'A rejtett szorzásjelek kiírása és a műveleti sorrend betartása biztosítja a jó eredményt.',
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `**Miért kell kiírni a szorzásjelet és a zárójelet?** A betű egy **egész számot helyettesít**, ezért a beírt szám úgy viselkedik, mintha zárójelben lenne: mindent, ami a betűvel történt volna, most vele kell elvégezni. Ha $a = 2$, akkor $3(a + 1)$-ben az egész $(2 + 1)$ összeget szorozzuk $3$-mal. Ha pedig $a = 3$, akkor $a^2 = a \\cdot a = 3 \\cdot 3$, és nem $3 \\cdot 2$. Az alábbi ábrán a leggyakoribb elírásokat látod.`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: (
      <SubstitutionPitfalls
        title="Behelyettesítés: írd ki, amit a betű elrejt!"
        wrongLabel="✗ Gyakori hiba"
        rows={[
          { task: '5a, ha a = 4', wrong: '5a = 54', right: '5 · 4 = 20' },
          { task: 'a², ha a = 3', wrong: '3 · 2 = 6', right: '3 · 3 = 9' },
          { task: '3(a + 1), ha a = 2', wrong: '3 · 2 + 1 = 7', right: '3 · (2 + 1) = 9' },
        ]}
      />
    ),
    caption: 'Bal oldalt a feladat, középen a gyakori hiba, jobb oldalt a helyes számolás.',
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Miért kell zárójel negatív szám behelyettesítésekor?** A betű a **teljes** számot jelenti, előjelével együtt. Ha $x = -3$, akkor $x^2$ azt jelenti, hogy „az $x$ szám szorozva önmagával”, vagyis $(-3) \\cdot (-3) = 9$. Zárójel nélkül a $-3^2$ már mást jelent: a hatványozás erősebb művelet, mint az előjel, ezért ez $-(3 \\cdot 3) = -9$. Ugyanígy a kivonásjel és a negatív előjel sem „olvadhat össze”: $5 - x$ értéke $x = -2$-nél $5 - (-2) = 7$. A zárójel tehát nem díszítés, hanem azt őrzi meg, hogy **a szám egészét** írtuk be a betű helyére.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <SubstitutionPitfalls />,
    caption: 'Zárójel nélkül a mínuszjel „elszakad” a számtól, és más műveletet jelent.',
  },
  {
    type: 'mistake',
    title: 'A (−2)² és a −2² összekeverése',
    levels: NYOLCADIK,
    wrong: `„Ha $x = -2$, akkor $x^2 = -2^2 = -4$.”`,
    why: `Az $x^2$ jelentése $x \\cdot x$. Ha $x = -2$, akkor $(-2) \\cdot (-2) = +4$! A $-2^2$ írásmód ezzel szemben a $-(2^2) = -4$-et jelenti, mert a hatványozás erősebb az előjelnél.`,
    right: `Mindig zárójellel helyettesíts: $x^2 = (-2)^2 = 4$.`,
  },

  // ── 4. Egynemű kifejezések és összevonás ──────────────────
  { type: 'section', title: 'Egynemű kifejezések és összevonás' },
  {
    type: 'definition',
    term: 'Egynemű kifejezések',
    body: `Két tagot akkor nevezünk **egyneműnek**, ha betűrészük **pontosan megegyezik** (vagyis ugyanazok a betűk szerepelnek bennük, pontosan ugyanazokon a hatványkitevőkön). Csak az együtthatóik (az előttük álló számok) különbözhetnek.
- Egyneműek például: $3a$ és $-7a$; vagy $4x^2$ és $x^2$; vagy $2xy$ és $-5yx$ (mert $xy = yx$!).
- **Különneműek** például: $3a$ és $3b$; valamint $3x$ és $3x^2$ (mert az egyikben $x^1$, a másikban $x^2$ van!); valamint $4x$ és $4$.`,
  },
  {
    type: 'rule',
    title: 'Az összevonás szabálya',
    body: `**Összevonni** csak az **egynemű tagokat** szabad!
1. Keresd meg (vagy húzd alá különböző színekkel / jelekkel) az egynemű tagokat **az előttük álló előjellel együtt**.
2. Add össze (vagy vond ki) az együtthatóikat, a betűrész pedig **változatlanul marad**!
   - $3a + 2a = (3 + 2)a = 5a$
   - $7x - x = (7 - 1)x = 6x$ *(vigyázz: a $-x$ együtthatója $-1$, nem tűnik el a betű!)*
   - $4a - 4a = 0 \\cdot a = 0$
3. A különnemű tagok között **megmarad** az összeadás vagy kivonás jele, pl. $3a + 2b$ nem vonható tovább össze!`,
  },
  {
    type: 'text',
    body: `**Miért csak az egynemű tagok vonhatók össze?** A $3a$ azt jelenti: $3$ darab $a$. Ha ehhez még $2$ darab $a$-t adunk, az $a + a + a + a + a$, vagyis $5$ darab $a$: $3a + 2a = (3 + 2)a = 5a$. Az együtthatókat azért adhatjuk össze, mert **ugyanazt a dolgot számoljuk**. A $3a + 2b$ viszont $3$ darab $a$ és $2$ darab $b$. Ezek különböző dolgok, a darabszámuk összeadása ($5$) semmit sem mondana: ha $a = 10$ és $b = 1$, akkor $3a + 2b = 32$, de $5a = 50$ és $5b = 5$ is más.`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: <FruitBaskets />,
    caption: 'Az almákat az almákkal, a körtéket a körtékkel számoljuk össze: $(3a + 2b) + (2a + b) = 5a + 3b$.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <AlgebraTiles />,
    caption: 'Területmodell: az $x$ csík és az $x^2$ négyzet más alakú darab, ezért a $3x + 2x^2$ nem lesz „5 valami”.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <LikeTermsGrouping />,
    caption: 'Az egynemű csempéket külön-külön vonjuk össze, a különneműek megmaradnak egymás mellett.',
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: (
      <LikeTermsGrouping
        title="Összevonás két változóval és számmal"
        sourceExpr="4a + 3b − a + 2b + 5"
        groups={[
          { groupTitle: 'a-s tagok', terms: ['+4a', '−a'], sumLabel: '3a', tone: 'purple' },
          { groupTitle: 'b-s tagok', terms: ['+3b', '+2b'], sumLabel: '+5b', tone: 'indigo' },
          { groupTitle: 'Számok', terms: ['+5'], sumLabel: '+5', tone: 'emerald' },
        ]}
        resultExpr="3a + 5b + 5"
      />
    ),
    caption: 'Az a-s, a b-s és a betű nélküli tagok külön csoportba kerülnek, a végeredményben nem olvadnak össze.',
  },
  {
    type: 'mistake',
    title: 'Különböző betűket vagy kitevőket összevon',
    wrong: `„$3a + 2b = 5ab$” és „$2x + 3x^2 = 5x^3$”`,
    why: `A $3a$ és a $2b$ olyan, mint $3$ alma és $2$ banán: nem lesz belőle $5$ almabanán! Ugyanígy a $2x$ ($2$ darab szakasz) és a $3x^2$ ($3$ darab négyzet) sem azonos fajta mennyiség, mert a kitevőjük eltér.`,
    right: `Sem a $3a + 2b$, sem a $2x + 3x^2$ nem vonható össze tovább, úgy hagyjuk őket, ahogy vannak.`,
  },

  // ── 6. Egyenlő-e két kifejezés? ────────────────────────────
  { type: 'section', title: 'Egyenlő-e két kifejezés? Ellenőrzés behelyettesítéssel' },
  {
    type: 'text',
    body: `Két betűs kifejezést akkor nevezünk **egyenlőnek**, ha a betű helyére **bármilyen** számot írva ugyanazt az értéket adják. Az összevonás ilyen átalakítás: a $3a + 2a$ és az $5a$ minden $a$-ra ugyanannyi. Ezt ki is próbálhatod: készíts kis **értéktáblázatot** néhány számmal!`,
  },
  {
    type: 'figure',
    figure: <ValueTable />,
    caption: 'A $3a + 2a$ és az $5a$ minden próbaszámra egyezik; az $5a^2$ már $a = 2$-nél eltér.',
  },
  {
    type: 'rule',
    title: 'Ellenőrzés próbaszámmal',
    body: `- Válassz egy **egyszerű, de nem túl egyszerű** számot ($2$, $3$, a 8. osztályban akár $-1$ is). A $0$ és az $1$ elrejtheti a hibát, mert $1^2 = 1$ és $0 \\cdot x = 0$.
- Számold ki az **eredeti** és az **átalakított** kifejezés értékét is.
- Ha a két érték **eltér**, biztosan hibáztál. Ha **egyezik**, valószínűleg jó, de ez még nem bizonyítás.`,
  },
  {
    type: 'text',
    body: `**Miért elég egy ellenpélda, de miért nem elég egy egyezés?** Az egyenlőség azt állítja, hogy a két kifejezés **minden** számra ugyanannyi. Ha akár egyetlen számra eltérnek, az állítás biztosan hamis. Egy egyező szám viszont lehet szerencsés véletlen: az $5a$ és az $5a^2$ az $a = 1$-nél egyaránt $5$, mégsem egyenlők. Ezért a próba **hibakeresésre** kiváló, a helyességet pedig maguk az összevonási szabályok garantálják.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `Két változónál mindkét betűnek adj **különböző** próbaértéket (pl. $x = 2$, $y = 3$). Ha $x = y$ lenne, a $3xy$ és a $3x^2$ is ugyanannyit adna, így egy rossz összevonás észrevétlen maradhatna.`,
  },

  // ── 5. Geometriai kifejezések: kerület és terület betűkkel ─
  { type: 'section', title: 'Geometriai kifejezések: kerület és terület betűkkel' },
  {
    type: 'text',
    body: `A felvételin gyakran kapcsolják össze a betűs kifejezéseket a geometriával: egy téglalap, négyzet vagy L-alakú síkidom oldalhosszait betűs kifejezésekkel adják meg, és a **kerületet** vagy a **területet** kell minél egyszerűbb (összevont) alakban felírni.`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: (
      <ShapePerimeterModel
        mode="rectangle"
        topLabel="a + 3"
        sideLabel="a"
        caption="Téglalap kerülete: (a + 3) + a + (a + 3) + a = 4a + 6"
      />
    ),
    caption: 'A téglalap kerületéhez összeadjuk a négy oldal hosszát, majd összevonjuk az egynemű tagokat.',
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `**Miért ugyanaz a többféle felírás?** A kerületet kétféleképpen is számolhatod: mind a négy oldalt összeadod, $(a + 3) + a + (a + 3) + a = 4a + 6$, vagy egy hosszabb és egy rövidebb oldalt veszel kétszer, $2 \\cdot (a + 3 + a) = 2 \\cdot (2a + 3) = 4a + 6$. Mindkettő ugyanazt a négy szakaszt adja össze, csak más sorrendben, ezért az eredmény is ugyanaz. Ellenőrzés $a = 7$-tel: $4 \\cdot 7 + 6 = 34$, és $2 \\cdot (10 + 7) = 34$ ✓.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <ShapePerimeterModel
        mode="l-shape"
        topLabel="2x + 1"
        sideLabel="x + 3"
        notchTopLabel="x"
        notchSideLabel="x + 1"
        caption="Összetett síkidomnál előbb írd fel a hiányzó (?) oldalakat is!"
      />
    ),
    caption: 'L-alakú síkidomnál a szemközti oldalak összegéből kapjuk meg a hiányzó belső élek hosszát.',
  },
  {
    type: 'tip',
    title: 'L-alakú síkidom kerülete gyorsan',
    levels: NYOLCADIK,
    body: `Egy L-alakú (lépcsős, derékszögű) síkidom kerülete **mindig pontosan ugyanannyi**, mint az őt befoglaló teljes téglalap kerülete, mert a „behorpadó” élek hossza együtt pontosan kiegészíti a téglalap oldalait! Területnél viszont bontsd fel két téglalapra (vagy vond ki a kivágott részt a nagy téglalapból).`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Miért egyezik az L-alak kerülete a befoglaló téglalapéval?** Képzeld el, hogy a kivágott sarok két belső élét kifelé toljuk. A belső **vízszintes** él a felső szakasz folytatásába kerül, és együtt kiadják a teljes alsó élt. A belső **függőleges** él a jobb oldali alsó él fölé csúszik, és együtt kiadják a teljes bal oldalt. A kerülethez tehát ugyanazok a hosszak adódnak össze, mint a teljes téglalapnál. A **területnél** ez nem igaz: a kivágott sarok területe valóban hiányzik.`,
  },

  // ── Összefoglaló és önellenőrzés ──────────────────────────
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },
  {
    type: 'check',
    questions: [
      {
        question: `Hogyan írjuk röviden a $4 \\cdot a + 1 \\cdot b - 0 \\cdot c$ kifejezést?`,
        options: [`$4a + b$`, `$4a + 1b - 0c$`, `$4a + b - c$`],
        correct: 0,
        feedback: `A szorzásjel elhagyható, az $1$-es együtthatót nem írjuk ki ($1 \\cdot b = b$), a $0 \\cdot c$ pedig $0$, ezért eltűnik.`,
      },
      {
        question: `Melyik betűs kifejezés jelenti ezt: *„a $b$ szám kétszeresénél $5$-tel kevesebb”*?`,
        options: [`$2(b - 5)$`, `$2b - 5$`, `$5 - 2b$`],
        correct: 1,
        feedback: `Először a $b$ kétszerese: $2b$, majd ennél $5$-tel kevesebb: $2b - 5$.`,
      },
      {
        question: `Mennyi a $3a + 2b - a + 5b$ kifejezés összevont alakja?`,
        options: [`$9ab$`, `$2a + 7b$`, `$3a + 7b$`],
        correct: 1,
        feedback: `Az $a$-s tagok: $3a - a = 2a$. A $b$-s tagok: $2b + 5b = 7b$. Ezek különneműek, tehát a válasz $2a + 7b$.`,
      },
      {
        question: `Mennyi az $x = 3$ helyettesítési értéke a $2x^2 - 4$ kifejezésben?`,
        levels: HATODIK,
        options: [`$14$`, `$32$`, `$2$`],
        correct: 0,
        feedback: `Először a hatványozás: $3^2 = 9$, utána a szorzás: $2 \\cdot 9 = 18$, végül $18 - 4 = 14$.`,
      },
      {
        question: `Mennyi az $x = -2$ helyettesítési értéke a $2x^2 - 3x + 1$ kifejezésben?`,
        levels: NYOLCADIK,
        options: [`$-1$`, `$15$`, `$3$`],
        correct: 1,
        feedback: `$2 \\cdot (-2)^2 - 3 \\cdot (-2) + 1 = 2 \\cdot 4 + 6 + 1 = 8 + 6 + 1 = 15$.`,
      },
      {
        question: `Melyik tag **egynemű** a $-5x^2y$ taggal?`,
        levels: NYOLCADIK,
        options: [`$5xy^2$`, `$3yx^2$`, `$-5x^2$`],
        correct: 1,
        feedback: `A $3yx^2$ ugyanaz a betűrész, mint az $x^2y$, hiszen a szorzás felcserélhető ($yx^2 = x^2y$). Az $5xy^2$-ben viszont $y$ van négyzeten, nem $x$!`,
      },
      {
        question: `Gyufaszálakból négyzetek sorát rakjuk ki ($1$ négyzet: $4$ szál, $2$ négyzet: $7$ szál, $3$ négyzet: $10$ szál). Hány szál kell $20$ négyzethez?`,
        levels: HATODIK,
        options: [`$80$`, `$61$`, `$60$`],
        correct: 1,
        feedback: `$n$ négyzethez $3n + 1$ szál kell (az első szál után minden négyzet $3$ újat kap): $3 \\cdot 20 + 1 = 61$. A $80$ minden közös oldalt kétszer számolna.`,
      },
      {
        question: `Melyik kifejezés jelenti egy kétjegyű szám értékét, ha a tízesek számjegye $a$, az egyeseké $b$?`,
        levels: NYOLCADIK,
        options: [`$ab$`, `$a + b$`, `$10a + b$`],
        correct: 2,
        feedback: `A tízes helyiértéken álló számjegy annyi tízest ér: $a$ tízes és $b$ egyes, összesen $10a + b$. Az $ab$ szorzatot jelentene ($4 \\cdot 7 = 28$, nem $47$).`,
      },
      {
        question: `Bence szerint $2x + 3x = 5x^2$. Melyik próbaszám leplezi le, hogy téved?`,
        options: [`$x = 2$`, `$x = 0$`, `$x = 1$`],
        correct: 0,
        feedback: `$x = 2$ esetén $2 \\cdot 2 + 3 \\cdot 2 = 10$, de $5 \\cdot 2^2 = 20$, tehát nem egyenlők. Az $x = 1$ ($5 = 5$) és az $x = 0$ ($0 = 0$) véletlenül egyezést mutat. A helyes összevonás: $5x$.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Nézd meg a kidolgozott példákat a könnyű behelyettesítéstől a trükkös felvételi feladatokig, tipikus hibákkal és pontozott mintamegoldásokkal!`,
  },
];
