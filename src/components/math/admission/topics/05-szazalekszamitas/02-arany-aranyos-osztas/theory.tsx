import type { ExamType, LessonBlock } from '../../../types';
import {
  GeometricRatioDiagram,
  MixtureBeakerDiagram,
  RatioChainLink,
  RatioChangeCompare,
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
  `**Arányos osztás (egységrész-módszer):** ha az *összeg* adott, oszd el az összes rész számával ($a + b$); ha az *egyik rész* adott, a saját részszámával ($a$); ha a *különbség* adott, a részek különbségével ($\\lvert a - b \\rvert$)!`,
  `**Keverékek és ellenőrzés:** egy szörp–víz vagy kakaó–tej keveréknél figyeld meg, hogy a feladat az egyik összetevőt, a különbséget, vagy a *teljes keverék* mennyiségét adta-e meg, és a végén mindig egyszerűsítsd vissza a kapott arányt!`,
];

const SUMMARY_NYOLCADIK = [
  ...SUMMARY_HATODIK,
  `**Többtagú, törtes és tizedes arányok:** az $a : b : c$ arányban mindhárom tagot ugyanazzal a nullától különböző számmal szorozhatjuk/oszthatjuk. Törtes aránynál szorozz a nevezők **LKKT**-jával ($\\frac{1}{2} : \\frac{1}{3} = 3 : 2$), tizedestörteknél szorozz $10$-zel / $100$-zal, majd egyszerűsíts!`,
  `**Arányok összekapcsolása:** ha adott $a : b$ és $b : c$, keresd meg a közös $b$ tag két értékének **LKKT**-ját, és mindkét arányt bővítsd úgy, hogy a középső tag ugyanaz legyen!`,
  `**Arányváltozás (hozzáadás / átadás):** mindig keresd meg, mi marad **változatlan**! Ha csak az egyik tag változik, a másik tag változatlan; ha belső átadás történik, a két mennyiség **összege** változatlan!`,
  `**Geometria és átlag:** háromszög szögeinek összege $180^\\circ$, téglalap félkerülete $a + b = K : 2$, szakasz osztásánál $AP + PB = AB$, az $n$ darab szám összege pedig $n \\cdot \\text{átlag}$. Ezeket oszd el az egységrészek összegével!`,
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
    body: `A 8. osztályos felvételin az arányszámítás már több lépcsőben jelentkezik: **háromtagú arányok** ($a : b : c$), **törtes és tizedestörtes arányok** egészre hozása, két arány **összekapcsolása** közös tag segítségével, **arányváltozási** (hozzáadás/átadás), **geometriai** (háromszög szögei, téglalap oldalai, szakasz osztása) és **keverési** feladatok. Sok esetben az egységrész-módszer és az egyenlet felírása ($2x, 3x, 4x$) kéz a kézben segít.`,
  },

  // ── 1. Az arány jelentése, tagjai és a sorrend fontossága ────
  { type: 'section', title: 'Az arány jelentése, tagjai és a sorrend fontossága' },
  {
    type: 'definition',
    term: 'Arány, tagok sorrendje, rész-rész és rész-egész arány',
    body: `Két azonos fajtájú, nullától különböző mennyiség ($a$ és $b$) **aránya** az $a : b$ kifejezés (kiolvasva: *„$a$ aránylik $b$-hez”*), amely megmutatja, hogy az első mennyiség hányszorosa a másodiknak, illetve hány egyforma rész jut egyiknek és másiknak. Az $a$-t **előtagnak**, a $b$-t **utótagnak** nevezzük.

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
    caption: 'Az arány minden száma ugyanakkora, egyenlő egységrészek darabszámát jelenti.',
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
  {
    type: 'tip',
    title: 'A 4 leggyakoribb mértékegység-pár a felvételin',
    body: `Mindig a kisebb egységre válts át:
- **Hosszúság:** $1\\text{ m} = 100\\text{ cm}$, $1\\text{ km} = 1000\\text{ m}$ (pl. $250\\text{ m} : 1\\text{ km} = 250 : 1000 = 1 : 4$).
- **Tömeg:** $1\\text{ kg} = 100\\text{ dkg} = 1000\\text{ g}$ (pl. $300\\text{ g} : 1{,}5\\text{ kg} = 300 : 1500 = 1 : 5$).
- **Űrtartalom:** $1\\text{ l} = 10\\text{ dl} = 1000\\text{ ml}$ (pl. $4\\text{ dl} : 2\\text{ l} = 4 : 20 = 1 : 5$).
- **Idő:** $1\\text{ óra} = 60\\text{ perc}$ (vigyázat: nem $100$ perc!).`,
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
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <RatioSimplifyCard
        title="Háromtagú tizedestörtes arány egyszerűsítése"
        steps={[
          { ratioText: '0,6 : 1,5 : 2,1', badge: 'tizedestörtek' },
          { ratioText: '6 : 15 : 21', opText: 'szorzás 10-zel (· 10)', badge: 'egész számok' },
          { ratioText: '2 : 5 : 7', opText: 'osztás 3-mal (: 3)', badge: 'legegyszerűbb alak' },
        ]}
        footerNote="Mindhárom tagot ugyanazzal a számmal kell szorozni és osztani!"
      />
    ),
    caption: 'Tizedestörtes aránynál előbb tüntesd el a tizedesvesszőt, és csak utána keresd a közös osztót!',
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Háromtagú arány egyszerűsítése',
    body: `Az $a : b : c$ arányt **csak olyan számmal** szabad egyszerűsíteni, amely **mindhárom tagot** osztja! Például a $6 : 9 : 10$ arányt **nem** lehet tovább egyszerűsíteni, hiába osztható $6$ és $9$ is $3$-mal (a $10$ nem osztható $3$-mal), és hiába páros a $6$ és a $10$ (a $9$ páratlan).`,
  },

  // ── 4. Arányos osztás: az egységrész-módszer (összeg adott) ──
  { type: 'section', title: 'Arányos osztás: az egységrész-módszer (összeg adott)' },
  {
    type: 'text',
    body: `Az **arányos osztás** azt jelenti, hogy egy adott mennyiséget megadott arányban részekre bontunk. A legbiztosabb módszer minden évfolyamon az **egységrész-módszer**: először kiszámítjuk, mekkora **1 egyforma rész**, majd megszorozzuk a megfelelő darabszámmal.`,
  },
  {
    type: 'rule',
    title: 'Arányos osztás 3 lépésben, ha a teljes összeg adott',
    body: `Ha egy $S$ mennyiséget $a : b$ (vagy $a : b : c$) arányban kell felosztani:
1. **Add össze az arányszámokat:** ennyi egyforma egységrészre osztod az egészet ($a + b$).
2. **Számold ki $1\\text{ rész}$ értékét:** oszd el a teljes összeget a részek számával:
   $$
   1\\text{ rész} = \\frac{S}{a + b}.
   $$
3. **Szorozd meg az egyes részek számával:** az első rész $a \\cdot (1\\text{ rész})$, a második $b \\cdot (1\\text{ rész})$.
   *(Ellenőrzés: a kapott részek összege adja vissza pontosan $S$-t!)*`,
  },
  {
    type: 'figure',
    figure: (
      <RatioPartsBar
        title="5600 Ft felosztása 3 : 5 arányban"
        parts={[3, 5]}
        labels={['Kisebb rész (3 rész = 2100 Ft)', 'Nagyobb rész (5 rész = 3500 Ft)']}
        totalLabel="Összesen: 8 rész = 5600 Ft"
        partValueLabel="1 rész = 5600 : (3 + 5) = 700 Ft"
      />
    ),
    caption: 'Adott összegnél az összes egységrész darabszámával (3 + 5 = 8) osztjuk el a teljes mennyiséget.',
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Egységrész vagy egyenlet (2x, 3x, 4x)?',
    body: `8. osztályban ugyanazt a gondolatot gyakran írjuk fel egyenlettel: ha három szám aránya $2 : 3 : 4$, akkor a számok $2x$, $3x$ és $4x$. Itt az $x$ éppen az **$1\\text{ egységrész}$**! Ha az összegük $54$, akkor $2x + 3x + 4x = 54 \\implies 9x = 54 \\implies x = 6$, a számok pedig $12, 18, 24$.`,
  },

  // ── 5. Arányos osztás, ha a különbség vagy az egyik rész adott ─
  { type: 'section', title: 'Arányos osztás, ha a különbség vagy az egyik rész adott' },
  {
    type: 'rule',
    title: 'A három alapeset összehasonlítása az egységrész megtalálására',
    body: `A felvételin nem mindig az *összeget* adják meg! Mindig figyeld meg pontosan, **melyik mennyiséghez** tartozik az adott szám ($a : b$ arány esetén):

| Mit adott meg a feladat? | Hány egységrésznek felel meg? | Hogyan kapod meg az $1\\text{ részt}$? |
|---|---|---|
| A két rész **összegét** ($S$) | $a + b$ rész | $1\\text{ rész} = S : (a + b)$ |
| Az **egyik részt** (pl. az első $A$) | $a$ rész | $1\\text{ rész} = A : a$ |
| A két rész **különbségét** ($D$) | $\\lvert a - b \\rvert$ rész | $1\\text{ rész} = D : \\lvert a - b \\rvert$ |

*Példa adott egyik részre:* Sárga és kék festék aránya $3 : 4$. Ha $18\\text{ dl}$ sárga festékünk van ($3\\text{ rész}$), akkor $1\\text{ rész} = 18 : 3 = 6\\text{ dl}$, így kék festékből $4 \\cdot 6 = 24\\text{ dl}$ kell!`,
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

  // ── 6. Arányok összekapcsolása közös tag segítségével (8. o.) ─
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

  // ── 7. Arányváltozás: hozzáadás, elvétel és átadás (8. o.) ──
  { type: 'section', levels: NYOLCADIK, title: 'Arányváltozás: hozzáadás, elvétel és átadás' },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'A titkos kulcs: mi marad VÁLTOZATLAN?',
    body: `Amikor egy felvételi feladatban megváltozik két mennyiség aránya, mindig az a döntő kérdés: **mi nem változott közben?**

1. **Csak az egyik taghoz adunk hozzá (vagy veszünk el belőle):**
   A **másik tag változatlan marad**! Bővítsd a két arányt úgy, hogy a változatlan tag arányszáma **megegyezzen** az előtte és utána arányban! Ekkor a másik tag arányszámának változása pontosan megfelel a hozzáadott/elvett mennyiségnek.
   *Példa:* Mesekönyv : regény $= 2 : 5$. Miután vesznek $+12$ mesekönyvet, az arány $4 : 5$ lesz. A regények száma ($5$ rész) nem változott, a mesekönyvek $4 - 2 = 2$ résszel nőttek $\\implies 2\\text{ rész} = 12 \\implies 1\\text{ rész} = 6$ könyv!
2. **Belső átadás (az egyik ad a másiknak):**
   Itt **mindkét** tag változik, de a kettőjük **összege változatlan marad**! Bővítsd úgy a két arányt, hogy a részek összege egyezzen, vagy írj fel egyenletet ($2x + d$ és $5x - d$).`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <RatioChangeCompare
        title="Mesekönyv : regény = 2 : 5 → +12 mesekönyv → 4 : 5"
        itemALabel="Mese"
        itemBLabel="Regény"
        beforeA={2}
        beforeB={5}
        afterA={4}
        afterB={5}
        changeBadge="+12 mesekönyv (= +2 rész) | Regény változatlan!"
        constantSide="B"
        footerNote="Mivel 2 rész = 12 db, 1 rész = 6 db → eredetileg 12 mese és 30 regény volt."
      />
    ),
    caption: 'Ha a változatlan összetevő (regény) arányszáma mindkét sorban egyezik (5 és 5), a növekedés azonnal leolvasható egységrészben!',
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Különböző skálájú arányok részeit közvetlenül kivonja egymásból',
    wrong: `„A lányok és fiúk aránya $2 : 3$ volt, majd jött $4$ lány, és az új arány $1 : 1$ lett. Tehát $2 - 1 = 1$ rész $= 4$ fő.”`,
    why: `A $2 : 3$ és az $1 : 1$ arányban **nem ugyanakkora** az $1$ egységrész, mert a változatlan fiúk száma először $3$ rész, aztán $1$ rész! Előbb közös számra kell hozni a fiúkat!`,
    right: `A fiúk száma változatlan ($3$ rész), így az $1 : 1$ arányt bővítsük $3 : 3$-ra! A lányok $2$-ről $3$ részre nőttek ($+1\\text{ rész} = 4$ fő), tehát eredetileg $8$ lány és $12$ fiú volt.`,
  },

  // ── 8. Geometriai arányfeladatok (8. osztály) ──────────────
  { type: 'section', levels: NYOLCADIK, title: 'Geometriai arányfeladatok' },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Négy klasszikus 8. osztályos geometriai és átlagos körítés',
    body: `- **Háromszög szögei:** ha a szögek aránya $a : b : c$, akkor az összes rész összege mindig **$180^\\circ$**! (Pl. $2 : 3 : 4 \\implies 9\\text{ rész} = 180^\\circ \\implies 1\\text{ rész} = 20^\\circ$, a szögek $40^\\circ, 60^\\circ, 80^\\circ$.)
- **Téglalap oldalai adott kerületből:** ha az oldalak aránya $a : b$ és a kerület $K$, akkor előbb **felezd meg a kerületet**! Az $a + b$ egységrész nem a $K$-val, hanem a **félkerülettel** ($K : 2$) egyenlő!
- **Szakasz osztása adott arányban:** ha az $AB$ szakaszt a $P$ belső pont $m : n$ arányban osztja ($AP : PB = m : n$), akkor a teljes szakasz $m + n$ egyforma rész, tehát $AP = \\frac{m}{m+n} \\cdot AB$.
- **Adott átlag visszafejtése:** ha $3$ szám aránya $2 : 5 : 8$ és az átlaguk $20$, akkor az összegük $3 \\cdot 20 = 60$, tehát $2 + 5 + 8 = 15\\text{ rész} = 60$.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <GeometricRatioDiagram />,
    caption: 'Háromszögnél a 3 szög összege 180°, téglalapnál pedig a két szomszédos oldal összege a félkerület (K : 2)!',
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Szakasz osztása: rajzolj gyors vázlatot a sorrendről!',
    body: `Ha egy $AB$ szakaszt a $P$ belső pont $3 : 5$ arányban oszt, akkor az $A$-tól $P$-ig $3$, a $P$-től $B$-ig $5$ egyenlő szakaszrész van (összesen $8$ rész). Ha a feladat csak a $PB$ szakasz hosszát adta meg (pl. $PB = 35\\text{ cm}$), akkor $5\\text{ rész} = 35\\text{ cm} \\implies 1\\text{ rész} = 7\\text{ cm}$, így a teljes szakasz $AB = 8 \\cdot 7 = 56\\text{ cm}$!`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Téglalapnál a teljes kerületet osztja el az a + b résszel',
    wrong: `„Egy téglalap oldalainak aránya $2 : 3$, kerülete $60\\text{ cm}$. Tehát $2 + 3 = 5\\text{ rész} = 60\\text{ cm}$, az oldalak $24\\text{ cm}$ és $36\\text{ cm}$.”`,
    why: `A kerületben **két** $a$ és **két** $b$ oldal szerepel ($K = 2(a + b)$)! Ellenőrizve $2 \\cdot (24 + 36) = 120\\text{ cm} \\neq 60\\text{ cm}$.`,
    right: `Félkerület: $a + b = 60 : 2 = 30\\text{ cm}$. Így $5\\text{ rész} = 30\\text{ cm} \\implies 1\\text{ rész} = 6\\text{ cm}$, az oldalak $12\\text{ cm}$ és $18\\text{ cm}$.`,
  },

  // ── 9. Keverékek, receptek és aránypárok ellenőrzése ───────
  { type: 'section', title: 'Keverékek, receptek és aránypárok ellenőrzése' },
  {
    type: 'text',
    body: `Az arányos osztás leggyakoribb mindennapi környezete a **keverékek** és **receptek** készítése (szörp–víz, kakaó–tej, sárga–kék festék, beton összetevői). Keverékeknél mindig nézd meg pontosan, hogy a megadott mennyiség **egy összetevőre** vagy a **teljes keverékre** vonatkozik-e!`,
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
    title: 'Aránypárok ellenőrzése — így győződj meg 5 másodperc alatt a jó válaszról!',
    body: `Ha kiszámoltad a keresett mennyiségeket (például $4\\text{ dl}$ szörp és $24\\text{ dl}$ víz), két gyors próbával ellenőrizheted magad:
1. **Visszaegyszerűsítés:** írd fel a kapott számok arányát, és egyszerűsítsd! $4 : 24 \\xrightarrow{:4} 1 : 6$ — visszakaptad az eredeti arányt? ✓
2. **Feltétel-próba:** ellenőrizd a szövegben adott összeget ($4 + 24 = 28\\text{ dl}$), különbséget vagy kerületet!
- *8. osztályos extra (aránypár keresztbe szorzása):* két arány akkor egyenlő ($a : b = c : d$), ha a **külső tagok szorzata egyenlő a belső tagok szorzatával**:
  $$
  a : b = c : d \\iff a \\cdot d = b \\cdot c \\quad (\\text{pl. } 3 : 5 = 12 : 20, \\text{ mert } 3 \\cdot 20 = 5 \\cdot 12 = 60).
  $$`,
  },
  {
    type: 'figure',
    figure: (
      <MixtureBeakerDiagram
        title="Kakaó és cukor 2 : 3 arányban (150 g keverék)"
        components={[
          { label: 'Kakaópor', amountLabel: '60 g', parts: 2, color: 'amber' },
          { label: 'Cukor', amountLabel: '90 g', parts: 3, color: 'indigo' },
        ]}
        totalLabel="150 g (5 rész)"
        ratioLabel="2 : 3"
      />
    ),
    caption: 'Gyors visszaellenőrzés keveréknél: 60 + 90 = 150 g és 60 : 90 = 2 : 3 — mindkét feltétel egyszerre teljesül!',
  },
  {
    type: 'tip',
    title: 'Recept átméretezése aránnyal: mindig az 1 részre gondolj!',
    body: `Ha egy recepthez lisztet, cukrot és vajat $4 : 2 : 1$ arányban keverünk, és otthon csak **$300\\text{ g}$ lisztünk** van:
- A liszt $4\\text{ rész} = 300\\text{ g} \\implies 1\\text{ rész} = 300 : 4 = 75\\text{ g}$.
- Így cukorból $2 \\cdot 75 = 150\\text{ g}$, vajból pedig $1 \\cdot 75 = 75\\text{ g}$ szükséges, és összesen $7 \\cdot 75 = 525\\text{ g}$ tésztát kapunk!`,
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
      {
        question: `Egy dobozban piros és kék golyók aránya $2 : 5$. Ha beteszünk még $6$ piros golyót, az új arány $4 : 5$ lesz. Hány kék golyó van a dobozban?`,
        levels: NYOLCADIK,
        options: ['$10$ db', '$15$ db', '$20$ db'],
        correct: 1,
        feedback: `A kék golyók száma változatlan ($5$ rész), a pirosak $4 - 2 = 2$ résszel nőttek, ami $6$ golyó. Tehát $1\\text{ rész} = 3$ golyó, a kék golyók száma $5 \\cdot 3 = \\mathbf{15}$ db.`,
      },
      {
        question: `Egy téglalap oldalainak aránya $2 : 3$, kerülete $50\\text{ cm}$. Mekkora a rövidebbik oldala?`,
        levels: NYOLCADIK,
        options: ['$10\\text{ cm}$', '$15\\text{ cm}$', '$20\\text{ cm}$'],
        correct: 0,
        feedback: `A félkerület $50 : 2 = 25\\text{ cm}$, ami $2 + 3 = 5\\text{ rész}$. Így $1\\text{ rész} = 5\\text{ cm}$, a rövidebb oldal $2 \\cdot 5 = \\mathbf{10\\text{ cm}}$.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Nézd meg a lépésről lépésre kidolgozott alap-, közepes és nehéz feladatokat, a tipikus felvételi csapdákat és a pontozott mintafeladatokat!`,
  },
];
