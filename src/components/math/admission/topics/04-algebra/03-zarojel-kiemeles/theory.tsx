import type { LessonBlock } from '../../../types';
import {
  AreaModelDistributive,
  DistributiveArrows,
  FactoringBridge,
  NestedBracketLayers,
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
- a **kiemelést** (amikor összegből/különbségből szorzatot képezünk, hogy törteket egyszerűsítsünk vagy közös szerkezetet vegyünk észre).`,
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
  $$
- **Két kéttagú szorzata** (haladóbb 8.-os eseteknél): $(a + b)(c + d) = ac + ad + bc + bd$ — az első zárójel minden tagját megszorozzuk a második zárójel minden tagjával! Például $(x + 3)(x + 2) = x^2 + 2x + 3x + 6 = x^2 + 5x + 6$.`,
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
    body: `Ha egy kifejezésben több zárójel van egymásba ágyazva — például gömbölyű $( \\dots )$ a szögletes $[ \\dots ]$ belsejében —, kövesd ezt a biztos sorrendet:
1. **Először a legbelső zárójelet** bontsd fel!
2. A szögletes zárójelen belül **vond össze az egynemű tagokat**, mielőtt tovább lépsz — így kevesebbet kell szorozni és kisebb a hibázás esélye!
3. Végül bontsd fel a **külső zárójelet**, és vond össze a megmaradó tagokat.`,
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
A $c$ tényező lehet szám (pl. $3$), betűs kifejezés (pl. $x$ vagy $x^2$), vagy a kettő szorzata (pl. $3x$).`,
  },
  {
    type: 'figure',
    figure: (
      <FactoringBridge
        expandedExpr="6x² − 9x"
        factoredExpr="3x · (2x − 3)"
        gcfLabel="Közös tényező (LNKO): 3x"
        breakdownLeft="3x · 2x"
        breakdownRight="3x · 3"
      />
    ),
    caption: 'A kiemelés és a zárójelfelbontás egymás megfordításai: bármely kiemelést egy másodperc alatt ellenőrizhetsz visszaszorzással.',
  },
  {
    type: 'rule',
    title: 'A kiemelés 3 lépése — szám és betű együtt!',
    body: `Alakítsuk szorzattá a $6x^2 - 9x$ kifejezést:
1. **Szám-együtthatók LNKO-ja:** $\\text{LNKO}(6; 9) = \\mathbf{3}$.
2. **Közös változóhatvány:** az első tagban $x^2 = x \\cdot x$, a másodikban $x$ van; a legkisebb közös kitevőjű hatvány az $\\mathbf{x}$. Tehát a teljes közös tényező: **$3x$**.
3. **Maradék tagok meghatározása:** minden eredeti tagot elosztunk $3x$-szel:
   $$
   \\frac{6x^2}{3x} = 2x, \\qquad \\frac{-9x}{3x} = -3 \\quad\\Longrightarrow\\quad 6x^2 - 9x = 3x(2x - 3)
   $$
**Negatív tényező vagy $-1$ kiemelése:** ha az első tag negatív, vagy két tag előjele épp ellentétes, érdemes **mínusz előjelet ($-1$-et)** kiemelni:
$$
-4x + 12 = -4(x - 3) \\qquad \\text{és} \\qquad b - a = -(a - b)
$$`,
  },
  {
    type: 'mistake',
    title: 'A 0 helyett 1 marad, ha a teljes tagot kiemeljük!',
    wrong: `„$5x^2 + 5x = 5x(x + 0) = 5x^2$”`,
    why: `A kiemelés valójában **osztás** a közös tényezővel! Ha a $5x$-et elosztjuk $5x$-szel, az eredmény **$1$**, nem $0$ (mert $5x \\cdot 1 = 5x$).`,
    right: `$5x^2 + 5x = 5x(x + 1)$. Visszaszorzással: $5x \\cdot x + 5x \\cdot 1 = 5x^2 + 5x$. ✓`,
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
Ugyanígy kétváltozós vagy hatványos tört esetén (ahol a nevező nem nulla, pl. $x \\neq 0$):
$$
\\frac{8x^2 - 4x}{4x} = \\frac{4x(2x - 1)}{4x} = 2x - 1
$$`,
  },
  {
    type: 'text',
    body: `Az alábbi táblázat összefoglalja a leggyakoribb felvételi átalakításokat és ellenőrzési módjukat:

| Művelet típusa | Kiinduló alak | Átalakított alak | Mire figyelj? |
|---|---|---|---|
| Negatív előjel a zárójel előtt | $5x - (2x - 7)$ | $3x + 7$ | Minden belső tag előjele fordul! |
| Negatív szorzó | $-4(3a - 2b)$ | $-12a + 8b$ | $(-4) \\cdot (-2b) = +8b$ |
| Kiemelés teljes tagból | $7x^2 - 7x$ | $7x(x - 1)$ | A második helyen $1$ marad, nem $0$! |
| Kiemelés $-1$-gyel | $-x + y$ | $-(x - y)$ | Törtek, kifejezések egyeztetésénél hasznos |
| Tört egyszerűsítése | $\\frac{10x - 15}{5}$ | $2x - 3$ | Mindkét tagot oszd $5$-tel (emeléssel)! |`,
  },
  {
    type: 'mistake',
    title: 'Részleges egyszerűsítés (tagok „lecsípése” összegből)',
    wrong: `„$\\frac{6x + 4}{2} = 3x + 4$ (a $6x$-et elosztottam $2$-vel, a $4$ maradt)”`,
    why: `A törtvonal a teljes számlálóra vonatkozó osztást (zárójelet) jelent: $\\frac{6x + 4}{2} = (6x + 4) : 2$. A számláló mindkét tagját osztani kell $2$-vel!`,
    right: `Kiemeléssel látható tisztán: $\\frac{6x + 4}{2} = \\frac{2(3x + 2)}{2} = 3x + 2$.`,
  },

  // ── Összefoglalás ──────────────────────────────────────────
  {
    type: 'summary',
    items: [
      `**Előjelek:** a zárójel előtti $+$ megtartja, a $-$ **minden belső tag előjelét megfordítja**: $-(a - b) = -a + b$.`,
      `**Disztributivitás:** a zárójel előtti tényezővel **minden** belső tagot megszorzunk, az előjelekkel együtt: $-3(2x - 5) = -6x + 15$.`,
      `**Egymásba ágyazott zárójelek:** mindig **belülről kifelé** haladj, és minden lépés után vond össze az egynemű tagokat!`,
      `**Kiemelés:** keresd meg a számok LNKO-ját és a közös változók legkisebb kitevőjű hatványát ($6x^2 - 9x = 3x(2x - 3)$). Ha egy teljes tagot kiemelsz, **1** marad a helyén ($3x^2 + 3x = 3x(x + 1)$)!`,
      `**Tört egyszerűsítése:** összegből nem szabad egyszerűsíteni — előbb emelj ki a számlálóban, vagy oszd el **mindkét** tagot!`,
      `**Ellenőrzés:** kiemelés után szorozz vissza; zárójelfelbontás után helyettesíts be egy próbaszámot (pl. $x = 2$)!`,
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
        question: `Melyik a **teljes** kiemelt alakja a $12x^2 - 8x$ kifejezésnek?`,
        options: ['$4(3x^2 - 2x)$', '$4x(3x - 2)$', '$2x(6x - 4)$'],
        correct: 1,
        feedback: `A legnagyobb közös tényező a $4x$ (szám: $\\text{LNKO}(12;8)=4$, betű: $x$), így $4x(3x - 2)$.`,
      },
      {
        question: `Alakítsd szorzattá: $9x^2 + 9x$!`,
        options: ['$9x(x + 0)$', '$9x(x + 9)$', '$9x(x + 1)$'],
        correct: 2,
        feedback: `Ha a teljes $9x$ tagot kiemeljük, $9x : 9x = 1$ marad a helyén: $9x(x + 1)$.`,
      },
      {
        question: `Egyszerűsítsd a törtet: $\\frac{10x - 15}{5}$!`,
        options: ['$2x - 15$', '$2x - 3$', '$5x - 3$'],
        correct: 1,
        feedback: `Kiemelve az 5-öt: $\\frac{5(2x - 3)}{5} = 2x - 3$. Mindkét tagot el kell osztani 5-tel!`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Kidolgozott felvételi mintapéldák: előjelek, disztributivitás, egymásba ágyazott zárójelek, kiemelés, törtek egyszerűsítése és pontozott felvételi feladat.`,
  },
];
