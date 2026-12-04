import type { ExamType, LessonBlock } from '../../../types';
import {
  MixtureBeakerDiagram,
  RatioChainLink,
  RatioPartsBar,
  RatioSimplifyCard,
} from './figures';

// Szintek (az 5.2 altéma a 6. és a 8. osztályos felvételin szerepel)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_HATODIK = [
  `**Az arány ($a : b$) jelentése:** két mennyiség hányadosával való összehasonlítása — megmutatja, hány egyforma rész jut az egyiknek és hány a másiknak. A **sorrend számít** ($2 : 3 \\neq 3 : 2$)!`,
  `**Egyszerűsítés:** az arány minden tagját oszd el ugyanazzal a közös osztóval (legjobb a **LNKO**), amíg relatív prím egész számokat nem kapsz ($12 : 18 = 2 : 3$).`,
  `**Mértékegységek egyeztetése:** két mennyiség arányát csak **azonos mértékegységben** szabad felírni és egyszerűsíteni ($30\\text{ cm} : 1{,}2\\text{ m} = 30\\text{ cm} : 120\\text{ cm} = 1 : 4$)!`,
  `**Arányos osztás (egységrész-módszer):** ha az *összeg* adott, oszd el az összes rész számával ($a + b$), így megkapod $1\\text{ rész}$ értékét. Ha a *különbség* adott, a részek különbségével ($\\lvert a - b \\rvert$) kell osztani!`,
  `**Keverékek:** egy szörp–víz vagy kakaó–tej keveréknél figyeld meg, hogy a feladat az egyik összetevőt, a különbséget, vagy a *teljes keverék* mennyiségét adta-e meg.`,
];

const SUMMARY_NYOLCADIK = [
  ...SUMMARY_HATODIK,
  `**Többtagú, törtes és tizedes arányok:** az $a : b : c$ arányban mindhárom tagot ugyanazzal a nullától különböző számmal szorozhatjuk/oszthatjuk. Törtes aránynál szorozz a nevezők **LKKT**-jával ($\\frac{1}{2} : \\frac{1}{3} = 3 : 2$), tizedestörteknél szorozz $10$-zel / $100$-zal, majd egyszerűsíts!`,
  `**Arányok összekapcsolása:** ha adott $a : b$ és $b : c$, keresd meg a közös $b$ tag két értékének **LKKT**-ját, és mindkét arányt bővítsd úgy, hogy a középső tag ugyanaz legyen!`,
  `**Geometria és átlag:** háromszög szögeinek összege $180^\\circ$, téglalap félkerülete $a + b = K : 2$, az $n$ darab szám összege pedig $n \\cdot \\text{átlag}$. Ezeket oszd el az egységrészek összegével!`,
];

/**
 * 5.2 Arány, arányos osztás – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const aranyTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: HATODIK,
    body: `A 6. osztályos felvételin az **arány** és az **arányos osztás** a szöveges feladatok egyik kedvelt típusa: pénz elosztása, szörp és víz keverése, osztálylétszám vagy mértékegységek összehasonlítása. A titok az úgynevezett **egységrész-módszer**, amellyel minden arányos feladat néhány tiszta lépésre bontható.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin az arányszámítás már több lépcsőben jelentkezik: **háromtagú arányok** ($a : b : c$), **törtes és tizedestörtes arányok** egészre hozása, két arány **összekapcsolása** közös tag segítségével, valamint **geometriai** (háromszög szögei, téglalap oldalai) és **keverési** feladatok. Sok esetben az egységrész-módszer és az egyenlet felírása ($2x, 3x, 4x$) kéz a kézben segít.`,
  },

  // ── 1. Az arány jelentése és felírása ────────────────────────
  { type: 'section', title: 'Az arány jelentése és felírása' },
  {
    type: 'definition',
    term: 'Arány, tagok sorrendje, rész-rész és rész-egész arány',
    body: `Két azonos fajtájú, nullától különböző mennyiség ($a$ és $b$) **aránya** az $a : b$ kifejezés (kiolvasva: *„$a$ aránylik $b$-hez”*), amely megmutatja, hogy az első mennyiség hányszorosa a másodiknak, illetve hány egyforma rész jut egyiknek és másiknak.

- **Rész–rész arány:** ha egy csapatban $8$ lány és $12$ fiú van, akkor a lányok és fiúk aránya $8 : 12$ (egyszerűsítve $2 : 3$).
- **Rész–egész arány:** a lányok és az *összes* tanuló aránya $8 : (8 + 12) = 8 : 20 = 2 : 5$.
- Az arány **sorrendje kötött**: a lányok és fiúk aránya $2 : 3$, míg a fiúk és lányok aránya $3 : 2$!`,
  },
  {
    type: 'figure',
    figure: (
      <RatioPartsBar
        title="2 : 3 arány = 2 rész + 3 rész (összesen 5 rész)"
        parts={[2, 3]}
        labels={['Első mennyiség (2 rész)', 'Második mennyiség (3 rész)']}
        totalLabel="Összesen: 5 egyforma rész"
      />
    ),
    caption: 'Az arány minden számjegye ugyanakkora egyenlő egységrészek darabszámát jelenti.',
  },
  {
    type: 'mistake',
    title: 'Felcserélt sorrend vagy rész-egész összetévesztése',
    wrong: `„Egy zacskóban $3$ piros és $5$ kék golyó van, tehát a kék és piros golyók aránya $3 : 5$, a pirosak az összes golyóhoz pedig $3 : 5$ arányban állnak.”`,
    why: `Mindig a **szövegben említett sorrend** dönt! Ha a *kék : piros* arányt kérdezik, a kék áll elöl ($5 : 3$). A piros és az *összes* golyó arányánál pedig a második tag a $3 + 5 = 8$!`,
    right: `Kék : piros $= 5 : 3$; piros : összes $= 3 : 8$.`,
  },

  // ── 2. Arányok egyszerűsítése és mértékegységek egyeztetése ──
  { type: 'section', title: 'Arányok egyszerűsítése és mértékegységek egyeztetése' },
  {
    type: 'rule',
    title: 'Arány egyszerűsítése (bővítése) és közös mértékegység',
    body: `Egy arány értéke **nem változik**, ha minden tagját ugyanazzal a nullától különböző számmal **elosztjuk** (egyszerűsítés) vagy **megszorozzuk** (bővítés).

1. **Egész számok egyszerűsítése:** oszd el mindegyik tagot a közös osztójukkal (lehetőleg a legnagyobb közös osztóval, az **LNKO**-val), amíg nem lesz további közös osztó ($1$-en kívül).
   - Példa: $18 : 24 \\xrightarrow{:6} 3 : 4$ (mert $\\text{LNKO}(18; 24) = 6$).
2. **Eltérő mértékegységek esetén:** először **mindig váltsd át azonos mértékegységbe** (általában a kisebbe), hagyd el a mértékegységet, és csak **ezután** egyszerűsíts!
   - Példa: $30\\text{ cm} : 1{,}2\\text{ m} = 30\\text{ cm} : 120\\text{ cm} = 30 : 120 \\xrightarrow{:30} 1 : 4$.`,
  },
  {
    type: 'figure',
    figure: (
      <RatioSimplifyCard
        title="Egyszerűsítés lépései: eltérő mértékegységgel"
        steps={[
          { ratioText: '40 dkg : 2 kg', badge: 'eltérő mértékegység!' },
          { ratioText: '40 dkg : 200 dkg', opText: '1 kg = 100 dkg', badge: 'azonos egység' },
          { ratioText: '1 : 5', opText: 'osztás 40-nel (: 40)', badge: 'legegyszerűbb alak' },
        ]}
        footerNote="Mértékegység-egyeztetés nélkül (40 : 2) hibás eredményt kapnánk!"
      />
    ),
    caption: 'Mindig váltsd át előbb ugyanabba a mértékegységbe (pl. cm–m, dkg–kg, perc–óra), és csak utána egyszerűsíts!',
  },
  {
    type: 'mistake',
    title: 'Egyszerűsítés mértékegység-átváltás nélkül',
    wrong: `„$25\\text{ perc} : 1\\text{ óra} = 25 : 1$.”`,
    why: `Különböző mértékegységeket nem lehet közvetlenül arányba állítani! Az $1\\text{ óra} = 60\\text{ perc}$, ezért a $25\\text{ perc}$ kevesebb, mint az $1\\text{ óra}$, az aránynak $1$-nél kisebb hányadost kell mutatnia.`,
    right: `$25\\text{ perc} : 60\\text{ perc} = 25 : 60 \\xrightarrow{:5} 5 : 12$.`,
  },

  // ── 3. Törtes, tizedestörtes és többtagú arányok (8. osztály) ─
  { type: 'section', levels: NYOLCADIK, title: 'Törtes, tizedestörtes és többtagú arányok' },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos feladatokban gyakran szerepel **háromtagú arány** ($a : b : c$), illetve olyan arány, amelyben **törtek** vagy **tizedes törtek** állnak. A legegyszerűbb egész számokból álló alakot úgy kapjuk meg, hogy okos szorzással eltüntetjük a törteket vagy a tizedesvesszőt.`,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Törtek és tizedes törtek egész számokra hozása',
    body: `- **Törtes aránynál** szorozd meg **minden tagot** a nevezők legkisebb közös többszörösével (**LKKT**):
  $$
  \\frac{1}{2} : \\frac{1}{3} \\quad / \\cdot 6 \\implies 3 : 2
  $$
  Három tagnál ugyanígy: $\\frac{1}{2} : \\frac{1}{3} : \\frac{1}{4} \\quad / \\cdot 12 \\implies 6 : 4 : 3$.
- **Vegyes számot** előbb alakíts át közönséges törtté: $1\\frac{1}{2} : 2 = \\frac{3}{2} : 2 \\quad / \\cdot 2 \\implies 3 : 4$.
- **Tizedes törteknél** szorozz $10$-zel, $100$-zal (vagy $1000$-rel), majd oszd el a közös osztóval:
  $$
  0{,}6 : 1{,}5 \\quad / \\cdot 10 \\implies 6 : 15 \\quad / : 3 \\implies 2 : 5
  $$`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <RatioSimplifyCard
        title="Törtes arány átalakítása egész számokká"
        steps={[
          { ratioText: '2/3 : 3/4', badge: 'nevezők: 3 és 4' },
          { ratioText: '8 : 9', opText: 'szorzás 12-vel (LKKT)', badge: 'egész, relatív prím' },
        ]}
        footerNote="Ellenőrzés: 2/3 · 12 = 8 és 3/4 · 12 = 9 (relatív prímek)."
      />
    ),
    caption: 'A törtek nevezőinek LKKT-jával való szorzás azonnal egész számokból álló arányt ad.',
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Háromtagú arány egyszerűsítése',
    body: `Az $a : b : c$ arányt **csak olyan számmal** szabad egyszerűsíteni, amely **mindhárom tagot** osztja! Például a $6 : 9 : 10$ arányt **nem** lehet tovább egyszerűsíteni, hiába osztható $6$ és $9$ is $3$-mal (a $10$ nem osztható $3$-mal), és hiába páros a $6$ és a $10$ (a $9$ páratlan).`,
  },

  // ── 4. Arányos osztás: az egységrész-módszer ─────────────────
  { type: 'section', title: 'Arányos osztás: az egységrész-módszer' },
  {
    type: 'text',
    body: `Az **arányos osztás** azt jelenti, hogy egy adott mennyiséget megadott arányban részekre bontunk. A legbiztosabb módszer minden évfolyamon az **egységrész-módszer**: először kiszámítjuk, mekkora **1 egyforma rész**, majd megszorozzuk a megfelelő darabszámmal.`,
  },
  {
    type: 'rule',
    title: 'Három alapeset az egységrész megtalálására',
    body: `Legyen két mennyiség aránya $a : b$ (például $2 : 5$):

| Mit adott meg a feladat? | Hány egységrésznek felel meg? | Hogyan kapod meg az $1\\text{ részt}$? |
|---|---|---|
| A két rész **összegét** ($S$) | $a + b$ rész | $1\\text{ rész} = S : (a + b)$ |
| Az **egyik részt** (pl. az első $A$) | $a$ rész | $1\\text{ rész} = A : a$ |
| A két rész **különbségét** ($D$) | $\\lvert a - b \\rvert$ rész | $1\\text{ rész} = D : \\lvert a - b \\rvert$ |`,
  },
  {
    type: 'figure',
    figure: (
      <RatioPartsBar
        title="2 : 5 arányos osztás, ha a különbség 1800 Ft"
        parts={[2, 5]}
        labels={['Anna (2 rész = 1200 Ft)', 'Bence (5 rész = 3000 Ft)']}
        diffLabel="3 rész = 1800 Ft"
        partValueLabel="1 rész = 1800 : (5 − 2) = 600 Ft"
      />
    ),
    caption: 'Ha a különbség adott, a szalagon jól látszik, hány „többletrész” felel meg ennek a különbségnek!',
  },
  {
    type: 'mistake',
    title: 'Különbség esetén is az összeggel oszt',
    wrong: `„Péter és Dávid pénzének aránya $3 : 5$. Dávidnak $1200\\text{ Ft}$-tal több pénze van. Tehát $1\\text{ rész} = 1200 : (3 + 5) = 150\\text{ Ft}$.”`,
    why: `A $1200\\text{ Ft}$ **nem az összes pénzük**, hanem a kettőjük közötti **különbség**! Dávid $5 - 3 = 2$ résszel kapott többet Péternél.`,
    right: `$5 - 3 = 2\\text{ rész} = 1200\\text{ Ft} \\implies 1\\text{ rész} = 600\\text{ Ft}$. Így Péternek $3 \\cdot 600 = 1800\\text{ Ft}$, Dávidnak $5 \\cdot 600 = 3000\\text{ Ft}$ van.`,
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Egységrész vagy egyenlet (2x, 3x, 4x)?',
    body: `8. osztályban ugyanazt a gondolatot gyakran írjuk fel egyenlettel: ha három szám aránya $2 : 3 : 4$, akkor a számok $2x$, $3x$ és $4x$. Itt az $x$ éppen az **$1\\text{ egységrész}$**! Ha az összegük $54$, akkor $2x + 3x + 4x = 54 \\implies 9x = 54 \\implies x = 6$, a számok pedig $12, 18, 24$.`,
  },

  // ── 5. Arányok összekapcsolása közös tag segítségével (8. o.) ─
  { type: 'section', levels: NYOLCADIK, title: 'Arányok összekapcsolása közös tag segítségével' },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `Sok felvételi feladatban három mennyiség arányát két külön mondatban adják meg: például ismerjük $A$ és $B$ arányát, valamint $B$ és $C$ arányát, de a végén egyszerre kell elosztani valamit a három szereplő között!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <RatioChainLink a1={2} b1={3} b2={4} c2={5} labels={['Anna', 'Bence', 'Csaba']} />,
    caption: 'A közös szereplő (Bence) két számát (3 és 4) az LKKT-jukra (12-re) hozzuk, közben mindkét arány másik tagját is ugyanannyival szorozzuk!',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Az aránylánc összeillesztésének 3 lépése',
    body: `Ha adott $A : B = a_1 : b_1$ és $B : C = b_2 : c_2$:
1. Keresd meg a **közös tag** ($B$) két értékének legkisebb közös többszörösét: $m = \\text{LKKT}(b_1; b_2)$.
2. **Bővítsd** az első arány **mindkét** tagját úgy, hogy $B$ értéke $m$ legyen; ugyanígy bővítsd a második arány **mindkét** tagját is!
3. Írd le a közös $A : B : C$ arányt (és ellenőrizd, van-e még közös osztó mindhárom tagban).`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Csak a közös tagot írja át, a szomszédját elfelejti megszorozni',
    wrong: `„$A : B = 2 : 3$ és $B : C = 4 : 5$, a közös $B = 12$, tehát $A : B : C = 2 : 12 : 5$.”`,
    why: `Ha a $B$-t a $3$-ról $12$-re növelted (vagyis $4$-szeresére), akkor $A$-t is $4$-szeresére kell növelni ($2 \\cdot 4 = 8$), különben megváltozik az $A : B$ arány! Ugyanígy $C$-t is $3$-szorozni kell ($5 \\cdot 3 = 15$).`,
    right: `$A : B = 2 : 3 = 8 : 12$ és $B : C = 4 : 5 = 12 : 15 \\implies A : B : C = 8 : 12 : 15$.`,
  },

  // ── 6. Keverékek és geometriai arányfeladatok ───────────────
  { type: 'section', title: 'Keverékek és geometriai arányfeladatok' },
  {
    type: 'text',
    body: `Az arányos osztás leggyakoribb szöveges környezete a **keverékek** készítése (szörp–víz, kakaó–tej, sárga–kék festék, beton összetevői), valamint 8. osztályban a **geometriai méretek** aránya.`,
  },
  {
    type: 'figure',
    figure: (
      <MixtureBeakerDiagram
        title="Szörp és víz 1 : 4 arányban (1,5 l ital)"
        components={[
          { label: 'Szörp', amountLabel: '0,3 l (3 dl)', parts: 1, color: 'purple' },
          { label: 'Víz', amountLabel: '1,2 l (12 dl)', parts: 4, color: 'emerald' },
        ]}
        totalLabel="1,5 l (15 dl = 5 rész)"
        ratioLabel="1 : 4"
      />
    ),
    caption: 'A keverék teljes mennyisége az összetevők részeinek összegéből (1 + 4 = 5 rész) áll.',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Három klasszikus 8. osztályos arányos körítés',
    body: `- **Háromszög szögei:** ha a szögek aránya $a : b : c$, akkor az összes rész összege mindig $180^\\circ$-kal egyenlő! (Pl. $2 : 3 : 4 \\implies 9\\text{ rész} = 180^\\circ \\implies 1\\text{ rész} = 20^\\circ$, a szögek $40^\\circ, 60^\\circ, 80^\\circ$.)
- **Téglalap oldalai adott kerületből:** ha az oldalak aránya $a : b$ és a kerület $K$, akkor előbb felezd meg a kerületet! Az $a + b$ egységrész nem a $K$-val, hanem a **félkerülettel** ($K : 2$) egyenlő!
- **Adott átlag visszafejtése:** ha $3$ szám aránya $2 : 5 : 8$ és az átlaguk $20$, akkor az összegük $3 \\cdot 20 = 60$, tehát $2 + 5 + 8 = 15\\text{ rész} = 60$.`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Téglalapnál a teljes kerületet osztja el az a + b résszel',
    wrong: `„Egy téglalap oldalainak aránya $2 : 3$, kerülete $60\\text{ cm}$. Tehát $2 + 3 = 5\\text{ rész} = 60\\text{ cm}$, az oldalak $24\\text{ cm}$ és $36\\text{ cm}$.”`,
    why: `A kerületben **két** $a$ és **két** $b$ oldal szerepel ($K = 2(a + b)$)! Ellenőrizve $2 \\cdot (24 + 36) = 120\\text{ cm} \\neq 60\\text{ cm}$.`,
    right: `Félkerület: $a + b = 60 : 2 = 30\\text{ cm}$. Így $5\\text{ rész} = 30\\text{ cm} \\implies 1\\text{ rész} = 6\\text{ cm}$, az oldalak $12\\text{ cm}$ és $18\\text{ cm}$.`,
  },

  // ── Összefoglalás ──────────────────────────────────────────
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés ───────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Egy osztályban $12$ lány és $16$ fiú jár. Mennyi a lányok és az **összes** diák aránya legegyszerűbb alakban?`,
        options: ['$3 : 4$', '$3 : 7$', '$4 : 7$'],
        correct: 1,
        feedback: `Összesen $12 + 16 = 28$ diák van. A lányok és az összes diák aránya $12 : 28$, mindkét tagot $4$-gyel osztva: $\\mathbf{3 : 7}$.`,
      },
      {
        question: `Mennyi a $40\\text{ cm} : 2\\text{ m}$ arány legegyszerűbb alakja?`,
        options: ['$20 : 1$', '$1 : 5$', '$2 : 5$'],
        correct: 1,
        feedback: `Váltsuk át $2\\text{ m} = 200\\text{ cm}$-re: $40 : 200 \\xrightarrow{:40} \\mathbf{1 : 5}$.`,
      },
      {
        question: `Két testvér $3 : 5$ arányban oszt el $5600\\text{ Ft}$-ot. Mennyit kap a kisebbik rész tulajdonosa?`,
        options: ['$1800\\text{ Ft}$', '$2100\\text{ Ft}$', '$3500\\text{ Ft}$'],
        correct: 1,
        feedback: `Összesen $3 + 5 = 8$ rész van. $1\\text{ rész} = 5600 : 8 = 700\\text{ Ft}$. A $3$ rész értéke $3 \\cdot 700 = \\mathbf{2100\\text{ Ft}}$.`,
      },
      {
        question: `Málna- és almalé keverékében az arány $2 : 7$. Ha almaléből $25\\text{ dl}$-rel több van, mint málnaléből, hány dl málnalé van a keverékben?`,
        options: ['$10\\text{ dl}$', '$14\\text{ dl}$', '$35\\text{ dl}$'],
        correct: 0,
        feedback: `A különbség $7 - 2 = 5$ rész, ami $25\\text{ dl}$-nek felel meg. Tehát $1\\text{ rész} = 5\\text{ dl}$, a málnalé ($2$ rész) pedig $2 \\cdot 5 = \\mathbf{10\\text{ dl}}$.`,
      },
      {
        question: `Mennyi a $\\frac{1}{3} : \\frac{1}{4}$ arány legegyszerűbb egész számokkal felírt alakja?`,
        levels: NYOLCADIK,
        options: ['$3 : 4$', '$4 : 3$', '$1 : 12$'],
        correct: 1,
        feedback: `Szorozzunk a nevezők legkisebb közös többszörösével ($12$-vel): $\\frac{12}{3} : \\frac{12}{4} = \\mathbf{4 : 3}$.`,
      },
      {
        question: `Ha $a : b = 3 : 2$ és $b : c = 5 : 4$, mennyi az $a : b : c$ arány?`,
        levels: NYOLCADIK,
        options: ['$3 : 10 : 4$', '$15 : 10 : 8$', '$15 : 10 : 12$'],
        correct: 1,
        feedback: `A közös $b$ tag LKKT-ja $\\text{LKKT}(2; 5) = 10$. Az első arányt $5$-tel szorozzuk ($15 : 10$), a másodikat $2$-vel ($10 : 8$), így $a : b : c = \\mathbf{15 : 10 : 8}$.`,
      },
      {
        question: `Egy háromszög szögeinek aránya $1 : 2 : 3$. Mekkora a legnagyobb szög?`,
        levels: NYOLCADIK,
        options: ['$60^\\circ$', '$90^\\circ$', '$120^\\circ$'],
        correct: 1,
        feedback: `Összesen $1 + 2 + 3 = 6\\text{ rész} = 180^\\circ$, tehát $1\\text{ rész} = 30^\\circ$. A legnagyobb szög $3 \\cdot 30^\\circ = \\mathbf{90^\\circ}$.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Nézd meg a lépésről lépésre kidolgozott alap-, közepes és nehéz feladatokat, a tipikus felvételi csapdákat és a pontozott mintafeladatokat!`,
  },
];
