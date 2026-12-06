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

export const aranyExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin az arányos feladatok szinte mindig szöveges köntösben jelennek meg: pénz vagy cukorka szétosztása, szörp–víz keverése, vagy két mennyiség arányának egyszerűsítése (gyakran eltérő mértékegységgel!). A legfontosabb kulcs, hogy azonos mértékegységre válts, és figyelj, hogy az **összeg**, az **egyik rész**, vagy a **különbség** van-e megadva.`,
    typicalTasks: [
      'Írd fel legegyszerűbb alakban a 40 cm és az 1,6 m arányát!',
      'Két testvér 3 : 5 arányban oszt el 6400 Ft-ot. Mennyit kapnak külön-külön?',
      'Egy tálban piros és kék golyók aránya 2 : 7. Kék golyóból 25-tel több van. Hány golyó van összesen?',
    ],
  },
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos központi írásbelin az arányok sokszor a többlépéses szöveges feladatokban vagy geometriai példákban bújnak meg: háromtagú arányok ($a : b : c$), törtes és tizedestörtes arányok egészre hozása, két arány **összekapcsolása** közös tag segítségével, **arányváltozás** (hozzáadás/átadás), illetve téglalap/háromszög/szakasz méreteinek kiszámítása. Érdemes az **egységrész-módszert** ($1\\text{ rész} = x$) és a tiszta lépésenkénti leírást alkalmazni.`,
    typicalTasks: [
      'Hozd a legegyszerűbb egész számokból álló alakra az 1/2 : 2/3 : 3/4 arányt!',
      'Ha a : b = 2 : 3 és b : c = 4 : 5, mekkora az a, b, c aránya és értéke, ha összegük 105?',
      'Egy téglalap oldalainak aránya 3 : 5, kerülete 64 cm. Mekkora a területe?',
    ],
  },

  // ── Alapfeladatok ──────────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Rész–rész és rész–egész arány osztálylétszámnál',
    difficulty: 1,
    levels: HATODIK,
    basedOn: 'Az arány jelentése, tagjai és a sorrend fontossága',
    problem: `Egy $6.$ osztályban **$14$ lány** és **$21$ fiú** jár. Írd fel a legegyszerűbb egész számokból álló alakban:
a) a **fiúk és a lányok** számának arányát,
b) a **lányok és az összes diák** számának arányát!`,
    steps: [
      {
        text: `**a)** Figyelj a sorrendre! Elöl a **fiúk** állnak ($21$), hátul a **lányok** ($14$). A közös osztójuk a $7$:
$$
21 : 14 \\xrightarrow{:7} \\mathbf{3 : 2}
$$`,
      },
      {
        text: `**b)** Először számoljuk ki az **összes diák** létszámát: $14 + 21 = 35$ fő.
A lányok és az összes diák aránya ($\\text{LNKO}(14; 35) = 7$):
$$
14 : 35 \\xrightarrow{:7} \\mathbf{2 : 5}
$$
*(Ellenőrzés: a $3 : 2$ arányból is látszik, hogy a lányok $2$ részt, az összes diák $3 + 2 = 5$ részt alkot. ✓)*`,
      },
    ],
    answer: `a) 3 : 2; b) 2 : 5.`,
  },
  {
    type: 'example',
    title: 'Arány felírása és egyszerűsítése eltérő mértékegységgel',
    difficulty: 1,
    basedOn: 'Arányok egyszerűsítése és mértékegységek egyeztetése',
    problem: `Add meg az alábbi mennyiségek arányát a legegyszerűbb egész számokkal felírt alakban!
a) $24$ lány és $36$ fiú aránya
b) $45\\text{ cm} : 1{,}5\\text{ m}$`,
    figure: (
      <RatioSimplifyCard
        title="b) Eltérő mértékegységek egyeztetése"
        steps={[
          { ratioText: '45 cm : 1,5 m', badge: 'különböző egységek' },
          { ratioText: '45 cm : 150 cm', opText: '1,5 m = 150 cm', badge: 'azonos egység' },
          { ratioText: '3 : 10', opText: 'osztás 15-tel (: 15)', badge: 'legegyszerűbb alak' },
        ]}
        maxWidth={410}
      />
    ),
    steps: [
      {
        text: `**a)** Mindkét szám osztható $12$-vel ($\\text{LNKO}(24; 36) = 12$):
$$
24 : 36 \\xrightarrow{:12} \\mathbf{2 : 3}
$$`,
      },
      {
        text: `**b)** Először váltsuk át az $1{,}5\\text{ m}$-t centiméterbe: $1{,}5\\text{ m} = 150\\text{ cm}$.
Ezután egyszerűsítsünk a közös osztóval ($\\text{LNKO}(45; 150) = 15$):
$$
45 : 150 \\xrightarrow{:15} \\mathbf{3 : 10}
$$`,
      },
    ],
    answer: `a) 2 : 3; b) 3 : 10.`,
  },
  {
    type: 'example',
    title: 'Arányos osztás adott összegből',
    difficulty: 1,
    basedOn: 'Arányos osztás: az egységrész-módszer (összeg adott)',
    problem: `Két barát, Bence és Dániel $4 : 5$ arányban oszt el egymás között $7200\\text{ Ft}$-ot. Hány forintot kap Bence, és mennyit Dániel?`,
    steps: [
      {
        text: `Számoljuk ki, hány egyforma egységrészre osztjuk a teljes összeget:
$$
4 + 5 = 9\\text{ rész}
$$`,
      },
      {
        text: `Határozzuk meg $1\\text{ rész}$ értékét:
$$
1\\text{ rész} = 7200 : 9 = 800\\text{ Ft}
$$`,
      },
      {
        text: `Számoljuk ki a két részt, majd ellenőrizzük az összeget:
- Bence ($4$ rész): $4 \\cdot 800 = \\mathbf{3200\\text{ Ft}}$
- Dániel ($5$ rész): $5 \\cdot 800 = \\mathbf{4000\\text{ Ft}}$
*Ellenőrzés:* $3200 + 4000 = 7200\\text{ Ft}$ és $3200 : 4000 = 4 : 5$. ✓`,
      },
    ],
    answer: `Bence 3200 Ft-ot, Dániel 4000 Ft-ot kap.`,
  },
  {
    type: 'example',
    title: 'Törtes és tizedestörtes arányok egészre hozása',
    difficulty: 1,
    levels: NYOLCADIK,
    basedOn: 'Törtes, tizedestörtes és többtagú arányok',
    problem: `Írd fel a legegyszerűbb egész számokból álló alakban!
a) $\\frac{3}{4} : \\frac{5}{6}$
b) $0{,}8 : 1{,}2 : 2$`,
    figure: (
      <RatioSimplifyCard
        title="a) Törtek eltüntetése LKKT-val"
        steps={[
          { ratioText: '3/4 : 5/6', badge: 'nevezők: 4 és 6' },
          { ratioText: '9 : 10', opText: 'szorzás 12-vel (LKKT)', badge: 'relatív prím' },
        ]}
        maxWidth={400}
      />
    ),
    steps: [
      {
        text: `**a)** A nevezők ($4$ és $6$) legkisebb közös többszöröse a $12$. Szorozzunk mindkét tagot $12$-vel:
$$
\\left(\\frac{3}{4} \\cdot 12\\right) : \\left(\\frac{5}{6} \\cdot 12\\right) = 9 : 10
$$
Mivel $9$-nek és $10$-nek nincs $1$-nél nagyobb közös osztója, ez a végső alak.`,
      },
      {
        text: `**b)** Szorozzuk meg mindhárom tagot $10$-zel (a $2$-t is!), hogy eltűnjön a tizedesvessző:
$$
0{,}8 : 1{,}2 : 2 \\xrightarrow{\\cdot 10} 8 : 12 : 20
$$
Mindhárom szám osztható $4$-gyel:
$$
8 : 12 : 20 \\xrightarrow{:4} \\mathbf{2 : 3 : 5}
$$`,
      },
    ],
    answer: `a) 9 : 10; b) 2 : 3 : 5.`,
  },

  // ── Közepes feladatok ──────────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Arányos osztás adott különbségből',
    difficulty: 2,
    basedOn: 'Arányos osztás, ha a különbség vagy az egyik rész adott',
    problem: `Egy iskolai könyvtárban a regények és a képregények számának aránya $7 : 3$. Ha regényből $120$ darabbal több van, mint képregényből, hány regény és hány képregény van a könyvtárban?`,
    figure: (
      <RatioPartsBar
        title="7 : 3 arány, különbség = 120 db"
        parts={[7, 3]}
        labels={['Regény (7 rész)', 'Képregény (3 rész)']}
        diffLabel="4 rész = 120 db"
        partValueLabel="1 rész = 120 : (7 − 3) = 30 db"
        maxWidth={430}
      />
    ),
    steps: [
      {
        text: `A regények $7$ részt, a képregények $3$ részt tesznek ki, így a kettő közötti különbség:
$$
7 - 3 = 4\\text{ rész}
$$`,
      },
      {
        text: `Ez a $4$ rész éppen $120$ könyvnek felel meg, tehát:
$$
1\\text{ rész} = 120 : 4 = 30\\text{ db}
$$`,
      },
      {
        text: `Kiszámítjuk a két darabszámot:
- Regények: $7 \\cdot 30 = \\mathbf{210\\text{ db}}$
- Képregények: $3 \\cdot 30 = \\mathbf{90\\text{ db}}$
*Ellenőrzés:* $210 - 90 = 120\\text{ db}$ ✓, és $210 : 90 = 7 : 3$ ✓.`,
      },
    ],
    answer: `210 regény és 90 képregény van a könyvtárban.`,
  },
  {
    type: 'example',
    title: 'Arányos osztás adott egyik részből: festékkeverés',
    difficulty: 2,
    levels: HATODIK,
    basedOn: 'Arányos osztás, ha a különbség vagy az egyik rész adott',
    problem: `Egy festő zöld festéket kever úgy, hogy **sárga** és **kék** festéket **$3 : 4$ arányban** önt össze.
a) Ha **$18\\text{ dl}$ sárga** festéket használ fel, hány dl **kék** festéket kell hozzákevernie?
b) Hány liter **zöld** festék keletkezik összesen?`,
    steps: [
      {
        text: `**a)** Itt nem az összeg, hanem az **egyik rész** (a sárga festék, vagyis $3\\text{ rész}$) adott:
$$
3\\text{ rész} = 18\\text{ dl} \\implies 1\\text{ rész} = 18 : 3 = 6\\text{ dl}.
$$
A kék festék $4\\text{ rész}$, tehát:
$$
4 \\cdot 6 = \\mathbf{24\\text{ dl}}.
$$`,
      },
      {
        text: `**b)** Összesen $3 + 4 = 7\\text{ rész}$ zöld festék készül:
$$
18 + 24 = 42\\text{ dl} = \\mathbf{4{,}2\\text{ liter}}.
$$
*(Ellenőrzés: $7 \\cdot 6 = 42\\text{ dl}$, és $18 : 24 \\xrightarrow{:6} 3 : 4$. ✓)*`,
      },
    ],
    answer: `a) 24 dl kék festék kell; b) összesen 4,2 liter (42 dl) zöld festék keletkezik.`,
  },
  {
    type: 'example',
    title: 'Szörp és víz keverése adott összetevőből',
    difficulty: 2,
    levels: HATODIK,
    basedOn: 'Keverékek, receptek és aránypárok ellenőrzése',
    problem: `A málnaszörp flakonján ez áll: *„Keverési arány $1 : 6$”* (vagyis $1$ rész szörphöz $6$ rész vizet öntünk).
a) Hány liter üdítőital készíthető $0{,}5\\text{ liter}$ szörpből?
b) Hány dl szörp és hány dl víz kell, ha pontosan $2{,}8\\text{ liter}$ ($28\\text{ dl}$) italt szeretnénk keverni?`,
    figure: (
      <MixtureBeakerDiagram
        title="b) 28 dl szörpös ital 1 : 6 arányban"
        components={[
          { label: 'Szörp', amountLabel: '4 dl', parts: 1, color: 'purple' },
          { label: 'Víz', amountLabel: '24 dl', parts: 6, color: 'emerald' },
        ]}
        totalLabel="28 dl (7 rész)"
        ratioLabel="1 : 6"
        maxWidth={420}
      />
    ),
    steps: [
      {
        text: `**a)** Itt a szörp ($1\\text{ rész}$) mennyisége adott: $1\\text{ rész} = 0{,}5\\text{ liter}$.
Az elkészült ital $1 + 6 = 7\\text{ részből}$ áll, ezért:
$$
7 \\cdot 0{,}5 = \\mathbf{3{,}5\\text{ liter}}
$$
(Ellenőrzés: $0{,}5\\text{ l}$ szörp $+ 3\\text{ l}$ víz $= 3{,}5\\text{ l}$.) ✓`,
      },
      {
        text: `**b)** Most a teljes keverék adott: $2{,}8\\text{ l} = 28\\text{ dl}$, ami $1 + 6 = 7\\text{ rész}$.
$$
1\\text{ rész} = 28 : 7 = 4\\text{ dl}
$$
- Szörp ($1\\text{ rész}$): $\\mathbf{4\\text{ dl}}$
- Víz ($6\\text{ rész}$): $6 \\cdot 4 = \\mathbf{24\\text{ dl}}$`,
      },
    ],
    answer: `a) 3,5 liter ital; b) 4 dl szörp és 24 dl víz.`,
  },
  {
    type: 'example',
    title: 'Két arány összekapcsolása és közös elosztás',
    difficulty: 2,
    levels: NYOLCADIK,
    basedOn: 'Arányok összekapcsolása közös tag segítségével',
    problem: `Három testvér, Anna, Bence és Csaba együtt $105$ darab gesztenyét gyűjtött. Anna és Bence gesztenyéinek aránya $2 : 3$, Bence és Csaba gesztenyéinek aránya pedig $4 : 5$. Hány gesztenyét gyűjtött Csaba?`,
    figure: (
      <RatioChainLink a1={2} b1={3} b2={4} c2={5} labels={['Anna', 'Bence', 'Csaba']} maxWidth={420} />
    ),
    steps: [
      {
        text: `Kapcsoljuk össze a két arányt a közös szereplő (Bence) segítségével! Bence az első arányban $3$, a másodikban $4$. A $\\text{LKKT}(3; 4) = 12$:
- Anna : Bence $= 2 : 3 \\xrightarrow{\\cdot 4} 8 : 12$
- Bence : Csaba $= 4 : 5 \\xrightarrow{\\cdot 3} 12 : 15$
Így a közös háromtagú arány:
$$
\\text{Anna} : \\text{Bence} : \\text{Csaba} = 8 : 12 : 15
$$`,
      },
      {
        text: `Az összes rész száma:
$$
8 + 12 + 15 = 35\\text{ rész}
$$
Ez felel meg a $105$ gesztenyének, tehát:
$$
1\\text{ rész} = 105 : 35 = 3\\text{ db}
$$`,
      },
      {
        text: `Csabának $15$ rész jut: $15 \\cdot 3 = \\mathbf{45\\text{ db}}$.
(Anna: $8 \\cdot 3 = 24$, Bence: $12 \\cdot 3 = 36$. Ellenőrzés: $24 + 36 + 45 = 105$, $24:36 = 2:3$, $36:45 = 4:5$.) ✓`,
      },
    ],
    answer: `Csaba 45 gesztenyét gyűjtött.`,
  },
  {
    type: 'example',
    title: 'Téglalap oldalai kerületből és arányból',
    difficulty: 2,
    levels: NYOLCADIK,
    basedOn: 'Geometriai arányfeladatok',
    problem: `Egy téglalap két szomszédos oldalának aránya $3 : 5$, a téglalap kerülete pedig $64\\text{ cm}$. Mekkora a téglalap területe?`,
    figure: <GeometricRatioDiagram maxWidth={430} />,
    steps: [
      {
        text: `Először számoljuk ki a **félkerületet**, vagyis a két szomszédos oldal összegét!
$$
a + b = \\frac{K}{2} = \\frac{64}{2} = 32\\text{ cm}
$$`,
      },
      {
        text: `Ez a $32\\text{ cm}$ oszlik meg $3 : 5$ arányban, vagyis $3 + 5 = 8\\text{ részre}$:
$$
1\\text{ rész} = 32 : 8 = 4\\text{ cm}
$$
Az oldalak hossza: $a = 3 \\cdot 4 = 12\\text{ cm}$ és $b = 5 \\cdot 4 = 20\\text{ cm}$.
*Ellenőrzés:* $K = 2 \\cdot (12 + 20) = 64\\text{ cm}$. ✓`,
      },
      {
        text: `A téglalap területe:
$$
T = a \\cdot b = 12 \\cdot 20 = \\mathbf{240\\text{ cm}^2}
$$`,
      },
    ],
    answer: `A téglalap területe 240 cm².`,
  },

  // ── Nehéz feladatok ────────────────────────────────────────
  { type: 'section', title: 'Nehéz feladatok' },
  {
    type: 'example',
    title: 'Kétlépcsős arányváltozás átadással és ajándékkal',
    difficulty: 3,
    levels: HATODIK,
    basedOn: 'Arányos osztás, ha a különbség vagy az egyik rész adott',
    problem: `Anna és Bence matricáinak aránya kezdetben $3 : 5$, és Bencének $16$-tal több matricája van, mint Annának.
a) Hány matricája van egyenként?
b) Hány matricát adjon át Bence Annának, hogy egyenlő legyen a matricáik száma?
c) Ha ezután Anna kap még kívülről $8$ matricát ajándékba, mi lesz az új arányuk legegyszerűbb alakban?`,
    steps: [
      {
        text: `**a)** Bencének $5 - 3 = 2$ résszel van több matricája, és ez $16$ matricának felel meg:
$$
1\\text{ rész} = 16 : 2 = 8\\text{ matrica}
$$
Így Annának $3 \\cdot 8 = \\mathbf{24}$, Bencének pedig $5 \\cdot 8 = \\mathbf{40}$ matricája van.`,
      },
      {
        text: `**b)** Összesen $24 + 40 = 64$ matricájuk van. Egyenlő elosztáshoz mindkettőnek $64 : 2 = 32$ matricája kell legyen.
Tehát Bencének $40 - 32 = \\mathbf{8}$ matricát kell átadnia Annának (a különbség felét!).`,
      },
      {
        text: `**c)** Az átadás után mindkettőnek $32$ matricája van. Ha Anna még kap $8$-at, akkor Annának $32 + 8 = 40$, Bencének $32$ matricája lesz.
Az új arány:
$$
40 : 32 \\xrightarrow{:8} \\mathbf{5 : 4}
$$`,
      },
    ],
    answer: `a) Anna 24, Bence 40; b) 8 matricát; c) 5 : 4.`,
  },
  {
    type: 'example',
    title: 'Arányváltozás hozzáadással: állandó összetevő módszere',
    difficulty: 3,
    levels: NYOLCADIK,
    basedOn: 'Arányváltozás: hozzáadás, elvétel és átadás',
    problem: `Egy szakkörön a lányok és a fiúk számának aránya kezdetben **$2 : 3$**. A félév közepén jelentkezik **$6$ új lány** (a fiúk létszáma nem változik), így az új lány : fiú arány **$4 : 3$** lesz.
a) Hány lány és hány fiú járt eredetileg a szakkörre?
b) Hány fiúnak kellene még csatlakoznia, hogy a létszámuk újra megegyezzen a lányokéval?`,
    figure: (
      <RatioChangeCompare
        title="Lányok : fiúk = 2 : 3 → +6 lány → 4 : 3"
        itemALabel="Lányok"
        itemBLabel="Fiúk"
        beforeA={2}
        beforeB={3}
        afterA={4}
        afterB={3}
        changeBadge="+6 lány (= +2 rész) | Fiúk száma változatlan!"
        constantSide="B"
        footerNote="2 rész = 6 fő → 1 rész = 3 fő."
      />
    ),
    steps: [
      {
        text: `**a)** Mivel a **fiúk száma nem változott**, és mindkét arányban **$3$ rész** szerepel a fiúknál ($2 : 3$ és $4 : 3$), az egységrész ugyanakkora maradt!
A lányok száma $2$ részről $4$ részre nőtt, vagyis $+2$ résszel:
$$
2\\text{ rész} = 6\\text{ fő} \\implies 1\\text{ rész} = 3\\text{ fő}.
$$
Eredetileg tehát:
- Lányok: $2 \\cdot 3 = \\mathbf{6\\text{ fő}}$,
- Fiúk: $3 \\cdot 3 = \\mathbf{9\\text{ fő}}$.`,
      },
      {
        text: `**b)** A $6$ új lány érkezése után $6 + 6 = 12$ lány és $9$ fiú jár a szakkörre.
Ahhoz, hogy a fiúk száma is $12$ legyen, még $12 - 9 = \\mathbf{3\\text{ fiúnak}}$ kellene csatlakoznia.
*(Ellenőrzés: $12 : 9 = 4 : 3$, és $+3$ fiú után $12 : 12 = 1 : 1$. ✓)*`,
      },
    ],
    answer: `a) Eredetileg 6 lány és 9 fiú járt a szakkörre; b) még 3 fiúnak kellene csatlakoznia.`,
  },
  {
    type: 'example',
    title: 'Szakasz osztása adott arányban két lépcsőben',
    difficulty: 3,
    levels: NYOLCADIK,
    basedOn: 'Geometriai arányfeladatok',
    problem: `Egy **$84\\text{ cm}$** hosszú $AB$ szakaszt a $P$ belső pont $AP : PB = 3 : 4$ arányban oszt két részre. Ezután a $PB$ szakaszt a $Q$ belső pont $PQ : QB = 1 : 3$ arányban osztja. Mekkora az **$AQ$** szakasz hossza?`,
    steps: [
      {
        text: `Először osszuk fel a $84\\text{ cm}$-es $AB$ szakaszt $3 : 4$ arányban ($3 + 4 = 7\\text{ rész}$):
$$
1\\text{ rész} = 84 : 7 = 12\\text{ cm}.
$$
- $AP = 3 \\cdot 12 = 36\\text{ cm}$,
- $PB = 4 \\cdot 12 = 48\\text{ cm}$. *(Ellenőrzés: $36 + 48 = 84\\text{ cm}$. ✓)*`,
      },
      {
        text: `Most osszuk fel a $48\\text{ cm}$-es $PB$ szakaszt $1 : 3$ arányban ($1 + 3 = 4\\text{ új rész}$):
$$
1\\text{ új rész} = 48 : 4 = 12\\text{ cm}.
$$
Így $PQ = 1 \\cdot 12 = 12\\text{ cm}$ és $QB = 3 \\cdot 12 = 36\\text{ cm}$.`,
      },
      {
        text: `Mivel a pontok sorrendje az egyenesen $A - P - Q - B$, az $AQ$ szakasz hossza:
$$
AQ = AP + PQ = 36 + 12 = \\mathbf{48\\text{ cm}} \\quad (\\text{vagy } AB - QB = 84 - 36 = 48\\text{ cm}).
$$`,
      },
    ],
    answer: `Az AQ szakasz hossza 48 cm.`,
  },
  {
    type: 'example',
    title: 'Három összetevős keverék és utólagos hígítás',
    difficulty: 3,
    levels: NYOLCADIK,
    basedOn: 'Keverékek, receptek és aránypárok ellenőrzése',
    problem: `Egy limonádéhoz citromlevet, bodzaszörpöt és szénsavas vizet $2 : 3 : 5$ arányban keverünk, összesen $2\\text{ litert}$ ($20\\text{ dl}$).
a) Hány dl van az egyes összetevőkből?
b) Hány dl vizet kell még hozzáönteni ehhez a keverékhez, hogy a citromlé és a víz aránya $1 : 3$ legyen?`,
    figure: (
      <MixtureBeakerDiagram
        title="20 dl limonádé 2 : 3 : 5 arányban"
        components={[
          { label: 'Citromlé', amountLabel: '4 dl', parts: 2, color: 'amber' },
          { label: 'Bodzaszörp', amountLabel: '6 dl', parts: 3, color: 'purple' },
          { label: 'Víz', amountLabel: '10 dl', parts: 5, color: 'emerald' },
        ]}
        totalLabel="20 dl (10 rész)"
        ratioLabel="2 : 3 : 5"
        maxWidth={430}
      />
    ),
    steps: [
      {
        text: `**a)** Összesen $2 + 3 + 5 = 10\\text{ rész}$ van, ami $20\\text{ dl}$-nek felel meg:
$$
1\\text{ rész} = 20 : 10 = 2\\text{ dl}
$$
Így citromléből $2 \\cdot 2 = \\mathbf{4\\text{ dl}}$, bodzaszörpből $3 \\cdot 2 = \\mathbf{6\\text{ dl}}$, vízből $5 \\cdot 2 = \\mathbf{10\\text{ dl}}$ van a kancsóban.`,
      },
      {
        text: `**b)** Víz hozzáadásakor a citromlé mennyisége **változatlan** ($4\\text{ dl}$ marad)!
Ha a kívánt arány $\\text{citromlé} : \\text{víz} = 1 : 3$, akkor a víznek a citromlé $3$-szorosának kell lennie:
$$
\\text{szükséges víz} = 3 \\cdot 4 = 12\\text{ dl}
$$
Mivel már $10\\text{ dl}$ víz van a keverékben, még $12 - 10 = \\mathbf{2\\text{ dl}}$ vizet kell hozzáönteni.`,
      },
    ],
    answer: `a) 4 dl citromlé, 6 dl bodzaszörp, 10 dl víz; b) 2 dl vizet kell még hozzáönteni.`,
  },
  {
    type: 'example',
    title: 'Háromszög szögei és adott átlag visszafejtése',
    difficulty: 3,
    levels: NYOLCADIK,
    basedOn: 'Geometriai arányfeladatok',
    problem: `a) Egy háromszög belső szögeinek aránya $\\frac{1}{2} : \\frac{1}{3} : \\frac{1}{6}$. Mekkora a háromszög legnagyobb belső szöge?
b) Három szám aránya $2 : 5 : 8$, és az átlaguk $25$. Mennyi a legnagyobb és a legkisebb szám különbsége?`,
    steps: [
      {
        text: `**a) Háromszög szögei:** hozzuk egészre a $\\frac{1}{2} : \\frac{1}{3} : \\frac{1}{6}$ arányt az $\\text{LKKT}(2; 3; 6) = 6$-tal szorozva:
$$
3 : 2 : 1
$$
A háromszög belső szögeinek összege $180^\\circ$, az összes rész $3 + 2 + 1 = 6\\text{ rész}$:
$$
1\\text{ rész} = 180^\\circ : 6 = 30^\\circ
$$
A legnagyobb szög $3 \\cdot 30^\\circ = \\mathbf{90^\\circ}$ (derékszögű háromszög).`,
      },
      {
        text: `**b) Adott átlag visszafejtése:** ha $3$ szám átlaga $25$, akkor az összegük:
$$
S = 3 \\cdot 25 = 75
$$
Az arány $2 : 5 : 8$, tehát összesen $2 + 5 + 8 = 15\\text{ rész}$ van:
$$
1\\text{ rész} = 75 : 15 = 5
$$
A legnagyobb és legkisebb szám különbsége $8 - 2 = 6\\text{ rész}$, vagyis $6 \\cdot 5 = \\mathbf{30}$.`,
      },
    ],
    answer: `a) 90°; b) 30.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'Az arány sorrendjét felcseréli vagy a rész–egész arányt összekeveri',
    wrong: `„Egy dobozban $4$ piros és $6$ kék golyó van, tehát a kék és piros golyók aránya $2 : 3$, a pirosak az összes golyóhoz pedig $2 : 3$.”`,
    why: `A sorrend mindig kötött: *kék : piros* $= 6 : 4 = 3 : 2$! A *piros : összes* aránynál pedig az összes golyó $4 + 6 = 10$ db.`,
    right: `Kék : piros $= 6 : 4 = 3 : 2$; piros : összes $= 4 : 10 = 2 : 5$.`,
  },
  {
    type: 'mistake',
    title: 'Különböző mértékegységek közvetlen egyszerűsítése',
    wrong: `„$15\\text{ perc} : 1\\text{ óra} = 15 : 1$.”`,
    why: `A perc és az óra eltérő mértékegység! Nem hagyható el egyszerűen a mértékegység átváltás nélkül.`,
    right: `$15\\text{ perc} : 60\\text{ perc} = 15 : 60 \\xrightarrow{:15} 1 : 4$.`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Törtes arány szorzásánál valamelyik tagot kihagyja',
    wrong: `„$\\frac{2}{3} : 4 = 2 : 4 = 1 : 2$.”`,
    why: `Ha a $\\frac{2}{3}$-ot megszorozzuk $3$-mal, hogy eltűnjön a nevező, akkor az egész $4$-et is kötelező megszorozni $3$-mal!`,
    right: `$\\frac{2}{3} : 4 \\xrightarrow{\\cdot 3} 2 : 12 \\xrightarrow{:2} 1 : 6$.`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Belső átadásnál megfeledkezik arról, hogy mindkét fél mennyisége változik',
    wrong: `„Bencének $16$-tal több matricája van, mint Annának, tehát ha $16$ matricát ad át Annának, egyenlő lesz nekik.”`,
    why: `Ha Bence $16$-ot ad át Annának, Bencének $16$-tal kevesebb, Annának viszont $16$-tal **több** lesz — a különbségük tehát $2 \\cdot 16 = 32$-vel változik meg, így Anna kerül előnybe!`,
    right: `Belső átadásnál mindig a **különbség felét** ($16 : 2 = 8$ matricát) kell átadni az egyenlőséghez!`,
  },
  {
    type: 'tip',
    title: 'Gyors visszaellenőrzés minden arányos feladat végén',
    body: `Ha kijöttek a konkrét számok (pl. $120\\text{ cm}$ és $200\\text{ cm}$), szánj $10$ másodpercet két villám-ellenőrzésre:
1. Egyszerűsítsd vissza a kapott két szám arányát ($120 : 200 \\xrightarrow{:40} 3 : 5$) — **visszakaptad** az eredeti arányt?
2. Ellenőrizd a szövegben adott feltételt (összeg, különbség, kerület vagy átlag) a konkrét számokkal!`,
  },

  // ── Így jöhet a felvételin ─────────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Arányos osztás, mértékegység és keverék (6. osztály)',
    points: 5,
    levels: HATODIK,
    problem: `Oldd meg az alábbi három feladatot! Írd le a számolás menetét is!
a) Írd fel legegyszerűbb egész számokból álló alakban: $45\\text{ cm} : 1{,}5\\text{ m}$!
b) Egy kakaós süteményhez kakaóport és cukrot $2 : 3$ arányban keverünk. Hány gramm cukor kell $150\\text{ g}$ ilyen keverék elkészítéséhez?
c) Egy dobozban piros és zöld golyók vannak $3 : 7$ arányban. Ha zöldből $24$-gyel több van, mint pirosból, hány golyó van **összesen** a dobozban?`,
    steps: [
      {
        text: `**a)** Váltsuk át $1{,}5\\text{ m} = 150\\text{ cm}$-re, majd egyszerűsítsünk $15$-tel:
$$
45 : 150 \\xrightarrow{:15} \\mathbf{3 : 10}
$$`,
      },
      {
        text: `**b)** Összesen $2 + 3 = 5\\text{ rész}$ van.
$1\\text{ rész} = 150 : 5 = 30\\text{ g}$.
A cukor ($3\\text{ rész}$): $3 \\cdot 30 = \\mathbf{90\\text{ g}}$.`,
      },
      {
        text: `**c)** A különbség $7 - 3 = 4\\text{ rész}$, ami $24$ golyót jelent.
$1\\text{ rész} = 24 : 4 = 6\\text{ golyó}$.
Összesen $3 + 7 = 10\\text{ rész}$ van a dobozban: $10 \\cdot 6 = \\mathbf{60\\text{ golyó}}$.`,
      },
    ],
    answer: `a) 3 : 10; b) 90 g cukor; c) 60 golyó összesen.`,
    scoring: [
      `a) 1 pont: az azonos mértékegységre hozásért és a legegyszerűbb alakért ($3 : 10$).`,
      `b) 2 pont: 1 pont az egységrész ($30\\text{ g}$) kiszámításáért, 1 pont a cukor tömegéért ($90\\text{ g}$).`,
      `c) 2 pont: 1 pont a különbségből kapott egységrészért ($24 : 4 = 6$), 1 pont az összes golyó számáért ($60$).`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Arányok összekapcsolása, átlag és jutalomelosztás (8. osztály)',
    points: 6,
    levels: NYOLCADIK,
    problem: `Egy iskola három 8. osztálya ($8.\\text{a}$, $8.\\text{b}$, $8.\\text{c}$) papírgyűjtő versenyen vett részt. A $8.\\text{a}$ és a $8.\\text{b}$ által gyűjtött papír tömegének aránya $3 : 4$, míg a $8.\\text{b}$ és a $8.\\text{c}$ aránya $6 : 5$. A három osztály átlagosan $124\\text{ kg}$ papírt gyűjtött osztályonként.
a) Határozd meg a három osztály által gyűjtött papírtömegek közös $8.\\text{a} : 8.\\text{b} : 8.\\text{c}$ arányát!
b) Hány kilogramm papírt gyűjtött külön-külön a három osztály?
c) A gyűjtésért kapott $62\\,000\\text{ Ft}$-os jutalmat az osztályok között az összegyűjtött papír arányában osztják szét. Hány forintot kap a $8.\\text{c}$ osztály?`,
    steps: [
      {
        text: `**a)** A közös tag a $8.\\text{b}$ ($4$ és $6$), $\\text{LKKT}(4; 6) = 12$:
- $8.\\text{a} : 8.\\text{b} = 3 : 4 = 9 : 12$
- $8.\\text{b} : 8.\\text{c} = 6 : 5 = 12 : 10$
Tehát a közös arány: $\\mathbf{9 : 12 : 10}$.`,
      },
      {
        text: `**b)** A három osztály által gyűjtött összes papír: $3 \\cdot 124 = 372\\text{ kg}$.
Az összes rész száma: $9 + 12 + 10 = 31\\text{ rész}$.
$1\\text{ rész} = 372 : 31 = 12\\text{ kg}$.
- $8.\\text{a}$: $9 \\cdot 12 = \\mathbf{108\\text{ kg}}$
- $8.\\text{b}$: $12 \\cdot 12 = \\mathbf{144\\text{ kg}}$
- $8.\\text{c}$: $10 \\cdot 12 = \\mathbf{120\\text{ kg}}$
*Ellenőrzés:* $(108 + 144 + 120) : 3 = 372 : 3 = 124\\text{ kg}$. ✓`,
      },
      {
        text: `**c)** A $62\\,000\\text{ Ft}$ szintén $31\\text{ részre}$ oszlik:
$1\\text{ rész} = 62\\,000 : 31 = 2000\\text{ Ft}$.
A $8.\\text{c}$ osztály $10$ részt kap: $10 \\cdot 2000 = \\mathbf{20\\,000\\text{ Ft}}$.`,
      },
    ],
    answer: `a) 9 : 12 : 10; b) 8.a: 108 kg, 8.b: 144 kg, 8.c: 120 kg; c) 20 000 Ft.`,
    scoring: [
      `a) 2 pont: 1 pont a közös tag LKKT-jának ($12$) felismeréséért, 1 pont a pontos $9 : 12 : 10$ arányért.`,
      `b) 2 pont: 1 pont az összes tömeg ($372\\text{ kg}$) és az egységrész ($12\\text{ kg}$) kiszámításáért, 1 pont a három osztály helyes tömegéért.`,
      `c) 2 pont: 1 pont az egy részre jutó összeg ($2000\\text{ Ft}$) kiszámításáért, 1 pont a $8.\\text{c}$ jutalmáért ($20\\,000\\text{ Ft}$).`,
    ],
  },
  {
    type: 'link',
    levels: HATODIK,
    target: 'theory',
    body: `Ha elakadtál valamelyik lépésben, nézd át újra az elméleti összefoglalót, a mértékegység-egyeztetés lépéseit és az egységrész-módszer táblázatát.`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'theory',
    body: `Ha elakadtál valamelyik lépésben, nézd át újra az elméleti összefoglalót, az egységrész-módszer táblázatát és az aránylánc ábráját.`,
  },
];
