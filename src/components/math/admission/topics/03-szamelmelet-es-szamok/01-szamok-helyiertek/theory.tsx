import type { ExamType, LessonBlock } from '../../../types';
import { DecimalShift, DigitCards, DigitSlots, DigitValueBreakdown, NeighborLine, PlaceValueTable } from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

const SUMMARY_NEGYEDIK = [
  `**Tízes számrendszer:** minden helyi érték az előző **tízszerese** (1, 10, 100, 1000, 10 000, 100 000). A hiányzó helyi érték helyére mindig **0**-t írunk.`,
  `**Három érték:** egy számjegy **alaki értéke** maga a jegy, **helyi értéke** a hely (1, 10, 100, …), **valódi értéke** a kettő szorzata (a 47 385-ben a 7-es: alaki 7, helyi 1000, valódi 7000).`,
  `**Számszomszédok:** az egyes szomszédok 1-gyel, a tízes/százas/ezres szomszédok az a két kerek szám, amelyek közé a szám esik. Kerek szám szomszédai a tőle balra és jobbra lévő kerek számok (a 350 tízes szomszédai: 340 és 360).`,
  `**Számképzés kártyákból:** legnagyobbhoz a jegyeket **csökkenő**, legkisebbhez **növekvő** sorrendbe tesszük — de többjegyű szám **nem kezdődhet 0-val**!`,
  `**Páros / páratlan:** csak az **egyesek** jegye dönt (páros: 0, 2, 4, 6, 8; páratlan: 1, 3, 5, 7, 9).`,
];

const SUMMARY_FELSO = [
  `**Helyiérték-táblázat:** az egész részben balra haladva minden helyi érték **10-szerese** az előzőnek (e, t, sz, E, tE, szE, M, tM, szM, Mrd), a tizedesvesszőtől jobbra pedig **tizedrésze** (tized, század, ezred, tízezred).`,
  `**Alaki, helyi, valódi érték:** $\\text{valódi érték} = \\text{alaki érték} \\cdot \\text{helyi érték}$. Egy szám a számjegyei valódi értékeinek összege.`,
  `**Helyiérték-eltolódás:** 10-zel, 100-zal, 1000-rel szorozva a tizedesvessző 1, 2, 3 hellyel **jobbra**, osztva **balra** tolódik.`,
  `**Számszomszédok:** mindig szigorúan kisebb és szigorúan nagyobb kerek számok (a 2400 százas szomszédai a 2300 és a 2500).`,
  `**Számjegyes feltételek:** mindig a **legkötöttebb** helyi értékkel kezdj (pl. első jegy $\\ne 0$, utolsó jegy páros/páratlan), majd töltsd ki a többit a legnagyobb/legkisebb cél szerint.`,
];

/**
 * 3.1 Számok és helyi érték – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const helyiertekTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `A 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 **tíz számjeggyel** bármilyen nagy számot le tudunk írni — attól függően, **hová** kerül egy jegy. A 43 és a 34 ugyanabból a két jegyből áll, mégis más számot jelent. Ebben a leckében megtanulod, hogyan épülnek fel a számok a **helyiérték-táblázatban**, mi a különbség az **alaki, helyi és valódi érték** között, hogyan keresünk **számszomszédokat**, és hogyan oldunk meg **számkártyás, számjegyes** felvételi feladatokat.`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `A felvételin a számok szerkezete és a helyi érték gyakran ad gyorsan megszerezhető pontokat — és ugyanilyen könnyű rajtuk elcsúszni egy kihagyott 0 vagy egy félreolvasott feltétel miatt. Ebben a leckében áttekintjük a **nagy számok** és a **tizedes törtek** helyi értékeit, a **számszomszédokat**, a **számjegyes feltételekkel** megadott számok keresését és megszámolását, valamint a 8. osztályban elengedhetetlen **helyiértékes (algebrai) felírást** is.`,
  },

  // ── 1. A tízes számrendszer és a helyiérték-táblázat ───────
  { type: 'section', title: 'A tízes számrendszer és a helyiérték-táblázat' },
  {
    type: 'definition',
    term: 'Tízes számrendszer',
    body: `A mindennapi számainkat a **tízes számrendszerben** írjuk fel. Tíz **számjegyet** használunk: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9. Jobbról balra haladva minden helyi érték az előző **tízszerese**:
- 10 egyes = 1 tízes (**10**)
- 10 tízes = 1 százas (**100**)
- 10 százas = 1 ezres (**1000**)
- 10 ezres = 1 tízezres (**10 000**)
- 10 tízezres = 1 százezres (**100 000**)`,
  },
  {
    type: 'figure',
    figure: (
      <PlaceValueTable
        headers={['szE', 'tE', 'E', 'sz', 't', 'e']}
        digits={['3', '4', '7', '0', '8', '5']}
        highlight={2}
        values={['300 000', '40 000', '7 000', '0', '80', '5']}
        footer="347 085 = háromszáznegyvenhétezer-nyolcvanöt"
      />
    ),
    caption: 'A 347 085 a helyiérték-táblázatban. A százasok helyén 0 áll, de ki kell írni, különben minden jegy elcsúszna!',
  },
  {
    type: 'text',
    levels: FELSO,
    body: `**Nagy számok írása és olvasása:** a többjegyű számokat hátulról (jobbról) **hármas csoportokra** bontjuk szóközzel, hogy könnyen olvashatók legyenek:
- **egyesek csoportja:** egyesek (e), tízesek (t), százasok (sz)
- **ezresek csoportja:** ezresek (E), tízezresek (tE), százezresek (szE)
- **milliók csoportja:** milliók (M), tízmilliók (tM), százmilliók (szM)
- **milliárdok csoportja:** milliárdok (Mrd) …

*Példa:* a **40 305 070** kiolvasva: *negyvenmillió-háromszázötezer-hetven*. Figyeld meg, hogy a hiányzó helyi értékeket minden hármas csoportban 0-val pótoljuk!`,
  },
  {
    type: 'mistake',
    title: 'A „láthatatlan” 0-k kihagyása számírásnál',
    wrong: `„Húszezer-ötvenhat = 2056.”`,
    why: `A 2056 csak *kettőezer*-ötvenhat, mert a **százasok** helyére nem került 0. Az ezres csoport után **mindig három jegynek** kell állnia (százasok, tízesek, egyesek).`,
    right: `Húszezer-ötvenhat = **20 056** (2 tízezres, 0 ezres, 0 százas, 5 tízes, 6 egyes).`,
  },

  // ── 2. Alaki érték, helyi érték, valódi érték ──────────────
  { type: 'section', title: 'Alaki érték, helyi érték, valódi érték' },
  {
    type: 'definition',
    term: 'A számjegy három értéke',
    body: `Egy szám minden egyes számjegyének három különböző értékét különböztetjük meg:
- **Alaki érték:** maga a számjegy, függetlenül attól, hol áll.
- **Helyi érték:** az a hely, ahol a számjegy áll (1, 10, 100, 1000, …).
- **Valódi érték:** amennyit a számjegy a számban ténylegesen ér:
$$
\\text{valódi érték} = \\text{alaki érték} \\cdot \\text{helyi érték}
$$`,
  },
  {
    type: 'figure',
    figure: (
      <DigitValueBreakdown
        numberLabel="47 385"
        digit="7"
        placeName="ezresek helye"
        placeValue="1 000"
        trueValue="7 000"
      />
    ),
    caption: 'A 47 385-ben a 7-es alaki értéke 7, helyi értéke 1000 (ezres), valódi értéke 7000.',
  },
  {
    type: 'rule',
    title: 'Helyiértékes felbontás',
    body: `Minden szám felírható a számjegyei **valódi értékeinek összegeként**:
$$
47\\,385 = 4 \\cdot 10\\,000 + 7 \\cdot 1\\,000 + 3 \\cdot 100 + 8 \\cdot 10 + 5 \\cdot 1
$$
vagy rövidebben: $40\\,000 + 7\\,000 + 300 + 80 + 5$.

*Mire jó ez?* Ha egy feladatban például **14 százast és 23 tízest** kell összeadni, elég a valódi értékeket összeadni: $14 \\cdot 100 + 23 \\cdot 10 = 1400 + 230 = 1630$.`,
  },
  {
    type: 'mistake',
    title: 'A helyi érték és a valódi érték összekeverése',
    wrong: `„A 64 812-ben a 4-es helyi értéke 4000.”`,
    why: `A **4000** a 4-es **valódi értéke** ($4 \\cdot 1000$). A **helyi érték** mindig csak 1, 10, 100, 1000, … — nem függ attól, hogy 4-es vagy 9-es áll-e ott.`,
    right: `A 64 812-ben a 4-es **helyi értéke 1000** (ezres), a **valódi értéke 4000**, az **alaki értéke 4**.`,
  },

  // ── 3. Számok összehasonlítása és számszomszédok ───────────
  { type: 'section', title: 'Számok összehasonlítása és számszomszédok' },
  {
    type: 'rule',
    title: 'Pozitív egész számok összehasonlítása',
    body: `1. **Először a számjegyek számát** nézd meg: amelyik több számjegyből áll, az a nagyobb ($10\\,000 > 9999$).
2. Ha **ugyanannyi** számjegyből állnak, **balról jobbra** (a legnagyobb helyi értéktől indulva) hasonlítsd össze a jegyeket. Az első eltérés dönt:
$$
58\\,472 < 58\\,619 \\quad (\\text{a százasoknál } 4 < 6)
$$`,
  },
  {
    type: 'definition',
    term: 'Számszomszédok',
    body: `Egy egész szám **számszomszédai** a tőle **szigorúan kisebb** és **szigorúan nagyobb** legközelebbi számok az adott lépésközzel:
- **Egyes számszomszédok:** 1-gyel kisebb és 1-gyel nagyobb (a 347 egyes szomszédai: **346** és **348**).
- **Tízes számszomszédok:** az a két kerek tízes, amelyek közé esik (347 → **340** és **350**).
- **Százas számszomszédok:** az a két kerek százas, amelyek közé esik (347 → **300** és **400**).
- **Ezres számszomszédok:** az a két kerek ezres, amelyek közé esik (347 → **0** és **1000**).`,
  },
  {
    type: 'figure',
    figure: (
      <NeighborLine
        left="340"
        center="347"
        right="350"
        leftStep="−7"
        rightStep="+3"
        subtitle="A 347 tízes számszomszédai: 340 és 350"
      />
    ),
    caption: 'A 347 két kerek tízes, a 340 és a 350 közé esik.',
  },
  {
    type: 'figure',
    figure: (
      <NeighborLine
        left="340"
        center="350"
        right="360"
        leftStep="−10"
        rightStep="+10"
        subtitle="Kerek szám esete: a 350 tízes szomszédai 340 és 360!"
      />
    ),
    caption: 'Ha a szám maga is kerek tízes (350), a szomszédai a tőle 10-zel kisebb és 10-zel nagyobb kerek tízesek.',
  },
  {
    type: 'mistake',
    title: 'Kerek szám szomszédja nem önmaga!',
    wrong: `„A 2400 százas számszomszédai a 2400 és a 2500.”`,
    why: `A szomszéd **mindig más szám**, mint maga a szám: az egyik kisebb, a másik nagyobb nála.`,
    right: `A 2400 százas számszomszédai a **2300** és a **2500** ($2400 - 100$ és $2400 + 100$).`,
  },

  // ── 4. Helyi érték a tizedes törteknél ─────────────────────
  { type: 'section', title: 'Helyi érték a tizedes törteknél', levels: FELSO },
  {
    type: 'text',
    levels: FELSO,
    body: `A tizedesvessző választja el az **egész részt** a **törtrésztől**. A vesszőtől jobbra haladva minden helyi érték az előző **tizedrésze**:
- 1. hely: **tizedek** ($0{,}1 = \\frac{1}{10}$)
- 2. hely: **századok** ($0{,}01 = \\frac{1}{100}$)
- 3. hely: **ezredek** ($0{,}001 = \\frac{1}{1000}$)
- 4. hely: **tízezredek** ($0{,}0001 = \\frac{1}{10\\,000}$)`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <PlaceValueTable
        headers={['t', 'e', '', 'tized', 'század', 'ezred']}
        digits={['2', '5', ',', '4', '0', '7']}
        highlight={5}
        values={['20', '5', '', '0,4', '0', '0,007']}
        footer="25,407 = 20 + 5 + 0,4 + 0,007"
      />
    ),
    caption: 'A 25,407-ben a 7-es az ezredek helyén áll, valódi értéke 0,007.',
  },
  {
    type: 'rule',
    title: 'Szorzás és osztás 10-zel, 100-zal, 1000-rel',
    levels: FELSO,
    body: `Mivel a helyi értékek 10-szeres lépésekkel követik egymást:
- **10-zel, 100-zal, 1000-rel szorozva** a szám nagyobb lesz, a tizedesvessző **1, 2, 3 hellyel jobbra** tolódik (ha kell, 0-t írunk a végére): $3{,}45 \\cdot 100 = 345$, $3{,}45 \\cdot 1000 = 3450$.
- **10-zel, 100-zal, 1000-rel osztva** a szám kisebb lesz, a tizedesvessző **1, 2, 3 hellyel balra** tolódik (ha kell, elé 0-t írunk): $34{,}5 : 100 = 0{,}345$.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <DecimalShift before="4,72" op="· 100" after="472" note="2 hellyel jobbra tolódik a vessző (minden jegy 2 helyi értékkel balra lép)" />,
    caption: '100-zal szorozva a 4 egyesből 4 százas, a 7 tizedből 7 tízes, a 2 századból 2 egyes lesz.',
  },
  {
    type: 'mistake',
    title: '„Több tizedesjegy = nagyobb szám”',
    levels: FELSO,
    wrong: `„$0{,}5 < 0{,}25$, mert $5 < 25$.”`,
    why: `A tizedes törteket is **helyi értékenként, balról jobbra** hasonlítjuk össze! A 0,5 tizedek helyén 5 áll, a 0,25-nél csak 2. Ha ugyanannyi tizedesjegyre írjuk őket: $0{,}5 = 0{,}50 > 0{,}25$.`,
    right: `$0{,}5 > 0{,}25$ (mert 5 tized több, mint 2 tized és 5 század).`,
  },

  // ── 5. Számképzés számkártyákból és számjegyes feltételek ──
  { type: 'section', title: 'Számképzés számkártyákból és számjegyes feltételek' },
  {
    type: 'text',
    body: `A felvételi egyik legkedveltebb feladattípusa: adott néhány **számkártya** (vagy feltétel a számjegyekre), és ki kell rakni belőlük a **legnagyobb**, a **legkisebb**, esetleg a **legnagyobb páros** számot.`,
  },
  {
    type: 'figure',
    figure: <DigitCards digits={['5', '0', '8', '2']} highlightIndices={[1]} caption="Vigyázat: a 0 nem kerülhet az első helyre!" />,
    caption: 'A 5, 0, 8, 2 kártyákból a legnagyobb négyjegyű szám a 8520, a legkisebb pedig a 2058 (nem a 0258!).',
  },
  {
    type: 'rule',
    title: 'Stratégia számképzéshez és számjegyes feltételekhez',
    body: `1. **Első jegy soha nem lehet 0** (kétjegyű szám 10-től, háromjegyű 100-tól, négyjegyű 1000-től kezdődik).
2. **Legnagyobb szám:** tedd a **legnagyobb** elérhető jegyet a legnagyobb helyi értékre (balra), és haladj csökkenő sorrendben.
3. **Legkisebb szám:** tedd a **legkisebb nem nulla** jegyet az első helyre, a **0-t rögtön a második helyre**, utána növekvő sorrendben a többit.
4. **Páros / páratlan feltétel:** előbb **rögzítsd az utolsó (egyesek) jegyét**! Legnagyobb pároshoz a lehető **legkisebb páros** jegyet tartogasd a végére (hogy a nagy jegyek elöl maradhassanak); legkisebb pároshoz a **legnagyobb páros** jegyet tedd a végére.
5. **Különböző számjegyek vagy ismétlés megengedett?** Mindig olvasd el pontosan, hogy egy számjegy szerepelhet-e többször!`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `**Számjegyek összege és szorzata:** gyakori kérdés, hogy „melyik a legkisebb háromjegyű szám, amelynek számjegyei összege 20?”.
- **Legkisebb szám** adott jegyösszeghez: hátulról töltsd fel **9-esekkel**, hogy az első jegy a lehető legkisebb maradhasson! Összeg = 20 → $2 + 9 + 9 = 20$, tehát **299** (ha különböző jegyek kellenek: $3 + 8 + 9 = 20$ → **389**).
- **Legnagyobb szám** adott jegyösszeghez: elölről töltsd fel **9-esekkel**, a végére maradhat 0 is! Összeg = 20 → **992** (különböző jegyekkel: **983**).`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <DigitSlots
        slots={[
          { header: 'százasok', value: '1–9', note: '0 nem lehet!', accent: 'rose' },
          { header: 'tízesek', value: '0–9', note: 'bármi lehet', accent: 'indigo' },
          { header: 'egyesek', value: '0, 2, 4, 6, 8', note: 'csak páros', accent: 'purple' },
        ]}
        footer="Mindig a legkötöttebb rekeszekkel (első és utolsó) kezdj!"
      />
    ),
    caption: 'A rekeszes gondolkodás segít, hogy egyetlen feltételt se felejts ki.',
  },

  // ── 6. Két- és háromjegyű számok szerkezete ────────────────
  { type: 'section', title: 'Két- és háromjegyű számok szerkezete', levels: NYOLCADIK },
  {
    type: 'definition',
    term: 'Helyiértékes (algebrai) alak',
    levels: NYOLCADIK,
    body: `Ha egy kétjegyű szám tízesjegye $a$ ($1 \\le a \\le 9$), egyesjegye $b$ ($0 \\le b \\le 9$), akkor a szám értéke **nem** $a \\cdot b$, hanem:
$$
\\overline{ab} = 10a + b
$$
Ugyanígy egy háromjegyű szám ($1 \\le a \\le 9$, $0 \\le b, c \\le 9$):
$$
\\overline{abc} = 100a + 10b + c
$$`,
  },
  {
    type: 'rule',
    title: 'Számjegyek felcserélése',
    levels: NYOLCADIK,
    body: `Ha egy $\\overline{ab}$ kétjegyű szám jegyeit felcseréljük, a $\\overline{ba} = 10b + a$ számot kapjuk. A kettő különbsége és összege mindig szép alakra hozható:
$$
\\overline{ab} - \\overline{ba} = (10a + b) - (10b + a) = 9a - 9b = 9(a - b)
$$
$$
\\overline{ab} + \\overline{ba} = (10a + b) + (10b + a) = 11(a + b)
$$
*Következmény:* egy kétjegyű szám és a fordítottja különbsége **mindig osztható 9-cel**, az összegük pedig **mindig osztható 11-gyel**! (Háromjegyű számnál $\\overline{abc} - \\overline{cba} = 99(a - c)$.)`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Számjegyes feltételekkel megadott számok megszámolása:** ha azt kérdezik, *hány* olyan szám van, amely teljesít egy feltételt, dolgozz **rendszeresen** (esetszétválasztással, pl. az első jegy szerint növekvő sorrendben) vagy **rekeszenkénti szorzással**, így biztosan nem hagysz ki egyet sem és nem számolsz duplán.`,
  },

  // ── Összefoglalás ──────────────────────────────────────────
  { type: 'summary', levels: NEGYEDIK, items: SUMMARY_NEGYEDIK },
  { type: 'summary', levels: HATODIK, items: SUMMARY_FELSO },
  {
    type: 'summary',
    levels: NYOLCADIK,
    items: [
      ...SUMMARY_FELSO,
      `**Helyiértékes alak:** $\\overline{ab} = 10a + b$, $\\overline{abc} = 100a + 10b + c$; felcserélésnél $\\overline{ab} - \\overline{ba} = 9(a - b)$, $\\overline{ab} + \\overline{ba} = 11(a + b)$.`,
      `**Megszámolásnál** mindig haladj szisztematikusan (pl. első jegy szerint) vagy szorozd össze a rekeszek lehetőségeit.`,
    ],
  },

  // ── Villámellenőrzés ───────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `A **54 782** számban mennyi a **7-es** számjegy **valódi értéke**?`,
        options: ['7', '100', '700'],
        correct: 2,
        feedback: `A 7-es a százasok helyén áll: alaki értéke 7, helyi értéke 100, valódi értéke $7 \\cdot 100 = 700$.`,
      },
      {
        question: `Melyik szám a „harmincezer-negyvenkettő” számjegyekkel leírva?`,
        options: ['3042', '30 042', '30 420'],
        correct: 1,
        feedback: `3 tízezres, 0 ezres, 0 százas, 4 tízes, 2 egyes → **30 042**. A százasok helyén lévő 0-t nem szabad kihagyni!`,
      },
      {
        question: `Melyik két szám a **600** **százas számszomszédai**?`,
        levels: NEGYEDIK,
        options: ['500 és 700', '599 és 601', '600 és 700'],
        correct: 0,
        feedback: `A 600 maga is kerek százas, ezért a százas számszomszédai a tőle 100-zal kisebb és 100-zal nagyobb kerek százas: **500 és 700**.`,
      },
      {
        question: `A **3, 0, 7, 1** számkártyákból (mindet egyszer használva) melyik a **legkisebb** négyjegyű szám?`,
        levels: NEGYEDIK,
        options: ['0137', '1307', '1037'],
        correct: 2,
        feedback: `Négyjegyű szám nem kezdődhet 0-val! Az első helyre a legkisebb nem nulla jegy (1) kerül, a 0 rögtön a második helyre: **1037**.`,
      },
      {
        question: `A **14,085** számban melyik számjegy áll a **századok** helyén?`,
        levels: FELSO,
        options: ['0', '8', '5'],
        correct: 1,
        feedback: `A tizedesvessző után: 0 a tizedek, **8 a századok**, 5 az ezredek helyén áll.`,
      },
      {
        question: `Mennyi $6{,}04 \\cdot 1000$?`,
        levels: FELSO,
        options: ['604', '6040', '60 400'],
        correct: 1,
        feedback: `1000-rel szorozva a tizedesvessző 3 hellyel jobbra tolódik: $6{,}04 \\to 60{,}4 \\to 604 \\to 6040$.`,
      },
      {
        question: `Egy kétjegyű szám számjegyeit felcseréljük, így az eredetinél **27-tel nagyobb** számot kapunk. Mennyivel nagyobb az egyesjegye a tízesjegyénél?`,
        levels: NYOLCADIK,
        options: ['3-mal', '9-cel', '2-vel'],
        correct: 0,
        feedback: `$\\overline{ba} - \\overline{ab} = 9(b - a) = 27 \\implies b - a = 3$.`,
      },
      {
        question: `Melyik a **legkisebb** háromjegyű szám, amelynek számjegyei összege **19**?`,
        levels: NYOLCADIK,
        options: ['199', '289', '189'],
        correct: 0,
        feedback: `Hátulról töltjük fel 9-esekkel: $1 + 9 + 9 = 19$, tehát **199** (nem volt kikötve, hogy különböző jegyek legyenek!).`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Lépésenként megoldott példák az alapoktól a felvételi feladatokig, számkártyákkal, tizedes törtekkel és pontozott vizsgafeladatokkal.`,
  },
];
