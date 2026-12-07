import React from 'react';
import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  NormalFormAnatomyFigure,
  DecimalShiftFigure,
  SiPrefixScaleFigure,
  RoundingIntervalFigure,
  ScientificOpsCompareFigure,
  AreaVolumeUnitsFigure,
  AbsRelErrorBarFigure,
  ErrorPropagationRectFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

export const normalalakKerekitesTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body:
      'Középszinten a normálalak, a kerekítés és a mértékegység-átváltás szinte minden feladatsorban felbukkan: az I. részben önálló 2–3 pontos kérdésként, a II. rész szöveges és geometriai feladataiban pedig a pontos számolás és a végeredmény ésszerű kerekítése miatt ér értékes pontokat.',
    typicalTasks: [
      'Nagy vagy nagyon kicsi szám (pl. csillagászati távolság, baktérium mérete) felírása normálalakban.',
      'Műveletek (szorzás, osztás, összeadás, hatványozás) elvégzése normálalakú számokkal, végeredmény normálalakban.',
      'Mértékegység-átváltás SI-prefixumokkal, illetve terület- és térfogategységek között ($\\text{m}^2$, $\\text{cm}^2$, $\\text{dm}^3$, liter).',
      'Adott helyiértékre vagy értékes jegyre kerekítés, valamint szöveges feladat végeredményének ésszerű becslése és kerekítése.',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body:
      'Emelt szinten a középszintű normálalak-, kerekítés- és mértékegység-tudáson túl a **közelítő értékekkel való számolás és a hibaterjedés** szemléletes kezelése jelenik meg. Különösen fontos tudni, hogyan terjed a mérési vagy kerekítési pontatlanság összeadásnál, kivonásnál, szorzásnál és osztásnál.',
    typicalTasks: [
      'Kerekített adat (pl. $3{,}4\\text{ cm}$) lehetséges valódi értékeinek intervalluma ($[3{,}35;\\, 3{,}45[$).',
      'Abszolút és relatív hiba (százalékos hiba) kiszámítása és értelmezése.',
      'Geometriai vagy fizikai mennyiség (kerület, terület, térfogat, sűrűség, sebesség) legkisebb és legnagyobb lehetséges értékének meghatározása.',
      'Közbenső kerekítés okozta eltérés elemzése összetett számításokban.',
    ],
  },
  {
    type: 'text',
    body:
      'A természettudományokban és a mindennapi adatokban gyakran találkozunk óriási számokkal (a Föld–Nap távolság kb. $150\\,000\\,000\\text{ km}$) vagy parányi értékekkel (egy vörösvértest átmérője kb. $0{,}0000075\\text{ m}$). Ezeket körülményes sok nullával leírni, és könnyű eltéveszteni egy helyiértéket. A **normálalak** egységes, áttekinthető formát ad, a **kerekítés** és a **becslés** pedig segít megőrizni a valósághű pontosságot.',
  },

  // ── 1. szakasz ──────────────────────────────────────────────
  {
    type: 'section',
    title: 'A normálalak fogalma',
  },
  {
    type: 'definition',
    term: 'Pozitív szám normálalakja',
    body:
      'Egy pozitív valós szám **normálalakja** az\n\n$$a \\cdot 10^k$$\n\nszorzat, ahol $1 \\le a < 10$ (az $a$ tényező egész része pontosan egy, nullától különböző számjegy), és $k \\in \\mathbb{Z}$ egész szám (a $10$-es hatvány kitevője, más néven a szám **nagyságrendje**).',
  },
  {
    type: 'figure',
    figure: <NormalFormAnatomyFigure />,
    caption: 'A normálalak két része: az $1 \\le a < 10$ alakadó tényező (mantissza) és a $10^k$ nagyságrend.',
  },
  {
    type: 'rule',
    title: 'Mikor normálalak, és mikor NEM az?',
    body:
      '- **Normálalak:** $1 \\cdot 10^5$, $3{,}75 \\cdot 10^6$, $9{,}99 \\cdot 10^{-4}$, $4{,}2 \\cdot 10^0$ (mert $1 \\le a < 10$ és $k \\in \\mathbb{Z}$).\n' +
      '- **Nem normálalak:** $12{,}5 \\cdot 10^4$ (mert $12{,}5 \\ge 10$), $0{,}45 \\cdot 10^{-3}$ (mert $0{,}45 < 1$), $10 \\cdot 10^2$ (mert $a$ nem lehet $10$!).\n' +
      '- **Negatív szám esetén:** az előjel a normálalak elé kerül, például $-4{,}8 \\cdot 10^5$, ahol $1 \\le |a| < 10$.',
  },
  {
    type: 'tip',
    title: 'Gyors ellenőrzés: pontosan egy nem nulla jegy a vessző előtt!',
    body:
      'Ha a tizedesvessző előtt $0$ áll (pl. $0{,}8 \\cdot 10^5$), vagy két számjegy áll (pl. $14 \\cdot 10^3$), akkor a szám még **nincs** normálalakban. Korrigálni kell, mielőtt leírod a végeredményt!',
  },

  // ── 2. szakasz ──────────────────────────────────────────────
  {
    type: 'section',
    title: 'Átírás normálalakra és tizedes alakra',
  },
  {
    type: 'text',
    body:
      'A tizedes tört és a normálalak közötti átváltás lényege a tizedesvessző eltolása: minden egy helyiértéknyi eltolás egy $10$-zel való szorzásnak vagy osztásnak felel meg.',
  },
  {
    type: 'figure',
    figure: <DecimalShiftFigure />,
    caption: 'Nagy számoknál ($>10$) a kitevő pozitív, $0$ és $1$ közötti számoknál negatív.',
  },
  {
    type: 'rule',
    title: 'Átírás normálalakra – kétirányú szabály',
    body:
      '1. **Ha $x \\ge 10$ (nagy szám):** a tizedesvesszőt **balra** toljuk az első nem nulla számjegy mögé. Hány helyiértéket léptünk balra? Ez lesz a **pozitív** $k$ kitevő.\n' +
      '   - Példa: $48\\,500 = 4{,}85 \\cdot 10^4$ (4 lépés balra).\n' +
      '2. **Ha $0 < x < 1$ (kis szám):** a tizedesvesszőt **jobbra** toljuk az első nem nulla számjegy mögé. Hány helyiértéket léptünk jobbra? Ennek az ellentettje lesz a **negatív** $k$ kitevő.\n' +
      '   - Példa: $0{,}00062 = 6{,}2 \\cdot 10^{-4}$ (4 lépés jobbra; a vezető nullák száma a tizedesvessző előtti nullával együtt szintén $4$!).\n' +
      '3. **Ha $1 \\le x < 10$:** a kitevő $k = 0$, például $7{,}3 = 7{,}3 \\cdot 10^0$.',
  },
  {
    type: 'rule',
    title: 'Nem szabályos alak korrigálása (egyensúly-elv)',
    body:
      'Ha egy számítás végén $a \\cdot 10^k$ alakot kapsz, ahol $a$ nem esik az $[1;\\, 10[$ intervallumba, alkalmazd az **egyensúly-elvet**: ha $a$-t $10$-zel osztod (kisebb lesz), akkor a $10^k$ kitevőjét $1$-gyel növeld, és fordítva!\n\n' +
      '- $24{,}5 \\cdot 10^5 = (2{,}45 \\cdot 10^1) \\cdot 10^5 = 2{,}45 \\cdot 10^6$\n' +
      '- $0{,}038 \\cdot 10^{-2} = (3{,}8 \\cdot 10^{-2}) \\cdot 10^{-2} = 3{,}8 \\cdot 10^{-4}$\n' +
      '- $650 \\cdot 10^{-7} = (6{,}5 \\cdot 10^2) \\cdot 10^{-7} = 6{,}5 \\cdot 10^{-5}$',
  },
  {
    type: 'tip',
    title: 'Vezető nullák trükkje negatív kitevőnél',
    body:
      'A $0{,}00062 = 6{,}2 \\cdot 10^{-4}$ számban összesen **4 darab nulla** áll az első nem nulla jegy ($6$) előtt (beleértve a tizedesvessző előtti nullát is!). Ez mindig egyenlő $|k|$-val: $10^{-5}$-nél $5$ nulla ($0{,}0000\\dots$), $10^{-1}$-nél $1$ nulla ($0{,}\\dots$).',
  },

  // ── 1. gyors önellenőrzés ───────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: 'Melyik felírás szabályos normálalak?',
        options: ['$10{,}2 \\cdot 10^3$', '$0{,}95 \\cdot 10^{-2}$', '$1{,}05 \\cdot 10^{-7}$'],
        correct: 2,
        feedback:
          'Normálalaknál $1 \\le a < 10$ kell. Az $1{,}05 \\cdot 10^{-7}$ megfelel ennek; a $10{,}2$ túl nagy, a $0{,}95$ pedig $1$-nél kisebb.',
      },
      {
        question: 'Mennyi a $0{,}000047$ szám normálalakja?',
        options: ['$4{,}7 \\cdot 10^{-4}$', '$4{,}7 \\cdot 10^{-5}$', '$47 \\cdot 10^{-6}$'],
        correct: 1,
        feedback:
          'A tizedesvesszőt $5$ helyiértékkel toljuk jobbra ($5$ nulla áll a $4$-es előtt), így $0{,}000047 = 4{,}7 \\cdot 10^{-5}$.',
      },
      {
        question: 'Írd át normálalakra a $320 \\cdot 10^{-6}$ számot!',
        options: ['$3{,}2 \\cdot 10^{-4}$', '$3{,}2 \\cdot 10^{-8}$', '$32 \\cdot 10^{-5}$'],
        correct: 0,
        feedback:
          'Mivel $320 = 3{,}2 \\cdot 10^2$, ezért $320 \\cdot 10^{-6} = 3{,}2 \\cdot 10^2 \\cdot 10^{-6} = 3{,}2 \\cdot 10^{-4}$.',
      },
    ],
  },

  // ── 3. szakasz ──────────────────────────────────────────────
  {
    type: 'section',
    title: 'Műveletek normálalakú számokkal és számológép-használat',
  },
  {
    type: 'text',
    body:
      'A normálalak egyik legnagyobb előnye, hogy a szorzás, osztás és hatványozás a hatványazonosságokkal rendkívül egyszerűvé válik – sokszor még számológép nélkül is gyorsabb és biztonságosabb, mint sok nullával bajlódni.',
  },
  {
    type: 'figure',
    figure: <ScientificOpsCompareFigure />,
    caption: 'Szorzásnál és osztásnál a kitevőkkel külön műveletet végzünk; összeadásnál és kivonásnál viszont közös kitevőre kell hozni!',
  },
  {
    type: 'rule',
    title: 'Szorzás, osztás, hatványozás normálalakban',
    body:
      'Legyen két szám $a \\cdot 10^m$ és $b \\cdot 10^n$.\n\n' +
      '- **Szorzás:** $(a \\cdot 10^m) \\cdot (b \\cdot 10^n) = (a \\cdot b) \\cdot 10^{m+n}$\n' +
      '- **Osztás:** $\\dfrac{a \\cdot 10^m}{b \\cdot 10^n} = \\dfrac{a}{b} \\cdot 10^{m-n}$\n' +
      '- **Hatványozás:** $(a \\cdot 10^m)^r = a^r \\cdot 10^{m \\cdot r}$\n\n' +
      'Mindegyik művelet végén ellenőrizd, hogy az elöl álló szám az $[1;\\, 10[$ intervallumba esik-e; ha nem, korrigáld a kitevőt!',
  },
  {
    type: 'rule',
    title: 'Összeadás és kivonás normálalakban',
    body:
      'Összeadni és kivonni csak **azonos $10$-es hatványú** tagokat lehet (kiemeléssel):\n\n' +
      '$$a \\cdot 10^m + b \\cdot 10^m = (a + b) \\cdot 10^m$$\n\n' +
      'Ha a kitevők eltérnek, írd át a kisebb kitevőjű tagot a nagyobb kitevőjűre:\n' +
      '$$5{,}4 \\cdot 10^6 + 8 \\cdot 10^5 = 5{,}4 \\cdot 10^6 + 0{,}8 \\cdot 10^6 = 6{,}2 \\cdot 10^6$$',
  },
  {
    type: 'tip',
    title: 'Számológép-használat: használd a ×10ˣ (EXP / EE) gombot!',
    body:
      'Tudományos számológépen a $4{,}2 \\cdot 10^{-5}$ számot **ne** úgy üsd be külön gombokkal, hogy `4.2` `×` `10` `xʸ` `(-)` `5`, mert osztásnál (pl. `1` `÷` `4.2` `×` `10⁻⁵`) a gép szorzásként külön kezeli a $10^{-5}$-öt, és rossz eredményt ad! Használd az erre való **`×10ˣ`** (vagy **`EXP`**, **`EE`**) gombot (azaz `4.2` `×10ˣ` `(-)` `5`): így a gép egyetlen összetartozó számnak tekinti. A kijelzőn megjelenő `3.6E-4` vagy `3.6×10⁻⁴` feliratot a dolgozatba mindig rendes matematikai alakban ($3{,}6 \\cdot 10^{-4}$) írd le!',
  },

  // ── 4. szakasz ──────────────────────────────────────────────
  {
    type: 'section',
    title: 'SI-prefixumok és mértékegységek átváltása',
  },
  {
    type: 'text',
    body:
      'A fizikai, kémiai és mindennapi szöveges érettségi feladatokban a mértékegységek előtagjai (SI-prefixumok) valójában $10$-es hatványokat rövidítenek. Ha ezeket hatványként írod át, minden átváltás egyetlen szorzássá egyszerűsödik.',
  },
  {
    type: 'figure',
    figure: <SiPrefixScaleFigure />,
    caption: 'A leggyakoribb SI-prefixumok $10^3$-os lépésközökkel. Közöttük hasznos még a deci ($10^{-1}$) és a centi ($10^{-2}$).',
  },
  {
    type: 'rule',
    title: 'Legfontosabb SI-előtagok és különleges váltószámok',
    body:
      '- **Kis egységek:** $\\text{d}$ (deci) $= 10^{-1}$, $\\text{c}$ (centi) $= 10^{-2}$, $\\text{m}$ (milli) $= 10^{-3}$, $\\mu$ (mikro) $= 10^{-6}$, $\\text{n}$ (nano) $= 10^{-9}$.\n' +
      '- **Nagy egységek:** $\\text{k}$ (kilo) $= 10^3$, $\\text{M}$ (mega) $= 10^6$, $\\text{G}$ (giga) $= 10^9$, $\\text{T}$ (tera) $= 10^{12}$.\n' +
      '- **Űrmérték és tömeg:** $1\\text{ l} = 1\\text{ dm}^3 = 10^{-3}\\text{ m}^3$, $1\\text{ ml} = 1\\text{ cm}^3$, $1\\text{ t} = 10^3\\text{ kg} = 10^6\\text{ g}$.\n' +
      '- **Terület:** $1\\text{ ha} = 10^4\\text{ m}^2 = 10^{-2}\\text{ km}^2$.\n' +
      '- **Sebesség:** $1\\text{ m/s} = 3{,}6\\text{ km/h}$ (tehát $\\text{km/h} \\to \\text{m/s}$ esetén $3{,}6$-tal osztunk!).',
  },
  {
    type: 'figure',
    figure: <AreaVolumeUnitsFigure />,
    caption: 'Területnél a hosszmérték-váltószám négyzetét, térfogatnál a köbét kell venni.',
  },
  {
    type: 'rule',
    title: 'Terület- és térfogategységek átváltása hatványozással',
    body:
      'Ha a hosszmértékek között $1\\text{ egység}_1 = 10^p\\text{ egység}_2$, akkor:\n\n' +
      '- **Területnél ($2\\text{D}$):** $1\\text{ egység}_1^2 = (10^p)^2 = 10^{2p}\\text{ egység}_2^2$\n' +
      '- **Térfogatnál ($3\\text{D}$):** $1\\text{ egység}_1^3 = (10^p)^3 = 10^{3p}\\text{ egység}_2^3$\n\n' +
      'Példa: $1\\text{ km} = 10^3\\text{ m}$, tehát $1\\text{ km}^2 = 10^6\\text{ m}^2$ és $1\\text{ km}^3 = 10^9\\text{ m}^3$. Hasonlóan $1\\text{ mm} = 10^{-3}\\text{ m}$, ezért $1\\text{ mm}^3 = 10^{-9}\\text{ m}^3$.',
  },
  {
    type: 'tip',
    title: 'Irány-ellenőrzés mértékegység-átváltásnál',
    body:
      'Mindig tedd fel a kérdést: **kisebb vagy nagyobb egységbe váltok?** Kisebb egységből **több** fér ki ugyanabba a mennyiségbe (szorozni kell $10$-es pozitív hatvánnyal), nagyobb egységből **kevesebb** (osztani kell). Így azonnal észreveszed, ha elrontottad a kitevő előjelét!',
  },

  // ── 2. gyors önellenőrzés ───────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: 'Mennyi $(4 \\cdot 10^5) \\cdot (5 \\cdot 10^{-2})$ normálalakban?',
        options: ['$2 \\cdot 10^3$', '$2 \\cdot 10^4$', '$20 \\cdot 10^3$'],
        correct: 1,
        feedback:
          '$(4 \\cdot 5) \\cdot 10^{5 + (-2)} = 20 \\cdot 10^3 = 2 \\cdot 10^4$. A $20 \\cdot 10^3$ még nincs normálalakban!',
      },
      {
        question: 'Hány $\\text{cm}^3$ egy $2{,}5\\text{ m}^3$-es tartály térfogata?',
        options: ['$2{,}5 \\cdot 10^4\\text{ cm}^3$', '$2{,}5 \\cdot 10^6\\text{ cm}^3$', '$2{,}5 \\cdot 10^9\\text{ cm}^3$'],
        correct: 1,
        feedback:
          'Mivel $1\\text{ m} = 10^2\\text{ cm}$, ezért $1\\text{ m}^3 = (10^2)^3 = 10^6\\text{ cm}^3$, tehát $2{,}5\\text{ m}^3 = 2{,}5 \\cdot 10^6\\text{ cm}^3$.',
      },
      {
        question: 'Mennyi $6 \\cdot 10^4 + 3 \\cdot 10^3$?',
        options: ['$9 \\cdot 10^7$', '$6{,}3 \\cdot 10^4$', '$9 \\cdot 10^4$'],
        correct: 1,
        feedback:
          'Közös kitevőre hozva: $6 \\cdot 10^4 + 0{,}3 \\cdot 10^4 = 6{,}3 \\cdot 10^4$. Összeadásnál a kitevőket sosem adjuk össze!',
      },
    ],
  },

  // ── 5. szakasz ──────────────────────────────────────────────
  {
    type: 'section',
    title: 'Kerekítés adott pontosságra és értékes jegyek',
  },
  {
    type: 'rule',
    title: 'A kerekítés szabálya adott helyiértékre',
    body:
      'Ha egy számot egy adott helyiértékre (pl. századokra, tizesekre, ezrekre) kerekítünk, **kizárólag a közvetlenül mögötte álló számjegyet** nézzük:\n\n' +
      '- Ha ez a jegy **$0, 1, 2, 3$ vagy $4$**: **lefelé** kerekítünk (a megőrzött jegy változatlan marad).\n' +
      '- Ha ez a jegy **$5, 6, 7, 8$ vagy $9$**: **felfelé** kerekítünk (a megőrzött jegyet $1$-gyel növeljük; ha $9$-es volt, továbbvitel történik).\n' +
      '- **Fontos:** mindig egyetlen lépésben kerekíts! A távolabbi számjegyek nem befolyásolják a döntést.',
  },
  {
    type: 'definition',
    term: 'Értékes jegyek (szignifikáns számjegyek)',
    body:
      'Egy szám **értékes jegyei** az első nullától különböző számjegytől kezdve az összes megadott számjegy (a normálalak $a$ tényezőjében szereplő jegyek száma). A vezető nullák **nem** értékes jegyek, a tizedesvessző utáni záró nullák viszont **igen** (mert a mérés pontosságát jelzik).\n\n' +
      '- $0{,}00408 = 4{,}08 \\cdot 10^{-3}$ → **3 értékes jegy** ($4, 0, 8$).\n' +
      '- $2{,}50 \\cdot 10^4$ → **3 értékes jegy** ($2, 5, 0$).',
  },
  {
    type: 'tip',
    title: 'Miért veszélyes a kétlépéses kerekítés?',
    body:
      'A $3{,}446$ számot tizedekre kerekítve a tizedek utáni jegy $4$, ezért az eredmény **$3{,}4$**. Ha valaki előbb századokra kerekíti ($3{,}45$), majd onnan tizedekre ($3{,}5$), rossz eredményt kap! Mindig az eredeti számból kerekíts közvetlenül a kért pontosságra.',
  },

  // ── 6. szakasz ──────────────────────────────────────────────
  {
    type: 'section',
    title: 'Nagyságrendi becslés és a végeredmény ésszerű kerekítése',
  },
  {
    type: 'rule',
    title: 'Nagyságrendi becslés (gyors fejbeli ellenőrzés)',
    body:
      'Bonyolult számítás előtt vagy után kerekítsd a tényezőket $1$ értékes jegyre (normálalakban), és végezd el a műveletet fejben! Így azonnal kiszűröd a számológépes elütéseket és a $10$-es nagyságrendi hibákat.\n\n' +
      'Példa: $\\dfrac{4{,}87 \\cdot 10^7 \\cdot 2{,}12 \\cdot 10^{-3}}{9{,}6 \\cdot 10^2} \\approx \\dfrac{5 \\cdot 10^7 \\cdot 2 \\cdot 10^{-3}}{10 \\cdot 10^2} = \\dfrac{10 \\cdot 10^4}{10^3} = 10^2 = 100$.\n' +
      'A pontos érték $107{,}545\\dots$, ami tökéletesen illeszkedik a becsléshez!',
  },
  {
    type: 'rule',
    title: 'A végeredmény ésszerű kerekítése szöveges feladatokban',
    body:
      'Az érettségi feladatokban a kerekítés módját két dolog szabja meg:\n\n' +
      '1. **Kifejezett kérés:** ha a feladat megadja a pontosságot (pl. „kerekíts két tizedesjegyre”, „egész forintra”, „tized fokra”), pontosan azt kell betartani.\n' +
      '2. **Valósághű (kontextus szerinti) kerekítés:**\n' +
      '   - **Felfelé kerekítés kötelező:** ha minimálisan szükséges darabszámot kérdeznek (pl. hány doboz festék, hány busz, hány csomag csempe kell? Ha $4{,}12$ doboz jön ki, akkor **$5$ doboz** kell!).\n' +
      '   - **Lefelé kerekítés kötelező:** ha maximálisan megvásárolható vagy legyártható darabszámot kérdeznek (pl. $10\\,000\\text{ Ft}$-ból hány $1350\\text{ Ft}$-os jegy vehető? $10\\,000 / 1350 \\approx 7{,}41 \\implies$ legfeljebb **$7$ jegy**!).\n' +
      '   - **Ésszerű pontosság:** ha nincs megadva kerekítés, a bemeneti adatok pontosságához igazodj (általában 2–3 értékes jegy vagy 1–2 tizedesjegy).',
  },
  {
    type: 'tip',
    title: 'Soha ne írj ki feleslegesen 8 tizedesjegyet!',
    body:
      'Ha egy feladatban a bemeneti adatok $12\\text{ cm}$ és $7\\text{ cm}$, ne hagyd a végeredményt $13{,}89244399\\text{ cm}$-ként – kerekítsd ésszerűen (pl. $\\approx 13{,}9\\text{ cm}$), de előtte a pontosabb értéket is feltüntetheted: $\\sqrt{193} \\approx 13{,}89\\text{ cm}$.',
  },

  // ── 3. gyors önellenőrzés ───────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: 'Mennyi a $4{,}348$ szám tizedekre kerekítve?',
        options: ['$4{,}3$', '$4{,}4$', '$4{,}35$'],
        correct: 0,
        feedback:
          'A tizedes helyiérték ($3$) után $4$-es áll, ezért lefelé kerekítünk: $4{,}3$. A századokra kerekítés ($4{,}35$) utáni újrakerekítés hibás lenne!',
      },
      {
        question: 'Egy osztálykirándulásra $118$ diák megy, egy buszon legfeljebb $45$ fő fér el. Hány buszt kell rendelni?',
        options: ['$2$ buszt', '$3$ buszt', '$2{,}62$ buszt'],
        correct: 1,
        feedback:
          '$118 / 45 \\approx 2{,}62$. Mivel minden diáknak el kell férnie, egész számra **felfelé** kerekítünk: $3$ busz szükséges.',
      },
      {
        question: 'Hány értékes jegye van a $0{,}05060$ számnak?',
        options: ['$3$', '$4$', '$5$'],
        correct: 1,
        feedback:
          'A vezető nullák ($0{,}0$) nem értékes jegyek, az $5, 0, 6, 0$ viszont igen – összesen $4$ értékes jegy ($5{,}060 \\cdot 10^{-2}$).',
      },
    ],
  },

  // ── 7. szakasz (EMELT) ──────────────────────────────────────
  {
    type: 'section',
    levels: EMELT,
    title: 'Kerekített számok intervalluma',
  },
  {
    type: 'text',
    levels: EMELT,
    body:
      'Amikor egy valós $x$ szám helyett a kerekített értékét ismerjük, az eredeti szám egy pontosan meghatározható intervallumban fekszik. Ez a **hibaterjedés** szemléletes kezelésének kiindulópontja.',
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <RoundingIntervalFigure />,
    caption: 'A tizedekre $3{,}4$-re kerekített számok a $[3{,}35;\\, 3{,}45[$ balról zárt, jobbról nyílt intervallumba esnek.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Kerekítési intervallum és maximális kerekítési hiba',
    body:
      'Ha egy pozitív $x$ szám $d$ egységre (pl. $d = 1$ egészre, $d = 0{,}1$ tizedekre, $d = 0{,}01$ századokra) kerekített értéke $a$, akkor:\n\n' +
      '$$a - \\frac{d}{2} \\le x < a + \\frac{d}{2}$$\n\n' +
      'A maximális kerekítési hiba (hibakorlát) tehát a kerekítési egység **fele**: $\\Delta = \\dfrac{d}{2}$.\n' +
      '- Egészre kerekített $12$: $11{,}5 \\le x < 12{,}5$ ($\\Delta = 0{,}5$).\n' +
      '- Tizedekre kerekített $3{,}4$: $3{,}35 \\le x < 3{,}45$ ($\\Delta = 0{,}05$).\n' +
      '- Százasokra kerekített $2400$: $2350 \\le x < 2450$ ($\\Delta = 50$).',
  },

  // ── 8. szakasz (EMELT) ──────────────────────────────────────
  {
    type: 'section',
    levels: EMELT,
    title: 'Abszolút és relatív hiba',
  },
  {
    type: 'definition',
    levels: EMELT,
    term: 'Abszolút hiba és relatív hiba',
    body:
      'Legyen $x$ a pontos (valódi) érték, $\\tilde{x}$ pedig a közelítő (mért vagy kerekített) érték.\n\n' +
      '- **Abszolút hiba:** $\\Delta x = |x - \\tilde{x}|$ (ugyanabban a mértékegységben, mint $x$).\n' +
      '- **Relatív hiba:** $\\delta x = \\dfrac{|x - \\tilde{x}|}{|x|}$ (mértékegység nélküli arány, gyakran százalékban adjuk meg: $\\delta x \\cdot 100\\%$). Ha $x$ nem ismert, a nevezőben a közelítő $\\tilde{x}$-et használjuk: $\\dfrac{\\Delta x}{|\\tilde{x}|}$.',
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <AbsRelErrorBarFigure />,
    caption: 'A mérés jóságát nem önmagában az abszolút, hanem a relatív (százalékos) hiba mutatja meg.',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Melyik mérés pontosabb?',
    body:
      'Egy $1\\text{ cm}$-es tévedés egy $10\\text{ cm}$-es ceruzánál $10\\%$-os (durva) hiba, míg egy $100\\text{ cm}$-es asztalnál csak $1\\%$-os hiba. Különböző nagyságrendű mennyiségek pontosságát mindig a **relatív hibával** hasonlítsd össze!',
  },

  // ── 9. szakasz (EMELT) ──────────────────────────────────────
  {
    type: 'section',
    levels: EMELT,
    title: 'Hibaterjedés összeadásnál és kivonásnál',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Összeg és különbség hibahatára – mindkettőnél ÖSSZEADÓDIK!',
    body:
      'Legyen $a \\in [a_{\\min};\\, a_{\\max}]$ (azaz $a_0 \\pm \\Delta a$) és $b \\in [b_{\\min};\\, b_{\\max}]$ (azaz $b_0 \\pm \\Delta b$).\n\n' +
      '- **Összeg ($a + b$):**\n' +
      '  $$a_{\\min} + b_{\\min} \\le a + b \\le a_{\\max} + b_{\\max} \\quad \\Longrightarrow \\quad \\Delta(a + b) = \\Delta a + \\Delta b$$\n' +
      '- **Különbség ($a - b$):** a legkisebb értéket akkor kapjuk, ha a legkisebb $a$-ból a legnagyobb $b$-t vonjuk ki; a legnagyobbat pedig, ha a legnagyobb $a$-ból a legkisebb $b$-t!\n' +
      '  $$a_{\\min} - b_{\\max} \\le a - b \\le a_{\\max} - b_{\\min} \\quad \\Longrightarrow \\quad \\Delta(a - b) = \\Delta a + \\Delta b$$',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Kivonásnál a relatív hiba óriásira nőhet!',
    body:
      'Ha két majdnem egyenlő közelítő számot kivonsz egymásból (pl. $10{,}2 \\pm 0{,}1$ és $10{,}0 \\pm 0{,}1$), a különbség $0{,}2 \\pm 0{,}2$ lesz – a relatív hiba az eredeti $1\\%$-ról **$100\\%$-ra** ugrik! Ezt nevezzük **kivonási hibafelerősödésnek** (kioltásnak).',
  },

  // ── 10. szakasz (EMELT) ─────────────────────────────────────
  {
    type: 'section',
    levels: EMELT,
    title: 'Hibaterjedés szorzásnál, osztásnál és hatványozásnál',
  },
  {
    type: 'text',
    levels: EMELT,
    body:
      'Pozitív mennyiségek szorzatánál, hányadosánál és hatványánál a **legkisebb és legnagyobb lehetséges érték** (intervallum-módszer) mindig pontos, biztonságos korlátot ad – és szemléletesen is könnyen követhető.',
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <ErrorPropagationRectFigure />,
    caption: 'Téglalap területénél a legkisebb területet $a_{\\min} \\cdot b_{\\min}$, a legnagyobbat $a_{\\max} \\cdot b_{\\max}$ adja.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Intervallum-módszer pozitív számok szorzatára és hányadosára',
    body:
      'Ha $0 < a_{\\min} \\le a \\le a_{\\max}$ és $0 < b_{\\min} \\le b \\le b_{\\max}$, akkor:\n\n' +
      '- **Szorzat:** $a_{\\min} \\cdot b_{\\min} \\le a \\cdot b \\le a_{\\max} \\cdot b_{\\max}$\n' +
      '- **Hányados:** $\\dfrac{a_{\\min}}{b_{\\max}} \\le \\dfrac{a}{b} \\le \\dfrac{a_{\\max}}{b_{\\min}}$ (a legkisebb hányadoshoz a legkisebb számlálót a legnagyobb nevezővel osztjuk!)\n' +
      '- **Hatvány ($n > 0$):** $a_{\\min}^n \\le a^n \\le a_{\\max}^n$\n\n' +
      '**Kis hibák közelítő szabálya:** ha $\\delta a$ és $\\delta b$ kicsi (néhány százalék), akkor szorzatnál és hányadosnál a **relatív hibák közelítőleg összeadódnak**: $\\delta(a \\cdot b) \\approx \\delta a + \\delta b$, $\\delta(a / b) \\approx \\delta a + \\delta b$, illetve hatványozásnál $\\delta(a^n) \\approx n \\cdot \\delta a$.',
  },

  // ── 11. szakasz (EMELT) ─────────────────────────────────────
  {
    type: 'section',
    levels: EMELT,
    title: 'Közbenső kerekítés veszélyei – miért tároljunk a számológépben?',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Kerekítés csak a legvégén!',
    body:
      'Többlépéses számításban (pl. kamatos kamat, térgeometria, exponenciális növekedés) a korai kerekítés hibája a további műveletek – különösen hatványozás vagy nagy számokkal való szorzás – során többszörösére nőhet.\n\n' +
      '- **Szabály:** közbenső eredményeket hagyj pontos alakban (tört, gyök, $\\pi$), vagy tárold a számológép memóriájában (`ANS`, `STO` / `M+`), és legalább 2–3 tartalék jeggyel számolj tovább.\n' +
      '- **Érettségin:** csak a legvégső eredményt kerekítsd a kért pontosságra!',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Látványos példa: kamatos kamatnál egyetlen tizedesjegy százezreket ér!',
    body:
      'Ha az $1{,}045^{20}$ értéket valaki előbb $1{,}05$-re kerekíti, $1{,}05^{20} \\approx 2{,}653$-at kap a pontos $1{,}045^{20} \\approx 2{,}412$ helyett — ez közel **$10\\%$-os tévedés** pusztán egy korai kerekítés miatt!',
  },

  // ── 4. gyors önellenőrzés (EMELT) ───────────────────────────
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'Egy szakasz hossza tized centiméterre kerekítve $8{,}6\\text{ cm}$. Melyik intervallumba esik a pontos $h$ hossz?',
        options: ['$8{,}5 \\le h < 8{,}7$', '$8{,}55 \\le h < 8{,}65$', '$8{,}55 < h \\le 8{,}65$'],
        correct: 1,
        feedback:
          'Tizedekre kerekítésnél $d = 0{,}1$, így $\\Delta = 0{,}05$. A $8{,}55$ felfelé $8{,}6$-ra kerekítődik (bele tartozik), a $8{,}65$ viszont már $8{,}7$-re (nem tartozik bele): $8{,}55 \\le h < 8{,}65$.',
      },
      {
        question: 'Ha $a = 20 \\pm 0{,}5$ és $b = 12 \\pm 0{,}3$, mennyi az $a - b$ különbség maximális abszolút hibája?',
        options: ['$0{,}2$', '$0{,}8$', '$0{,}5$'],
        correct: 1,
        feedback:
          'Kivonásnál az abszolút hibahatárok **összeadódnak** (nem kivonódnak!): $\\Delta(a - b) = 0{,}5 + 0{,}3 = 0{,}8$, hiszen $a - b \\in [19{,}5 - 12{,}3;\\, 20{,}5 - 11{,}7] = [7{,}2;\\, 8{,}8]$.',
      },
      {
        question: 'Egy négyzet oldalát $2\\%$ relatív hibával mérjük. Körülbelül mekkora a területének maximális relatív hibája?',
        options: ['$2\\%$', '$4\\%$', '$8\\%$'],
        correct: 1,
        feedback:
          'A terület $T = a^2$, tehát kis relatív hibáknál $\\delta T \\approx 2 \\cdot \\delta a = 2 \\cdot 2\\% = 4\\%$ (pontosan $1{,}02^2 - 1 = 4{,}04\\%$).',
      },
    ],
  },

  // ── Összefoglalás ───────────────────────────────────────────
  {
    type: 'summary',
    items: [
      '**Normálalak:** $a \\cdot 10^k$, ahol $1 \\le a < 10$ és $k \\in \\mathbb{Z}$. Nagy számoknál $k > 0$, $0$ és $1$ között $k < 0$.',
      '**Műveletek:** szorzásnál/osztásnál a kitevőket összeadjuk/kivonjuk, összeadásnál/kivonásnál előbb közös kitevőre hozunk; a végén korrigáljuk az $a$ tényezőt.',
      '**Mértékegységek:** SI-prefixumok ezres lépésközökkel ($\\text{n}, \\mu, \\text{m}, \\text{k}, \\text{M}, \\text{G}, \\text{T}$); területnél a váltószám négyzete ($10^{2p}$), térfogatnál a köbe ($10^{3p}$).',
      '**Kerekítés és becslés:** egyetlen lépésben, a következő számjegy alapján ($0$–$4$ lefelé, $5$–$9$ felfelé); szöveges feladatban ügyelj a kontextus szerinti felfelé/lefelé kerekítésre és ellenőrizz nagyságrendi becsléssel.',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Kerekítési intervallum:** $d$ pontosságra kerekített $a$ érték esetén $a - d/2 \\le x < a + d/2$.',
      '**Abszolút és relatív hiba:** $\\Delta x = |x - \\tilde{x}|$, $\\delta x = \\Delta x / |x|$. Pontosságot a relatív hibával hasonlítunk össze.',
      '**Hibaterjedés:** összeadásnál és kivonásnál az abszolút hibák összeadódnak ($\\Delta a + \\Delta b$); pozitív mennyiségek szorzatánál $[a_{\\min}b_{\\min};\\, a_{\\max}b_{\\max}]$, hányadosánál $[a_{\\min}/b_{\\max};\\, a_{\\max}/b_{\\min}]$, kis hibáknál a relatív hibák összeadódnak.',
      '**Közbenső kerekítés tilos:** számolj pontos értékkel vagy tárolt memóriával, és csak a végeredményt kerekítsd!',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Most nézd meg a **Kidolgozott feladatok** fülön a normálalak-, mértékegység-, becslés- és hibaterjedés-feladatokat, a tipikus hibákat és az érettségi mintafeladatokat!',
  },
];
