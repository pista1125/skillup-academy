import type { ExamType, LessonBlock } from '../../../types';
import {
  DecimalShift,
  DigitCards,
  DigitSlots,
  DigitValueBreakdown,
  NeighborLine,
  NumberLinePlot,
  PlaceValueGrouping,
  PlaceValueTable,
  RomanNumeralsChart,
} from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];
const ALSO_KOZEP: ExamType[] = ['8-osztaly', '6-osztaly'];

const SUMMARY_NEGYEDIK = [
  `**Tízes számrendszer és hármas tagolás:** minden helyi érték az előző **tízszerese** (1, 10, 100, 1000, 10 000, 100 000). A nagy számokat jobbról hármasával tagoljuk, és minden hiányzó helyre **0**-t írunk.`,
  `**Három érték:** egy számjegy **alaki értéke** maga a jegy, **helyi értéke** a hely (1, 10, 100, …), **valódi értéke** a kettő szorzata (a 47 385-ben a 7-es: alaki 7, helyi 1000, valódi 7000).`,
  `**Számszomszédok:** az egyes szomszédok 1-gyel, a tízes/százas/ezres szomszédok az a két kerek szám, amelyek közé a szám esik. Kerek szám szomszédai a tőle balra és jobbra lévő kerek számok (a 350 tízes szomszédai: 340 és 360).`,
  `**Római számok és számegyenes:** az I, V, X, L, C, D, M jelekből állnak; egy jel legfeljebb háromszor ismételhető; kivonásnál kisebb jel áll a nagyobb előtt (IV, IX, XL, XC, CD, CM). Számegyenesen előbb mindig az **egy beosztás** értékét számold ki!`,
  `**Számképzés és számjegyes feltételek:** legnagyobbhoz **csökkenő**, legkisebbhez **növekvő** sorrendbe tesszük a jegyeket — többjegyű szám **nem kezdődhet 0-val**! Páros/páratlan feltételnél az **egyesek** jegyével kezdj.`,
];

const SUMMARY_FELSO = [
  `**Helyiérték-táblázat és hármas tagolás:** az egész részben balra haladva minden helyi érték **10-szerese** az előzőnek (e, t, sz | E, tE, szE | M, tM, szM | Mrd), a tizedesvesszőtől jobbra pedig **tizedrésze** (tized, század, ezred, tízezred).`,
  `**Alaki, helyi, valódi érték:** $\\text{valódi érték} = \\text{alaki érték} \\cdot \\text{helyi érték}$. Egy szám a számjegyei valódi értékeinek összege.`,
  `**Helyiérték-eltolódás:** 10-zel, 100-zal, 1000-rel szorozva a tizedesvessző 1, 2, 3 hellyel **jobbra**, osztva **balra** tolódik.`,
  `**Számszomszédok:** mindig szigorúan kisebb és szigorúan nagyobb kerek számok (a 2400 százas szomszédai a 2300 és a 2500).`,
  `**Számjegyek összege és szorzata:** adott összeghez legkisebb számot hátulról **9-esekkel**, legnagyobbat elölről **9-esekkel** építünk; szorzatnál egyjegyű szorzótényezőkre bontunk. Megszámolásnál a **legkötöttebb** rekeszekkel kezdj!`,
];

/**
 * 3.1 Számok és helyi érték – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const helyiertekTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `A 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 **tíz számjeggyel** bármilyen nagy számot le tudunk írni — attól függően, **hová** kerül egy jegy. A 43 és a 34 ugyanabból a két jegyből áll, mégis más számot jelent. Ebben a leckében megtanulod, hogyan épülnek fel a számok a **helyiérték-táblázatban**, hogyan tagoljuk a nagy számokat, mi a különbség az **alaki, helyi és valódi érték** között, hogyan olvasunk **római számokat** és **számegyenest**, és hogyan oldunk meg **számkártyás, számjegyes** felvételi feladatokat.`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `A felvételin a számok szerkezete és a helyi érték gyakran ad gyorsan megszerezhető pontokat — és ugyanilyen könnyű rajtuk elcsúszni egy kihagyott 0 vagy egy félreolvasott feltétel miatt. Ebben a leckében áttekintjük a **nagy számok hármas tagolását** és a **tizedes törtek** helyi értékeit, a **számszomszédokat**, a **számjegyes feltételekkel** megadott számok keresését és megszámolását, valamint a 8. osztályban elengedhetetlen **helyiértékes (algebrai) felírást** is.`,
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
    body: `Fontos a **számjegy** és a **szám** közötti különbség: számjegyből összesen tíz van (0–9), ezekből építjük fel a számokat. Egy számjegyet a benne lévő helye szerint nevezzük el: a 347 085-ben a **0** azt jelzi, hogy a százasok helyén „nincs” százas, mégis őrzi a helyet a 7 ezres és a 8 tízes között.`,
  },

  // ── 2. Nagy számok írása, olvasása és hármas tagolása ──────
  { type: 'section', title: 'Nagy számok írása, olvasása és hármas tagolása' },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `A négy-, öt- és hatjegyű számokat hátulról (jobbról) **hármasával** tagoljuk egy szóközzel, hogy könnyebb legyen kiolvasni őket:
- a jobb oldali három jegy az **egyesek csoportja** (százasok, tízesek, egyesek: **sz, t, e**);
- a tőle balra álló csoport az **ezresek csoportja** (százezresek, tízezresek, ezresek: **szE, tE, E**).

*Példa:* a **60 408** két csoportja: **60** (ezresek) és **408** (egyesek), kiolvasva: *hatvanezer-négyszáznyolc*.`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `A többjegyű számokat jobbról balra **hármas csoportokra** bontjuk szóközzel. Minden csoportban ugyanaz a belső rend ismétlődik (**százas, tízes, egyes**):
- **egyesek csoportja:** egyesek (e), tízesek (t), százasok (sz)
- **ezresek csoportja:** ezresek (E), tízezresek (tE), százezresek (szE)
- **milliók csoportja:** milliók (M), tízmilliók (tM), százmilliók (szM)
- **milliárdok csoportja:** milliárdok (Mrd), tízmilliárdok (tMrd), százmilliárdok (szMrd) …

*Példa:* a **40 305 070** kiolvasva: *negyvenmillió-háromszázötezer-hetven*.`,
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: (
      <PlaceValueGrouping
        groups={[
          { name: 'ezresek', digits: ' 60', sublabels: ['szE', 'tE', 'E'], accent: 'indigo' },
          { name: 'egyesek', digits: '408', sublabels: ['sz', 't', 'e'], accent: 'emerald' },
        ]}
        footer="60 408 = hatvanezer-négyszáznyolc (a piros szaggatott 0-k őrzik a helyet!)"
      />
    ),
    caption: 'A szóköz az ezresek és az egyesek csoportját választja el. Az egyesek csoportjában mindig 3 jegy áll.',
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <PlaceValueGrouping />,
    caption: 'Hármas tagolás a milliókig: a szaggatott piros keret jelzi a „helyőrző” 0-kat, amelyeket nem ejtünk ki, de kötelező leírni.',
  },
  {
    type: 'tip',
    title: 'Olvasd és írd a számot hátulról tagolva!',
    body: `Ha szöveggel megadott számot kell leírnod (például *„hárommillió-tizenkettő”*), először rajzolj **hármas rekeszeket**: \`_ _ _ | _ _ _ | _ _ _\`. Töltsd ki balról a hallott szavakat, majd **minden belső csoportot egészíts ki elölről 0-kkal háromjegyűre**: \`3 | 000 | 012\` → **3 000 012**.`,
  },
  {
    type: 'mistake',
    title: 'A „láthatatlan” 0-k kihagyása számírásnál',
    wrong: `„Húszezer-ötvenhat = 2056.”`,
    why: `A 2056 csak *kettőezer*-ötvenhat, mert a **százasok** helyére nem került 0. Az ezres csoport után **mindig három jegynek** kell állnia (százasok, tízesek, egyesek).`,
    right: `Húszezer-ötvenhat = **20 056** (2 tízezres, 0 ezres, 0 százas, 5 tízes, 6 egyes).`,
  },

  // ── 3. Alaki érték, helyi érték, valódi érték ──────────────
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

  // ── 4. Számok összehasonlítása és számszomszédok ───────────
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

  // ── 5. Római számok és számegyenes ─────────────────────────
  { type: 'section', title: 'Római számok és számegyenes', levels: ALSO_KOZEP },
  {
    type: 'definition',
    term: 'Római számok',
    levels: ALSO_KOZEP,
    body: `A római számokat **hét betűvel** írjuk, amelyekhez rögzített érték tartozik (nincs helyi érték és nincs 0!):
- **I** $= 1$, **V** $= 5$, **X** $= 10$, **L** $= 50$, **C** $= 100$, **D** $= 500$, **M** $= 1000$.`,
  },
  {
    type: 'figure',
    levels: ALSO_KOZEP,
    figure: <RomanNumeralsChart />,
    caption: 'A 7 római alapjel és a 6 megengedett kivonásos pár. Más kivonás (pl. IC vagy VL) nem szabályos!',
  },
  {
    type: 'rule',
    title: 'A római számírás szabályai',
    levels: ALSO_KOZEP,
    body: `1. **Összeadás:** ha a jelek balról jobbra csökkennek (vagy egyenlők), az értéküket **összeadjuk**: $\\text{MDCLXVI} = 1000 + 500 + 100 + 50 + 10 + 5 + 1 = 1666$.
2. **Ismétlési korlát:** az **I, X, C, M** jelek egymás után **legfeljebb 3-szor** állhatnak (pl. $\\text{XXX} = 30$), a **V, L, D** pedig **egyszer sem** ismételhető (hiszen $\\text{VV} = \\text{X}$).
3. **Kivonás:** ha egy **kisebb** értékű jel közvetlenül egy **nagyobb** előtt áll, akkor kivonjuk belőle — de csak ez a **6 pár** létezik:
   - $\\text{IV} = 4$, $\\text{IX} = 9$ (az I csak V és X előtt állhat);
   - $\\text{XL} = 40$, $\\text{XC} = 90$ (az X csak L és C előtt állhat);
   - $\\text{CD} = 400$, $\\text{CM} = 900$ (a C csak D és M előtt állhat).

*Példa:* $\\text{MCMXCIV} = 1000 + \\text{CM}(900) + \\text{XC}(90) + \\text{IV}(4) = \\mathbf{1994}$.`,
  },
  {
    type: 'mistake',
    title: 'Négy egyforma jel vagy tiltott kivonás',
    levels: ALSO_KOZEP,
    wrong: `„49 római számokkal: $\\text{IL}$, a 40 pedig $\\text{XXXX}$.”`,
    why: `Egy jel legfeljebb **háromszor** ismételhető ($\\text{XXXX}$ tilos), és az I nem állhat L előtt ($\\text{IL}$ is tilos). A számot mindig **helyi értékenként** (tízesek + egyesek) írjuk fel!`,
    right: `$40 = \\text{XL}$, $9 = \\text{IX}$, tehát $49 = \\mathbf{XLIX}$.`,
  },
  {
    type: 'rule',
    title: 'Számegyenes leolvasása és beosztása',
    levels: ALSO_KOZEP,
    body: `Ha egy számegyenesen pontot kell leolvasni vagy elhelyezni, mindig ebben a sorrendben haladj:
1. Nézd meg két **megnevezett osztásvonal** különbségét!
2. Számold meg, **hány egyenlő részre** (közre — nem vonásra!) van osztva a szakasz!
3. Oszd el a különbséget a részek számával: így megkapod **egy kis lépésköz** értékét.

*Példa:* a 100 és a 200 közötti távolság 5 egyenlő részre van osztva → egy osztásköz $(200 - 100) : 5 = \\mathbf{20}$.`,
  },
  {
    type: 'figure',
    levels: ALSO_KOZEP,
    figure: (
      <NumberLinePlot
        from={100}
        to={220}
        step={20}
        majorStep={100}
        labels={[
          { value: 100, label: '100' },
          { value: 200, label: '200' },
        ]}
        marks={[
          { value: 140, label: 'A = 140' },
          { value: 180, label: 'B = 180', highlight: true },
        ]}
        subtitle="100-tól 200-ig 5 köz van → 1 osztásköz = 100 : 5 = 20"
      />
    ),
    caption: 'Mindig a két feliratozott osztás közötti közöket számold meg: 5 köz = 100 egység, tehát minden kis vonás +20.',
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `**6. osztályban tizedes törtek is megjelennek a számegyenesen:** ha a 0 és az 1 között 10 egyenlő köz van, akkor egy osztásköz $1 : 10 = \\mathbf{0{,}1}$ (tized). Ha a 2,4 és a 2,5 között van 5 köz, akkor egy osztásköz $0{,}1 : 5 = \\mathbf{0{,}02}$ (két század)!`,
  },

  // ── 6. Helyi érték a tizedes törteknél ─────────────────────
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

  // ── 7. Számképzés számkártyákból és számjegyes feltételek ──
  { type: 'section', title: 'Számképzés számkártyákból és számjegyes feltételek' },
  {
    type: 'text',
    body: `A felvételi egyik legkedveltebb feladattípusa: adott néhány **számkártya** (vagy feltétel a számjegyekre), és ki kell rakni belőlük a **legnagyobb**, a **legkisebb**, esetleg a **legnagyobb páros** számot.`,
  },
  {
    type: 'figure',
    figure: <DigitCards digits={['5', '0', '8', '2']} highlightIndices={[1]} caption="Vigyázat: a 0 nem kerülhet az első helyre!" />,
    caption: 'Az 5, 0, 8, 2 kártyákból a legnagyobb négyjegyű szám a 8520, a legkisebb pedig a 2058 (nem a 0258!).',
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

  // ── 8. Számjegyek összege, szorzata és megszámolás ────────
  { type: 'section', title: 'Számjegyek összege, szorzata és megszámolás' },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `Gyakran keresünk olyan számot, amelynek adott a **számjegyei összege** vagy **szorzata**:
- **Összeg = 8** kétjegyű számoknál: sorold fel az első jegy szerint növekvő sorrendben, hogy egy se maradjon ki! ($17, 26, 35, 44, 53, 62, 71, 80$ — összesen **8** darab; a 08 nem kétjegyű!)
- **Szorzat = 12** kétjegyű számoknál: gondold végig, mely két egyjegyű szám szorzata 12: $2 \\cdot 6 = 12$ és $3 \\cdot 4 = 12$ → **26, 34, 43, 62** (a $1 \\cdot 12$ nem jó, mert a 12 nem számjegy!).`,
  },
  {
    type: 'rule',
    title: 'Legkisebb és legnagyobb szám adott összeghez vagy szorzathoz',
    levels: FELSO,
    body: `- **Legkisebb szám adott jegyösszeghez:** hátulról (az egyesektől) töltsd fel **9-esekkel**, hogy az első jegy a lehető legkisebb maradhasson! Összeg = 20 → $2 + 9 + 9 = 20$, tehát **299** (ha különböző jegyek kellenek: $3 + 8 + 9 = 20$ → **389**).
- **Legnagyobb szám adott jegyösszeghez:** elölről töltsd fel **9-esekkel**, a végére maradhat 0 is! Összeg = 20 → **992** (különböző jegyekkel: **983**).
- **Adott jegyszorzatnál:** először bontsd fel a szorzatot **egyjegyű** tényezőkre (a 0 nem szerepelhet, ha a szorzat nem 0!). A legkisebb számhoz növekvő, a legnagyobbnak csökkenő sorrendbe állítsd a kiválasztott jegyeket.`,
  },
  {
    type: 'figure',
    figure: (
      <DigitSlots
        slots={[
          { header: 'százasok', value: '1–9', note: '0 nem lehet!', accent: 'rose' },
          { header: 'tízesek', value: '0–9', note: 'bármi lehet', accent: 'indigo' },
          { header: 'egyesek', value: '0, 2, 4, 6, 8', note: 'csak páros', accent: 'purple' },
        ]}
        footer="Megszámolásnál mindig a legkötöttebb rekeszekkel (első és utolsó) kezdj!"
      />
    ),
    caption: 'A rekeszes gondolkodás segít, hogy egyetlen feltételt se felejts ki.',
  },
  {
    type: 'tip',
    title: 'Különböző jegyek vs. szabad ismétlés — és az 1-es trükk szorzatnál',
    body: `Mindig ellenőrizd a két leggyakoribb csapdát:
1. Ha a feladat **nem** írja, hogy „különböző számjegyek”, akkor egy jegy többször is előfordulhat (pl. **299** vagy **229**).
2. Ha a számjegyek **szorzata** adott (pl. 24), ne feledd az **1-es** számjegyet sem! A $24 = 8 \\cdot 3 \\cdot 1$ háromjegyűként megadja a **831**-et is, pedig két tényezőből ($8 \\cdot 3$) csak kétjegyű szám lenne.`,
  },

  // ── 9. Két- és háromjegyű számok szerkezete ────────────────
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
  {
    type: 'summary',
    levels: HATODIK,
    items: [
      ...SUMMARY_FELSO,
      `**Római számok és számegyenes:** a 7 alapjel (I, V, X, L, C, D, M) és a 6 kivonásos pár (IV, IX, XL, XC, CD, CM) mellett számegyenesen mindig az **egy beosztás** értékével kezdj.`,
    ],
  },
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
        question: `Melyik szám a **„négymillió-hatvanezer-nyolc”** számjegyekkel leírva?`,
        levels: FELSO,
        options: ['4 060 008', '4 600 008', '4 060 080'],
        correct: 0,
        feedback: `Hármas tagolással: milliók \`4\`, ezresek \`060\`, egyesek \`008\` → **4 060 008**.`,
      },
      {
        question: `Melyik római szám jelent **94**-et?`,
        levels: ALSO_KOZEP,
        options: ['XCVI', 'XCIV', 'LXXXXIV'],
        correct: 1,
        feedback: `$90 = \\text{XC}$, $4 = \\text{IV}$, tehát $94 = \\mathbf{XCIV}$. Az $\\text{XCVI} = 96$, a négy egyforma $\\text{XXXX}$ pedig szabálytalan.`,
      },
      {
        question: `Egy számegyenesen a **200** és a **300** közötti szakasz **5** egyenlő részre van osztva. Mennyi egy osztásköz értéke?`,
        levels: ALSO_KOZEP,
        options: ['10', '20', '25'],
        correct: 1,
        feedback: `A különbség $300 - 200 = 100$, ezt osztjuk 5 egyenlő részre: $100 : 5 = \\mathbf{20}$.`,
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
    body: `Lépésenként megoldott példák az alapoktól a felvételi feladatokig, római számokkal, számegyenessel, számkártyákkal, tizedes törtekkel és pontozott vizsgafeladatokkal.`,
  },
];
