import type { LessonBlock } from '../../../types';
import {
  AreaModelDistributive,
  AreaModelTwoWays,
  DistributiveArrows,
  EqualShareBar,
  FactoringBridge,
  GcfChoices,
  GroupBoxes,
  NestedBracketLayers,
  SubstitutionCheckTable,
} from './figures';

/**
 * 4.3 Zárójelfelbontás és kiemelés – ELMÉLET (Tananyag fül, csak 8. osztályosoknak: '9-osztaly').
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const zarojelTheory: LessonBlock[] = [
  {
    type: 'text',
    body: `Az előző leckében (4.2) megtanultad, hogyan vonjuk össze az egynemű kifejezéseket. A 8. osztályos felvételin azonban a kifejezések és egyenletek szinte mindig **zárójelekkel** érkeznek, például $3(2x - 5) - (x - 4)$ formában. Amíg a zárójelek zárva vannak, a különböző helyen álló $x$-es és számtagokat **nem tudod összevonni**!

Ebben a leckében két egymással ellentétes, kulcsfontosságú műveletet sajátítasz el:
- a **zárójelfelbontást** (amikor szorzatból összeget/különbséget csinálunk, hogy összevonhassunk vagy egyenletet oldhassunk meg), és
- a **kiemelést** (amikor összegből/különbségből szorzatot képezünk, hogy törteket egyszerűsítsünk, ügyesen fejben számoljunk vagy oszthatóságot igazoljunk).

A felvételin elsősorban **számmal** szorzott zárójelek ($-2(x - 1)$), **számok kiemelése** ($12x + 18 = 6(2x + 3)$) és **számmal** osztott törtek ($\\frac{6x + 9}{3}$) fordulnak elő. A „Kitekintés” jelű részek ($x^2$-es kiemelés, betűs nevező, két zárójel szorzata) ezen túlmutatnak: a középiskolában jönnek elő, a felvételihez nem kötelezők.`,
  },

  // ── 0. Mit jelent a zárójelfelbontás és a kiemelés? ────────
  { type: 'section', title: 'Mit jelent a zárójelfelbontás és a kiemelés?' },
  {
    type: 'text',
    body: `A $3(x + 2)$ azt jelenti: **háromszor** veszem az $(x + 2)$-t. Képzelj el $3$ egyforma csomagot, mindegyikben $x$ darab ceruza és még $2$ radír. Összesen $3$-szor $x$ ceruza és $3$-szor $2$ radír van:
$$
3(x + 2) = (x + 2) + (x + 2) + (x + 2) = 3x + 6
$$`,
  },
  {
    type: 'figure',
    figure: <GroupBoxes />,
    caption: 'Szorzás zárójellel = ugyanannak a csomagnak az ismételt összeadása. Minden csomagban ott van az x és a 2 is.',
  },
  {
    type: 'text',
    body: `**Miért működik?** A szorzás ismételt összeadás, az összeadásnál pedig a tagok tetszőleges sorrendben összeszedhetők. Ezért a $3$ darab $x$-et külön, a $3$ darab $2$-t külön összegezhetjük. Ez a **disztributivitás**: a szorzó „szétosztódik” a zárójel minden tagjára.

Ugyanezt egy téglalapon is látod. A $4$ magas, $(x + 3)$ széles téglalap területét kétféleképpen olvashatod le:
- az **oldalakból**: $4 \\cdot (x + 3)$, ez a **szorzat (zárójeles) alak**;
- a **két részből**: $4x + 12$, ez az **összeg alak**.

Ugyanaz a terület, tehát a két alak egyenlő. Ha a szorzatból indulsz és az összeget írod fel, az a **zárójelfelbontás**. Ha az összegből indulsz és visszakeresed a téglalap oldalait, az a **kiemelés**.`,
  },
  {
    type: 'figure',
    figure: <AreaModelTwoWays />,
    caption: 'Egy téglalap, két olvasat: balról jobbra felbontunk, jobbról balra kiemelünk. A közös magasság (4) a kiemelt tényező.',
  },

  // ── 1. Előjelek és a zárójelfelbontás alapszabálya ─────────
  { type: 'section', title: 'Előjelek és a zárójelfelbontás alapszabálya' },
  {
    type: 'definition',
    term: 'Előjel a zárójel előtt',
    body: `Ha egy zárójel előtt **csak előjel** áll (szám szorzó nélkül), akkor valójában $+1$-gyel vagy $-1$-gyel szorzunk:
- **Plusz előjel ($+$) a zárójel előtt:** a zárójel egyszerűen elhagyható, a belső tagok előjele **változatlan marad**:
  $$
  +(a + b) = a + b \\qquad +(a - b) = a - b
  $$
- **Mínusz előjel ($-$) a zárójel előtt:** a zárójel elhagyásakor **minden belső tag előjele az ellentettjére vált** ($+$ helyett $-$, $-$ helyett $+$):
  $$
  -(a + b) = -a - b \\qquad -(a - b) = -a + b
  $$`,
  },
  {
    type: 'rule',
    title: 'Mit jelent a tag saját előjele?',
    body: `Mindig a tag **előtt álló** előjel tartozik a taghoz! A $-(3x - 5 + 2y)$ kifejezésben a zárójelen belül három tag van: $+3x$, $-5$ és $+2y$.
A mínusz előjel mindháromnak megfordítja az előjelét:
$$
-(3x - 5 + 2y) = -3x + 5 - 2y
$$
**Fontos:** ha az első tag előtt nincs kiírva előjel a zárójelen belül (pl. $3x$), akkor az pozitív ($+3x$), ezért a zárójel felbontása után $-3x$ lesz belőle!`,
  },
  {
    type: 'text',
    body: `**Miért fordul meg minden előjel a mínusz előtt?** Két magyarázat is van, és ugyanoda vezetnek.
- **Szorzás $-1$-gyel:** a $-(3x - 5)$ valójában $(-1) \\cdot (3x - 5)$. A $-1$ szorzó minden tagra szétosztódik: $(-1) \\cdot 3x = -3x$ és $(-1) \\cdot (-5) = +5$.
- **Elvétel számokkal:** a $10 - (7 - 3)$ azt jelenti, hogy a $10$-ből elveszünk $4$-et, az eredmény $6$. Ha zárójel nélkül írjuk, a $7$-et elvesszük: $10 - 7 = 3$. Ezzel viszont $3$-mal **többet** vettünk el a kelleténél, ezért a $3$-at **vissza kell adni**: $10 - 7 + 3 = 6$. ✓

Ezért a kivont zárójelben a kivont tag ($-3$) a felbontás után **hozzáadott** tag ($+3$) lesz.`,
  },
  {
    type: 'figure',
    figure: (
      <DistributiveArrows
        multiplier="−1"
        term1="3x"
        term2="− 5"
        result1="−3x"
        result2="+ 5"
        signNote1="− · + = −"
        signNote2="− · − = +"
      />
    ),
    caption: 'A zárójel előtti mínusz egy −1-es szorzó: mindkét tagot eléri, ezért mindkét előjel megfordul.',
  },
  {
    type: 'mistake',
    title: 'Csak az első tag előjelének megfordítása',
    wrong: `„$7x - (2x - 5) = 7x - 2x - 5 = 5x - 5$”`,
    why: `A zárójel előtti mínuszjel az **egész zárójelre** vonatkozik, nem csak az első tagra ($2x$-re)! A $-5$ előjele lemaradt a megfordításból.`,
    right: `Mindkét tag előjele megfordul: $7x - (2x - 5) = 7x - 2x + 5 = 5x + 5$.`,
  },

  // ── 2. Szorzás zárójellel (disztributivitás) ───────────────
  { type: 'section', title: 'Szorzás zárójellel (disztributivitás)' },
  {
    type: 'rule',
    title: 'A szorzás disztributív tulajdonsága',
    body: `Ha egy zárójeles összeget vagy különbséget egy számmal vagy betűs kifejezéssel szorzunk, akkor a **zárójel minden egyes tagját** külön-külön meg kell szorozni a zárójel előtti tényezővel:
$$
c \\cdot (a + b) = c \\cdot a + c \\cdot b \\qquad c \\cdot (a - b) = c \\cdot a - c \\cdot b
$$
Ugyanez igaz akkor is, ha a szorzó a zárójel **jobb oldalán** áll: $(a + b) \\cdot c = ac + bc$.`,
  },
  {
    type: 'text',
    body: `**Miért kell minden tagot megszorozni?** Nézd meg az alábbi téglalapot: a teljes területhez **mindkét** rész-téglalap hozzátartozik. Ha csak a $c \\cdot a$ részt számolod ki, a $c \\cdot b$ rész kimarad, és a terület kisebb lesz a valódinál. Számokkal: $5 \\cdot (10 + 2) = 5 \\cdot 12 = 60$, és $5 \\cdot 10 + 5 \\cdot 2 = 50 + 10 = 60$. Ha a $2$-t nem szoroznád meg, $50 + 2 = 52$ jönne ki, ami hibás.`,
  },
  {
    type: 'figure',
    figure: (
      <AreaModelDistributive
        heightLabel="c"
        leftWidthLabel="a"
        rightWidthLabel="b"
        leftAreaLabel="c·a"
        rightAreaLabel="c·b"
        formulaLabel="c·(a + b) = c·a + c·b"
      />
    ),
    caption: 'A disztributivitás geometriai jelentése: a c magasságú, (a + b) szélességű téglalap területe megegyezik a két rész-téglalap területének összegével.',
  },
  {
    type: 'text',
    body: `Különös figyelmet igényel, amikor a zárójel előtti szorzó **negatív** szám vagy kifejezés, például $-3(2x - 5)$:
1. Első nyíl: $(-3) \\cdot (+2x) = -6x$ (mínusz szorozva plusszal = mínusz).
2. Második nyíl: $(-3) \\cdot (-5) = +15$ (mínusz szorozva mínusszal = **plusz**!).

Tehát $-3(2x - 5) = -6x + 15$.`,
  },
  {
    type: 'figure',
    figure: (
      <DistributiveArrows
        multiplier="−3"
        term1="2x"
        term2="− 5"
        result1="−6x"
        result2="+ 15"
        signNote1="− · + = −"
        signNote2="− · − = +"
      />
    ),
    caption: 'Negatív szorzónál a nyilak mentén az előjeleket is összeszorozzuk: (−3)·(−5) = +15.',
  },
  {
    type: 'text',
    body: `**Törtes szorzók és többszörös zárójelek:**
- Ha egész számmal szorzunk törteket tartalmazó zárójelet, a nevezők gyakran kiejtik egymást:
  $$
  6 \\cdot \\left(\\frac{x}{2} - \\frac{1}{3}\\right) = 6 \\cdot \\frac{x}{2} - 6 \\cdot \\frac{1}{3} = 3x - 2
  $$
- Ha több zárójel áll egymás mellett, **először bonts fel minden zárójelet**, és csak **ezután** vond össze az egynemű tagokat:
  $$
  3(2x - 1) - 4(x + 2) = 6x - 3 - 4x - 8 = 2x - 11
  $$`,
  },
  {
    type: 'tip',
    title: 'Kitekintés: két zárójel szorzata',
    body: `A felvételin nem kötelező, a középiskolában jön elő: $(a + b)(c + d) = ac + ad + bc + bd$, vagyis az első zárójel minden tagját szorozd a második minden tagjával. Például $(x + 3)(x + 2) = x^2 + 2x + 3x + 6 = x^2 + 5x + 6$.`,
  },
  {
    type: 'mistake',
    title: 'A második tag megszorzásának elfelejtése',
    wrong: `„$4(x + 3) = 4x + 3$ és $-2(x - 4) = -2x - 4$”`,
    why: `Az első példában a 3-at nem szoroztuk meg 4-gyel; a másodikban pedig sem a szorzás ($2 \\cdot 4 = 8$), sem az előjelváltás ($(-2) \\cdot (-4) = +8$) nem történt meg.`,
    right: `$4(x + 3) = 4x + 12$ és $-2(x - 4) = -2x + 8$.`,
  },

  // ── 3. Egymásba ágyazott zárójelek felbontása ─────────────
  { type: 'section', title: 'Egymásba ágyazott zárójelek felbontása' },
  {
    type: 'rule',
    title: 'Az aranyszabály: mindig belülről kifelé!',
    body: `Ha egy kifejezésben több zárójel van egymásba ágyazva (például gömbölyű $( \\dots )$ a szögletes $[ \\dots ]$ belsejében), kövesd ezt a biztos sorrendet:
1. **Először a legbelső zárójelet** bontsd fel!
2. A szögletes zárójelen belül **vond össze az egynemű tagokat**, mielőtt tovább lépsz. Így kevesebbet kell szorozni, és kisebb a hibázás esélye!
3. Végül bontsd fel a **külső zárójelet**, és vond össze a megmaradó tagokat.`,
  },
  {
    type: 'text',
    body: `**Miért belülről kifelé?** A külső szorzó ($2$ a $2 \\cdot [\\dots]$-ban) a szögletes zárójel **teljes tartalmára** vonatkozik. Amíg bent még zárójel van, nem látszik, hány tag lesz ott, és milyen előjellel. Belülről indulva a szögletes zárójelben a végén egyetlen rövid kifejezés marad (pl. $3x + 3$), és a külső szorzót már csak **két** tagra kell rávinni. Kívülről befelé is helyes eredményt kapnál, de több tagot kellene szorozni, és két előjelváltást egyszerre fejben tartani.`,
  },
  {
    type: 'figure',
    figure: (
      <NestedBracketLayers
        outerPrefix="2 · [ 5x − "
        innerContent="(2x − 3)"
        outerSuffix=" ]"
        step1Text="1. lépés (belső): −(2x − 3) = −2x + 3"
        step2Text="2. lépés (összevonás belül): 5x − 2x + 3 = 3x + 3"
        step3Text="3. lépés (külső): 2 · (3x + 3) = 6x + 6"
      />
    ),
    caption: 'Az egymásba ágyazott zárójeleket rétegről rétegre, belülről kifelé bontjuk fel.',
  },
  {
    type: 'tip',
    title: 'Kettős ellenőrzés zárójelfelbontás után',
    body: `Ha egy hosszú kifejezést egyszerűsítettél, válassz egy egyszerű tesztszámot (például $x = 1$ vagy $x = 2$, lehetőleg **ne** $0$-t, mert az eltünteti az $x$-es tagok hibáit!), és számold ki a helyettesítési értéket az **eredeti** és az **egyszerűsített** alakban is. Ha a két szám nem egyezik, biztosan előjel- vagy szorzási hiba van valahol!`,
  },

  // ── 4. Kiemelés közös tényezővel ──────────────────────────
  { type: 'section', title: 'Kiemelés közös tényezővel' },
  {
    type: 'definition',
    term: 'Kiemelés (szorzattá alakítás)',
    body: `A **kiemelés** a zárójelfelbontás **fordított művelete**: egy összeg vagy különbség minden tagjából kivesszük a **legnagyobb közös tényezőt** a zárójel elé, így az összeget szorzattá alakítjuk:
$$
c \\cdot a + c \\cdot b = c \\cdot (a + b)
$$
A felvételin a $c$ tényező legtöbbször **szám** (pl. $6$ vagy $-4$). Kitekintésként: lehet betű is (pl. $x$), vagy a kettő szorzata (pl. $3x$).`,
  },
  {
    type: 'rule',
    title: 'A kiemelés lépései számmal',
    body: `Alakítsuk szorzattá a $12x - 18$ kifejezést:
1. **Keresd meg az együtthatók legnagyobb közös osztóját:** $\\text{LNKO}(12; 18) = 6$.
2. **Oszd el vele minden tagot:** $12x : 6 = 2x$ és $(-18) : 6 = -3$.
3. **Írd fel a szorzatot:** a közös tényező a zárójel elé, a hányadosok a zárójelbe: $12x - 18 = 6(2x - 3)$.
4. **Ellenőrizd visszaszorzással:** $6 \\cdot 2x - 6 \\cdot 3 = 12x - 18$. ✓

**Negatív szám vagy $-1$ kiemelése:** ha az első tag negatív, vagy két tag előjele épp ellentétes, érdemes **negatív számot** kiemelni. Ilyenkor a zárójelben minden előjel megfordul:
$$
-4x + 12 = -4(x - 3) \\qquad \\text{és} \\qquad 5 - x = -(x - 5)
$$`,
  },
  {
    type: 'figure',
    figure: (
      <FactoringBridge
        expandedExpr="12x − 18"
        factoredExpr="6 · (2x − 3)"
        gcfLabel="Közös tényező: LNKO(12; 18) = 6"
        breakdownLeft="6 · 2x"
        breakdownRight="6 · 3"
      />
    ),
    caption: 'A kiemelés és a zárójelfelbontás egymás megfordításai: bármely kiemelést egy másodperc alatt ellenőrizhetsz visszaszorzással.',
  },
  {
    type: 'text',
    body: `**Miért a legnagyobb közös osztót emeljük ki?** Bármelyik közös osztó kiemelése **helyes** egyenlőséget ad: $12x + 18 = 2(6x + 9) = 3(4x + 6) = 6(2x + 3)$. Az első kettőnél azonban a zárójelben maradt számoknak **még van közös osztójuk**, vagyis a kiemelés nincs befejezve, és újra ki kellene emelni. A legnagyobb közös osztóval **egy lépésben** kész vagy: a zárójelben maradt $2$ és $3$ már relatív prímek.

Van egy másik oka is: a kiemelt szám **információt** hordoz. A $6(2x + 3)$ alakból azonnal látszik, hogy a kifejezés értéke minden egész $x$-re osztható $6$-tal; a $2(6x + 9)$ alakból ez csak $2$-re derül ki. Ha a feladat „teljes kiemelést” vagy „szorzattá alakítást” kér, mindig a legnagyobb közös osztót várja.`,
  },
  {
    type: 'figure',
    figure: <GcfChoices />,
    caption: 'Mindhárom egyenlőség igaz, de csak a legnagyobb közös osztóval (6) befejezett a kiemelés.',
  },
  {
    type: 'rule',
    title: 'Kitekintés: kiemelés betűvel és hatvánnyal',
    body: `A középiskolában a betűt is kiemeljük. A $6x^2 - 9x$ minden tagjában van $3$ (az $\\text{LNKO}(6; 9)$) és egy $x$, ezért $3x$ a közös tényező: $6x^2 : 3x = 2x$ és $(-9x) : 3x = -3$, tehát
$$
6x^2 - 9x = 3x(2x - 3).
$$`,
  },
  {
    type: 'mistake',
    title: 'A 0 helyett 1 marad, ha a teljes tagot kiemeljük!',
    wrong: `„$6x + 6 = 6(x + 0) = 6x$”`,
    why: `A kiemelés valójában **osztás** a közös tényezővel! Ha a $6$-ot elosztjuk $6$-tal, az eredmény **$1$**, nem $0$ (mert $6 \\cdot 1 = 6$). A $0$-val a $6$-os tag egyszerűen eltűnne.`,
    right: `$6x + 6 = 6(x + 1)$. Visszaszorzással: $6 \\cdot x + 6 \\cdot 1 = 6x + 6$. ✓ (Ugyanígy a kitekintésben: $5x^2 + 5x = 5x(x + 1)$.)`,
  },

  // ── 5. Kifejezések egyszerűsítése és algebrai törtek ──────
  { type: 'section', title: 'Kifejezések egyszerűsítése és algebrai törtek' },
  {
    type: 'rule',
    title: 'Tört egyszerűsítése előtt kötelező a kiemelés!',
    body: `Egy algebrai törtet **csak szorzótényezővel** szabad egyszerűsíteni, összeadandó taggal **SOHA**!
Ezért ha a számlálóban (vagy a nevezőben) összeg vagy különbség áll, **először emeld ki a közös tényezőt**, és csak a szorzat alakból egyszerűsíts:
$$
\\frac{6x + 12}{3} = \\frac{3(2x + 4)}{3} = 2x + 4
$$
Ugyanezt kapod, ha a számláló **mindkét** tagját elosztod a nevezővel: $\\frac{6x}{3} + \\frac{12}{3} = 2x + 4$.`,
  },
  {
    type: 'text',
    body: `**Miért kell mindkét tagot osztani?** A törtvonal osztást jelent, és a **teljes** számlálót osztja: $\\frac{6x + 4}{2} = (6x + 4) : 2$. Ha egy összeget két egyenlő részre osztasz, mindkét tagja feleződik. Számokkal: $\\frac{10 + 4}{2} = \\frac{14}{2} = 7$, és $5 + 2 = 7$. ✓ Ha csak a $10$-et felezed, $5 + 4 = 9$ jönne ki, ami hibás.`,
  },
  {
    type: 'figure',
    figure: <EqualShareBar />,
    caption: 'Az egész szalagot két egyenlő részre vágjuk: mindkét részben a 6x fele és a 4 fele is benne van.',
  },
  {
    type: 'tip',
    title: 'Kitekintés: betűs nevezőjű tört',
    body: `A középiskolában betűvel is egyszerűsítünk (ha a nevező nem nulla, pl. $x \\neq 0$): $\\frac{8x^2 - 4x}{4x} = \\frac{4x(2x - 1)}{4x} = 2x - 1$. A szabály ugyanaz: előbb kiemelés, aztán egyszerűsítés.`,
  },
  {
    type: 'text',
    body: `Az alábbi táblázat összefoglalja a leggyakoribb felvételi átalakításokat és ellenőrzési módjukat:

| Művelet típusa | Kiinduló alak | Átalakított alak | Mire figyelj? |
|---|---|---|---|
| Negatív előjel a zárójel előtt | $5x - (2x - 7)$ | $3x + 7$ | Minden belső tag előjele fordul! |
| Negatív szorzó | $-4(3a - 2b)$ | $-12a + 8b$ | $(-4) \\cdot (-2b) = +8b$ |
| Kiemelés teljes tagból | $14x - 7$ | $7(2x - 1)$ | A második helyen $1$ marad, nem $0$! |
| Kiemelés $-1$-gyel | $-x + y$ | $-(x - y)$ | Előjelek egyeztetésénél hasznos |
| Tört egyszerűsítése | $\\frac{10x - 15}{5}$ | $2x - 3$ | Mindkét tagot oszd $5$-tel (vagy emeld ki)! |`,
  },
  {
    type: 'mistake',
    title: 'Részleges egyszerűsítés (tagok „lecsípése” összegből)',
    wrong: `„$\\frac{6x + 4}{2} = 3x + 4$ (a $6x$-et elosztottam $2$-vel, a $4$ maradt)”`,
    why: `A törtvonal a teljes számlálóra vonatkozó osztást (zárójelet) jelent: $\\frac{6x + 4}{2} = (6x + 4) : 2$. A számláló mindkét tagját osztani kell $2$-vel!`,
    right: `Kiemeléssel látható tisztán: $\\frac{6x + 4}{2} = \\frac{2(3x + 2)}{2} = 3x + 2$.`,
  },

  // ── 6. Ellenőrzés visszaszorzással és behelyettesítéssel ───
  { type: 'section', title: 'Ellenőrzés visszaszorzással és behelyettesítéssel' },
  {
    type: 'rule',
    title: 'Két gyors ellenőrzés',
    body: `- **Kiemelés után: szorozz vissza!** A $6(2x - 3)$ visszaszorozva $12x - 18$; ha ez az eredeti kifejezés, a kiemelés jó.
- **Zárójelfelbontás után: helyettesíts be!** Válassz egy könnyű számot (pl. $x = 1$, majd $x = 2$), és számold ki az **eredeti** és az **egyszerűsített** alak értékét. Ha a kettő egyezik, a munkád szinte biztosan jó.

Példa: $3(2x - 5) - (x - 4) = 6x - 15 - x + 4 = 5x - 11$.
- $x = 1$ esetén: eredeti $3 \\cdot (-3) - (-3) = -9 + 3 = -6$, egyszerűsített $5 - 11 = -6$. ✓
- $x = 2$ esetén: eredeti $3 \\cdot (-1) - (-2) = -3 + 2 = -1$, egyszerűsített $10 - 11 = -1$. ✓`,
  },
  {
    type: 'text',
    body: `**Miért működik a behelyettesítés?** A zárójelfelbontás nem változtatja meg a kifejezés **értékét**, csak az alakját. Ezért bármilyen $x$-re a két alaknak ugyanazt kell adnia. Ha egyetlen számra is eltérnek, valahol hiba van.

**Miért ne $x = 0$, és miért két szám?** Az $x = 0$ minden $x$-es tagot eltüntet, így az $x$ együtthatójának hibája nem látszik: a hibás $7x - 11$ is $-11$-et ad, mint a helyes $5x - 11$. Egyetlen szám pedig véletlenül is egyezhet. Peti például $3x - 9$-et kapott: $x = 1$-re ez is $-6$, csak $x = 2$-nél derül ki a hiba.`,
  },
  {
    type: 'figure',
    figure: <SubstitutionCheckTable />,
    caption: 'Peti alakja, a 3x − 9, x = 1-nél még egyezik az eredetivel, x = 2-nél már nem: tehát hibás. A helyes alak, 5x − 11, mindkét számra egyezik.',
  },

  // ── 7. Ügyes fejszámolás zárójellel és kiemeléssel ─────────
  { type: 'section', title: 'Ügyes fejszámolás zárójellel és kiemeléssel' },
  {
    type: 'rule',
    title: 'Számokkal is működik!',
    body: `A felvételi első feladatában gyakran kell ügyesen számolni. A betűs szabályok számokra is igazak:
- **Kiemelés:** ha két szorzatban ugyanaz a tényező, emeld ki: $34 \\cdot 17 + 34 \\cdot 83 = 34 \\cdot (17 + 83) = 34 \\cdot 100 = 3400$.
- **Felbontás kerek számmal:** $7 \\cdot 98 = 7 \\cdot (100 - 2) = 700 - 14 = 686$.
- **Felbontás tagokra:** $25 \\cdot 44 = 25 \\cdot (40 + 4) = 1000 + 100 = 1100$.`,
  },
  {
    type: 'text',
    body: `**Miért működik?** Ugyanaz a téglalap: a $34$ magas, $17$ és $83$ széles két rész egymás mellé téve egy $34 \\cdot 100$-as téglalapot ad. A két kis területet külön kiszámolni nehéz, az egészet egyben könnyű. Felbontásnál fordítva: a $7 \\cdot 98$ helyett a $7 \\cdot 100$-at számoljuk, és levonjuk a „túllógó” $7 \\cdot 2$-t.`,
  },
  {
    type: 'figure',
    figure: (
      <AreaModelDistributive
        heightLabel="34"
        leftWidthLabel="17"
        rightWidthLabel="83"
        leftAreaLabel="34·17"
        rightAreaLabel="34·83"
        formulaLabel="34·17 + 34·83 = 34·(17 + 83) = 3400"
      />
    ),
    caption: 'Kiemelés számokkal: a két rész együtt egy 34 · 100-as téglalap.',
  },

  // ── 8. Zárójeles egyenletek és szöveges feladatok ──────────
  { type: 'section', title: 'Zárójeles egyenletek és szöveges feladatok' },
  {
    type: 'text',
    body: `A 8. osztályos felvételi utolsó, legtöbb pontot érő feladata szinte mindig **egyenlettel megoldható szöveges feladat** (4.4, 4.7). Ott a felírt egyenletben szinte mindig van zárójel, és **az első lépés a zárójelfelbontás**. Például:
$$
3(x + 4) - 2(x - 1) = 20
$$
$$
3x + 12 - 2x + 2 = 20
$$
$$
x + 14 = 20 \\quad\\Longrightarrow\\quad x = 6
$$
Ellenőrzés az **eredeti** egyenletbe: $3 \\cdot 10 - 2 \\cdot 5 = 30 - 10 = 20$. ✓`,
  },
  {
    type: 'figure',
    figure: (
      <DistributiveArrows
        multiplier="−2"
        term1="x"
        term2="− 1"
        result1="−2x"
        result2="+ 2"
        signNote1="− · + = −"
        signNote2="− · − = +"
      />
    ),
    caption: 'Az egyenlet kényes pontja a −2(x − 1): a −1 tagból +2 lesz.',
  },
  {
    type: 'text',
    body: `**Miért az eredeti egyenletbe helyettesítünk vissza?** Mert ha már a zárójelfelbontás hibás, az átalakított egyenlet is hibás, és az ellenőrzés ott „jónak” mutatná a rossz megoldást. Ha valaki $-2(x - 1)$ helyett $-2x - 2$-t ír, $x + 10 = 20$, vagyis $x = 10$ jön ki. Az eredetibe visszaírva: $3 \\cdot 14 - 2 \\cdot 9 = 42 - 18 = 24 \\neq 20$, tehát a hiba azonnal kiderül.

Szöveges feladatban a zárójel akkor jelenik meg, amikor **egyforma csoportokat** írsz fel: $3$ doboz, mindegyikben $(x + 4)$ darab, az $3(x + 4)$ darab.`,
  },

  // ── Összefoglalás ──────────────────────────────────────────
  {
    type: 'summary',
    items: [
      `**Egy téglalap, két olvasat:** a szorzat alak ($4(x + 3)$) és az összeg alak ($4x + 12$) ugyanaz a terület. Felbontás: szorzatból összeg; kiemelés: összegből szorzat.`,
      `**Előjelek:** a zárójel előtti $+$ megtartja, a $-$ **minden belső tag előjelét megfordítja**: $-(a - b) = -a + b$.`,
      `**Disztributivitás:** a zárójel előtti tényezővel **minden** belső tagot megszorzunk, az előjelekkel együtt: $-3(2x - 5) = -6x + 15$.`,
      `**Egymásba ágyazott zárójelek:** mindig **belülről kifelé** haladj, és minden lépés után vond össze az egynemű tagokat!`,
      `**Kiemelés:** a számok **legnagyobb** közös osztóját emeld ki ($12x - 18 = 6(2x - 3)$), így egy lépésben kész vagy. Ha egy teljes tagot kiemelsz, **1** marad a helyén ($6x + 6 = 6(x + 1)$)!`,
      `**Tört egyszerűsítése:** összegből nem szabad egyszerűsíteni. Előbb emelj ki a számlálóban, vagy oszd el **mindkét** tagot!`,
      `**Ellenőrzés:** kiemelés után szorozz vissza; zárójelfelbontás után helyettesíts be két próbaszámot (pl. $x = 1$ és $x = 2$, ne $0$-t)!`,
      `**Fejszámolás és egyenletek:** $34 \\cdot 17 + 34 \\cdot 83 = 34 \\cdot 100$; zárójeles egyenletben az első lépés a felbontás, az ellenőrzés pedig az **eredeti** egyenletbe történik.`,
    ],
  },

  // ── Villámellenőrzés ───────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Mi a helyes eredménye a $8x - (3x - 5)$ zárójelfelbontásnak?`,
        options: ['$5x - 5$', '$5x + 5$', '$11x + 5$'],
        correct: 1,
        feedback: `A mínusz előjel mindkét tag előjelét megfordítja: $8x - 3x + 5 = 5x + 5$.`,
      },
      {
        question: `Bontsd fel a zárójelet: $-4(2a - 3)$!`,
        options: ['$-8a - 12$', '$-8a + 12$', '$-8a - 3$'],
        correct: 1,
        feedback: `$(-4) \\cdot 2a = -8a$ és $(-4) \\cdot (-3) = +12$, tehát $-8a + 12$.`,
      },
      {
        question: `Mi az egyszerűsített alakja a $2 \\cdot [4x - (x - 3)]$ kifejezésnek?`,
        options: ['$6x + 6$', '$6x - 6$', '$6x - 3$'],
        correct: 0,
        feedback: `Belülről kifelé: $4x - x + 3 = 3x + 3$, majd $2 \\cdot (3x + 3) = 6x + 6$.`,
      },
      {
        question: `Melyik a **teljes** kiemelt alakja a $24x - 16$ kifejezésnek?`,
        options: ['$2(12x - 8)$', '$8(3x - 2)$', '$4(6x - 4)$'],
        correct: 1,
        feedback: `$\\text{LNKO}(24; 16) = 8$, így $24x - 16 = 8(3x - 2)$. A másik kettő is igaz egyenlőség, de a zárójelben maradt számoknak még van közös osztójuk.`,
      },
      {
        question: `Alakítsd szorzattá: $9x + 9$!`,
        options: ['$9(x + 0)$', '$9(x + 9)$', '$9(x + 1)$'],
        correct: 2,
        feedback: `Ha a teljes $9$-es tagot kiemeljük, $9 : 9 = 1$ marad a helyén: $9(x + 1)$.`,
      },
      {
        question: `Egyszerűsítsd a törtet: $\\frac{10x - 15}{5}$!`,
        options: ['$2x - 15$', '$2x - 3$', '$5x - 3$'],
        correct: 1,
        feedback: `Kiemelve az 5-öt: $\\frac{5(2x - 3)}{5} = 2x - 3$. Mindkét tagot el kell osztani 5-tel!`,
      },
      {
        question: `Mennyi $46 \\cdot 23 + 46 \\cdot 77$?`,
        options: ['$4600$', '$3542$', '$460$'],
        correct: 0,
        feedback: `Kiemeljük a közös $46$-ot: $46 \\cdot (23 + 77) = 46 \\cdot 100 = 4600$.`,
      },
      {
        question: `Ádám szerint $2(x - 3) - (x - 5) = x - 11$. Mit mutat az ellenőrzés $x = 2$-vel?`,
        options: ['Jó, mert mindkét oldal $-9$.', 'Hibás: az eredeti $1$, Ádám alakja $-9$.', 'Hibás: az eredeti $-5$, Ádám alakja $-9$.'],
        correct: 1,
        feedback: `Eredeti: $2 \\cdot (-1) - (-3) = -2 + 3 = 1$. Ádám alakja: $2 - 11 = -9$. Nem egyezik, tehát hibás. Helyesen: $2x - 6 - x + 5 = x - 1$, és $x = 2$-re ez valóban $1$.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Kidolgozott felvételi mintapéldák: előjelek, disztributivitás, egymásba ágyazott zárójelek, kiemelés, törtek egyszerűsítése és pontozott felvételi feladat.`,
  },
];
