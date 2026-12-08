import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  CompoundProportionFlow,
  DirectProportionGraph,
  HarmonicVsWeightedSpeed,
  InverseProportionGraph,
  MapScaleLengthVsArea,
  ProportionComparisonCards,
  ProportionCrossMultiply,
  ProportionalDivisionBar,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 7.1 Egyenes és fordított arányosság, arányos osztás – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const aranyossagTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `Középszinten az arányosság és az arányos osztás szinte minden feladatsorban előkerül: az **I. részben 2–4 pontos** gyors szöveges feladatként (térkép méretaránya, recept átszámítása, munkások és napok, háromszög szögeinek arányos osztása), a **II. részben pedig összetettebb gyakorlati feladatok** (bevétel/költség felosztása, alaprajz és terület, üzemanyag-fogyasztás, keverési arányok) alapjaként. A pontszerzés kulcsa: az **egyenes és fordított arányosság biztos megkülönböztetése**, a **mértékegységek azonosra váltása**, valamint a **nem arányos** (pl. alapdíjas) helyzetek felismerése.`,
    typicalTasks: [
      'Egy $1 : 25\\,000$ méretarányú térképen két kilátó távolsága $6{,}4\\text{ cm}$. Hány kilométer a két kilátó légvonalbeli távolsága a valóságban?',
      'Egy háromszög belső szögeinek aránya $2 : 3 : 7$. Mekkorák a háromszög szögei?',
      'Hat azonos teljesítményű szivattyú $10$ óra alatt ürít ki egy tartályt. Hány óra alatt ürítené ki ugyanazt a tartályt $4$ ilyen szivattyú?',
      'Három barát $450\\,000\\text{ Ft}$ nyereséget a befektetett tőkéjük arányában ($3 : 5 : 7$) oszt fel egymás között. Mennyi pénzt kapnak külön-külön?',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten az arányossági gondolkodás **többlépcsős modellezési feladatokban** jelenik meg: több arányt kell **láncba kapcsolni** ($a : b$ és $b : c \\to a : b : c$), térképi vagy makett-feladatokban a **hosszúság-, terület- és térfogatarány** ($M,\\ M^2,\\ M^3$) közötti összefüggést kell használni, több változó együttes hatását (**összetett arányosság**: gépek száma, munkanapok, műszakhossz, darabszám) kell kezelni, és előfordul a **fordítottan arányos osztás**, illetve a **harmonikus közép** (oda-vissza átlagsebesség) is.`,
    typicalTasks: [
      'Egy ötvözetben a réz és a cink tömegének aránya $3 : 4$, a cink és az ón tömegének aránya $6 : 5$. Milyen arányban van a három fém az ötvözetben?',
      'Egy $1 : 50\\,000$ méretarányú térképen egy tó területe $12\\text{ cm}^2$. Hány négyzetkilométer a tó valóságos területe?',
      'Ha $5$ azonos gép napi $8$ órás üzemmel $6$ nap alatt $1800$ alkatrészt gyárt, hány nap alatt gyárt le $4$ ilyen gép napi $10$ órás üzemmel $2250$ alkatrészt?',
      'Osszon fel $260\\,000\\text{ Ft}$-ot három versenyző között a futásidejükkel ($2$, $3$ és $4$ perc) fordítottan arányosan!',
    ],
  },
  {
    type: 'text',
    body: `Az arányosság a mindennapi élet és a természettudományok egyik legalapvetőbb modellje: a boltban a tömeg és az ár, a térképen a rajzolt és a valódi távolság, a konyhában a hozzávalók mennyisége, a fizikában a sebesség, az idő és az út mind arányossági kapcsolatokkal írható le.`,
  },

  // ── 1. Arány, arányérték és mértékegységek ──
  { type: 'section', title: 'Arány, arányérték és mértékegységek' },
  {
    type: 'definition',
    term: 'Arány és arányérték',
    body: `Két nem nulla valós szám, $a$ és $b$ **aránya** az $a : b$ (kiolvasva: „$a$ aránylik $b$-hez”) kifejezés. Az arány **értéke (arányérték)** az $a$ és $b$ számok hányadosa:

$$
\\frac{a}{b} \\qquad (b \\ne 0)
$$

Az $a$ számot az arány **első (elülső)**, a $b$ számot pedig **második (hátulsó) tagjának** nevezzük. Két arány akkor egyenlő, ha az arányértékük megegyezik: például $6 : 9 = 2 : 3$, mert $\\dfrac{6}{9} = \\dfrac{2}{3}$.`,
  },
  {
    type: 'rule',
    title: 'Arány egyszerűsítése és bővítése',
    body: `Egy arány értéke **nem változik**, ha mindkét (vagy többtagú arány esetén mindegyik) tagját **ugyanazzal a nem nulla számmal** megszorozzuk vagy elosztjuk:

$$
a : b = (k \\cdot a) : (k \\cdot b) \\qquad (k \\ne 0)
$$

- **Legkisebb egész számok arányára hozás:** egész tagoknál osztunk a legnagyobb közös osztójukkal (pl. $24 : 36 = 2 : 3$).
- **Törtek és tizedes törtek aránya:** közös nevezővel vagy $10$ hatványával szorzunk (pl. $\\dfrac{2}{3} : \\dfrac{3}{4} = 8 : 9$; illetve $0{,}4 : 1{,}2 = 4 : 12 = 1 : 3$).`,
  },
  {
    type: 'rule',
    title: 'Azonos mértékegység szabálya',
    body: `Két azonos fajta mennyiség (pl. két hosszúság, két tömeg vagy két időtartam) arányát **csak azonos mértékegységben** szabad felírni!

Például $40\\text{ cm}$ és $2\\text{ m}$ aránya **nem** $40 : 2 = 20 : 1$, hanem először átváltjuk: $2\\text{ m} = 200\\text{ cm}$, így a helyes arány:

$$
40\\text{ cm} : 200\\text{ cm} = 40 : 200 = 1 : 5
$$

A kész arány már **mértékegység nélküli** (dimenziótlan) szám.`,
  },
  {
    type: 'tip',
    title: 'Az arány sorrendje számít!',
    body: `Ha a feladat azt kérdezi, hogy „milyen az **eladott** és a **maradék** almák aránya”, akkor az első tag az eladott, a második a maradék! Ha megfordítod ($a : b$ helyett $b : a$), a reciprokát kapod, ami az érettségin pontvesztéssel jár. Mindig írd ki magadnak a sorrendet szavakkal is (pl. $\\text{eladott} : \\text{maradék}$).`,
  },

  // ── 2. Aránypár és keresztbeszorzás ──
  { type: 'section', title: 'Aránypár és keresztbeszorzás' },
  {
    type: 'definition',
    term: 'Aránypár',
    body: `Két egyenlő arány összekapcsolását **aránypárnak** nevezzük:

$$
a : b = c : d \\qquad (b \\ne 0,\\ d \\ne 0)
$$

Itt $a$ és $d$ a **külső tagok**, $b$ és $c$ pedig a **belső tagok**.`,
  },
  {
    type: 'figure',
    figure: <ProportionCrossMultiply />,
    caption: 'Aránypár és keresztbeszorzás: a külső tagok szorzata megegyezik a belső tagok szorzatával ($a \\cdot d = b \\cdot c$).',
  },
  {
    type: 'rule',
    title: 'Az aránypár alaptulajdonsága (keresztbeszorzás)',
    body: `Minden aránypárban a **külső tagok szorzata egyenlő a belső tagok szorzatával**:

$$
a : b = c : d \\quad \\Longleftrightarrow \\quad \\frac{a}{b} = \\frac{c}{d} \\quad \\Longleftrightarrow \\quad a \\cdot d = b \\cdot c \\qquad (b, d \\ne 0)
$$

Ha az aránypár egyik tagja ismeretlen (pl. $x$), keresztbeszorzással azonnal egyszerű elsőfokú egyenletet kapunk:

$$
3 : 5 = x : 20 \\implies 5x = 3 \\cdot 20 = 60 \\implies x = 12
$$`,
  },
  {
    type: 'tip',
    title: 'Egyszerűsíts szorzás előtt!',
    body: `Keresztbeszorzásnál nem érdemes nagy számokat összeszorozni, hogy aztán rögtön osszunk: írd fel előbb törtként, és **egyszerűsíts**! Például $18 : 24 = x : 36$ esetén előbb $18 : 24 = 3 : 4$, innen $x = \\dfrac{3 \\cdot 36}{4} = 3 \\cdot 9 = 27$ — fejben, számológép nélkül is villámgyors.`,
  },

  // ── 3. Egyenes arányosság: jellemzők és grafikon ──
  { type: 'section', title: 'Egyenes arányosság: jellemzők és grafikon' },
  {
    type: 'definition',
    term: 'Egyenes arányosság',
    body: `Két változó mennyiség ($x$ és $y$) **egyenesen arányos**, ha bármely összetartozó, nullától különböző értékpárjuk **hányadosa állandó**:

$$
\\frac{y}{x} = c \\quad \\Longleftrightarrow \\quad y = c \\cdot x \\qquad (c \\ne 0\\text{ állandó})
$$

A $c$ állandót **arányossági tényezőnek** nevezzük. Ha $x$-et $k$-szorosára változtatjuk ($k \\ne 0$), akkor $y$ is pontosan a **$k$-szorosára** változik.`,
  },
  {
    type: 'figure',
    figure: <DirectProportionGraph />,
    caption: 'Az egyenes arányosság ($y = c \\cdot x$) grafikonja minden esetben az origón áthaladó egyenes (vagy félegyenes, ha $x \\ge 0$).',
  },
  {
    type: 'rule',
    title: 'Az egyenes arányosság 4 ismérve',
    body: `Honnan ismered fel biztosan az egyenes arányosságot?
1. **Szorzásos szabály:** ha az egyik mennyiség $2$-szeresére, $3$-szorosára vagy felére változik, a másik is pontosan $2$-szeresére, $3$-szorosára vagy felére változik.
2. **Állandó hányados:** minden $(x; y)$ párra ($x \\ne 0$) ugyanaz a $\\dfrac{y}{x} = c$ érték jön ki.
3. **Origó-teszt:** ha $x = 0$, akkor $y = 0$ is (nincs alapdíj vagy kezdőérték).
4. **Grafikon:** az origón átmenő egyenes, amelynek meredeksége a $c$ arányossági tényező.

**Számítási képlet két értékpárra:** $\\dfrac{x_1}{x_2} = \\dfrac{y_1}{y_2}$ (azonos irányú nyilak!).`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Mi a $35\\text{ cm} : 1{,}4\\text{ m}$ arány legegyszerűbb egész számos alakja?',
        options: ['$1 : 4$', '$25 : 1$', '$1 : 40$', '$7 : 2$'],
        correct: 0,
        feedback: 'Előbb váltsunk azonos mértékegységre: $1{,}4\\text{ m} = 140\\text{ cm}$. Így $35 : 140 = 1 : 4$.',
      },
      {
        question: 'Ha $4 : x = 10 : 35$, mennyi az $x$ értéke?',
        options: ['$x = 12$', '$x = 14$', '$x = 16$', '$x = 10$'],
        correct: 1,
        feedback: 'Keresztbeszorzással $10x = 4 \\cdot 35 = 140 \\Rightarrow x = 14$.',
      },
      {
        question: 'Egy autó állandó sebességgel $2{,}5$ óra alatt $200\\text{ km}$-t tesz meg. Hány kilométert tesz meg ugyanezzel a sebességgel $4$ óra alatt?',
        options: ['$280\\text{ km}$', '$300\\text{ km}$', '$320\\text{ km}$', '$360\\text{ km}$'],
        correct: 2,
        feedback: 'Állandó sebességnél az út és az idő egyenesen arányos: $1$ óra alatt $200 : 2{,}5 = 80\\text{ km}$, tehát $4$ óra alatt $4 \\cdot 80 = 320\\text{ km}$.',
      },
    ],
  },

  // ── 4. Fordított arányosság: jellemzők és grafikon ──
  { type: 'section', title: 'Fordított arányosság: jellemzők és grafikon' },
  {
    type: 'definition',
    term: 'Fordított arányosság',
    body: `Két változó mennyiség ($x$ és $y$) **fordítottan arányos**, ha bármely összetartozó értékpárjuk **szorzata állandó** (és nem nulla):

$$
x \\cdot y = c \\quad \\Longleftrightarrow \\quad y = \\frac{c}{x} \\qquad (x \\ne 0,\\ c \\ne 0\\text{ állandó})
$$

Ha $x$-et $k$-szorosára változtatjuk ($k \\ne 0$), akkor $y$ a **$k$-ad részére** változik (vagyis $\\dfrac{1}{k}$-szorosára).`,
  },
  {
    type: 'figure',
    figure: <InverseProportionGraph />,
    caption: 'A fordított arányosság ($x \\cdot y = c$) grafikonja hiperbola; a tengelyekhez simul, de sosem metszi őket.',
  },
  {
    type: 'rule',
    title: 'A fordított arányosság 4 ismérve',
    body: `1. **Ellentétes arányú változás:** ha az egyik mennyiség $2$-szeresére nő, a másik a **felére** csökken; ha az egyik a harmadára csökken, a másik a $3$-szorosára nő.
2. **Állandó szorzat:** minden összetartozó párra $x_1 \\cdot y_1 = x_2 \\cdot y_2 = c$.
3. **Nulla kizárva:** sem $x$, sem $y$ nem lehet $0$ (ha $c \\ne 0$).
4. **Grafikon:** kétágú **hiperbola** (gyakorlati feladatokban, ahol $x > 0$ és $y > 0$, csak az I. síknegyedbeli ág jelenik meg).

**Számítási képlet két értékpárra:** $x_1 \\cdot y_1 = x_2 \\cdot y_2$, azaz $\\dfrac{x_1}{x_2} = \\dfrac{y_2}{y_1}$ (fordított sorrend!).`,
  },
  {
    type: 'tip',
    title: 'Munkások, szivattyúk, állandó út — szorozz, ne ossz!',
    body: `Fordított arányosságnál **mindig a konstans szorzatot keresd először**! Például ha $6$ munkás $8$ nap alatt végez el egy munkát, akkor a teljes munka $6 \\cdot 8 = 48$ **embernap**. Innentől bármennyi munkásra azonnal megvan a válasz: $12$ munkás $48 : 12 = 4$ nap alatt végez, $4$ munkás pedig $48 : 4 = 12$ nap alatt. Így lehetetlen eltéveszteni az irányt!`,
  },

  // ── 5. Egyenes, fordított vagy egyik sem? A felismerés művészete ──
  { type: 'section', title: 'Egyenes, fordított vagy egyik sem? A felismerés művészete' },
  {
    type: 'text',
    body: `Az érettségi egyik kedvenc csapdája, hogy két mennyiség együtt nő (vagy az egyik nő, a másik csökken), mégsem egyenesen és nem is fordítottan arányos! A puszta „több → több” megfigyelés **nem elég** az egyenes arányossághoz, és a „több → kevesebb” sem elég a fordított arányossághoz.`,
  },
  {
    type: 'figure',
    figure: <ProportionComparisonCards />,
    caption: 'A három tipikus eset összehasonlítása: egyenes arányosság ($y = cx$), fordított arányosság ($y = c/x$) és nem arányos lineáris kapcsolat ($y = ax + b$, ahol $b \\ne 0$).',
  },
  {
    type: 'rule',
    title: 'A 3 másodperces ellenőrző teszt',
    body: `Ha két mennyiség ($x$ és $y$) kapcsolatát kell eldöntened:
- **Duplázási próba:** ha $x$-et $2$-szeresére növeled, pontosan $2$-szeres lesz-e $y$? Ha igen → **egyenes**. Ha pontosan a fele lesz → **fordított**. Ha egyik sem → **nem arányos**!
- **Alapdíj-csapda:** egy $y = 1100 + 440x$ taxidíjnál $x = 1\\text{ km} \\to 1540\\text{ Ft}$, de $x = 2\\text{ km} \\to 1980\\text{ Ft} \\ne 2 \\cdot 1540$. Nem egyenesen arányos!
- **Négyzetes csapda:** a négyzet oldala ($a$) és területe ($T = a^2$) együtt nő, mégsem egyenesen arányos, mert $a$ duplázásakor $T$ a **$4$-szeresére** nő ($T$ az $a^2$-tel egyenesen arányos!).
- **Állandó összeg csapda:** ha $x + y = 100$ (pl. megtett és hátralévő út), akkor $x$ növekedésekor $y$ csökken, de $x \\cdot y$ **nem állandó** — tehát **nem** fordított arányosság!`,
  },
  {
    type: 'tip',
    title: 'Táblázatnál mindig számolj hányadost és szorzatot is!',
    body: `Ha egy érettségi feladatban táblázatban adottak az $(x; y)$ értékpárok, és el kell dönteni az arányosság típusát, írj mellé két gyors ellenőrző sort: $\\dfrac{y}{x}$ és $x \\cdot y$. Ha minden oszlopban a hányados azonos → egyenes; ha a szorzat azonos → fordított; ha egyik sem állandó → egyik sem.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Melyik összefüggés jelent **fordított arányosságot**?',
        options: [
          'Egy adott összegért ($12\\,000\\text{ Ft}$) vásárolható füzetek száma és egy füzet ára.',
          'Egy négyzet kerülete és oldalhossza.',
          'Egy $100\\text{ km}$-es úton a már megtett és a még hátralévő út hossza.',
          'Egy $1500\\text{ Ft}$-os alapdíjú és $300\\text{ Ft/óra}$ díjú kölcsönzés teljes ára és az órák száma.',
        ],
        correct: 0,
        feedback: 'A darabszám és az egységár szorzata állandó ($12\\,000\\text{ Ft}$), tehát fordítottan arányosak. A kerület egyenesen arányos, a másik kettő egyik sem.',
      },
      {
        question: 'Öt azonos teljesítményű festő $12$ nap alatt fest ki egy iskolát. Hány nap alatt végezne ugyanezzel a munkával $6$ ilyen festő?',
        options: ['$14{,}4$ nap', '$10$ nap', '$8$ nap', '$11$ nap'],
        correct: 1,
        feedback: 'Fordított arányosság: a teljes munka $5 \\cdot 12 = 60$ embernap, így $6$ festőnek $60 : 6 = 10$ nap kell.',
      },
      {
        question: 'Egy kör sugarát $3$-szorosára növeljük. Hogyan változik a kör területe, és milyen arányosság van a sugár és a terület között?',
        options: [
          '$3$-szorosára nő; egyenes arányosság',
          '$9$-szeresére nő; a terület nem a sugárral, hanem a sugár négyzetével arányos egyenesen',
          '$6$-szorosára nő; egyenes arányosság',
          '$9$-ed részére csökken; fordított arányosság',
        ],
        correct: 1,
        feedback: 'Mivel $T = r^2 \\pi$, a sugár $3$-szorozásakor $T$ a $3^2 = 9$-szeresére nő. Tehát $T$ és $r$ nem egyenesen arányosak ($T$ és $r^2$ igen).',
      },
    ],
  },

  // ── 6. Arányos osztás ──
  { type: 'section', title: 'Arányos osztás' },
  {
    type: 'definition',
    term: 'Arányos osztás',
    body: `Egy adott $S$ mennyiséget **arányosan felosztani** az $a_1 : a_2 : \\dots : a_n$ arányban azt jelenti, hogy olyan $x_1, x_2, \\dots, x_n$ részeket keresünk, amelyek összege $S$, és egymáshoz viszonyított arányuk pontosan $a_1 : a_2 : \\dots : a_n$.`,
  },
  {
    type: 'figure',
    figure: <ProportionalDivisionBar />,
    caption: 'A „részek módszere” $2 : 3 : 5$ arányos osztásnál: a teljes összeg $2 + 3 + 5 = 10$ egyenlő egységrészből áll.',
  },
  {
    type: 'rule',
    title: 'Az arányos osztás 3 lépéses receptje (egységrész-módszer)',
    body: `Ha az $S$ mennyiséget $a : b : c$ arányban kell felosztani:
1. **Jelöld $x$-szel (vagy $1$ résszel) az egységrészt!** Ekkor a keresett mennyiségek $ax$, $bx$ és $cx$.
2. **Írd fel az összegre vonatkozó egyenletet:**
$$
ax + bx + cx = S \\quad \\Longrightarrow \\quad x = \\frac{S}{a + b + c}
$$
3. **Számítsd ki az egyes részeket:** $a \\cdot x$, $b \\cdot x$, $c \\cdot x$, majd **ellenőrizd az összegüket** ($ax + bx + cx = S$)!

**Különbségre adott feladatnál** (pl. „a nagyobb rész $18\\,000\\text{ Ft}$-tal több a kisebbnél”): a megfelelő részek különbségét írd fel egyenletbe! Pl. $5x - 2x = 18\\,000 \\Rightarrow 3x = 18\\,000 \\Rightarrow x = 6000$.`,
  },
  {
    type: 'tip',
    title: 'Geometriai arányos osztásnál keresd a rejtett összeget!',
    body: `Az érettségin gyakran nem mondják ki az $S$ összeget, hanem geometriai tételből kell tudnod:
- Háromszög belső szögeinek összege: $180^\\circ$.
- Négyszög belső szögeinek összege: $360^\\circ$.
- Téglalap szomszédos oldalainak összege: a **félkerület** ($K/2$)! (Sokan itt a teljes kerülettel osztanak — ne ess bele!)`,
  },

  // ── 7. Méretarány térképen és alaprajzon ──
  { type: 'section', title: 'Méretarány térképen és alaprajzon' },
  {
    type: 'definition',
    term: 'Méretarány',
    body: `A térképek, tervrajzok és alaprajzok **méretaránya** ($1 : M$) megmutatja, hogy a rajzon mért távolság hányszorosa a valóságos távolságnak (kicsinyítés esetén a valóságos távolság $M$-szerese a rajzon mértnek):

$$
\\text{méretarány} = \\frac{\\text{térképi (rajzi) hossz}}{\\text{valóságos hossz}} = \\frac{1}{M}
$$

Tehát $1\\text{ cm}$ a térképen pontosan $M\\text{ cm}$-nek felel meg a valóságban.`,
  },
  {
    type: 'rule',
    title: 'Gyors mértékegység-átváltás méretaránynál',
    body: `A méretarány mindig **azonos mértékegységben** értendő (leggyakrabban centiméterben):
- **$1\\text{ m} = 100\\text{ cm}$** → $2$ nullát vágunk le (pl. $1 : 200$ alaprajzon $1\\text{ cm} = 200\\text{ cm} = 2\\text{ m}$).
- **$1\\text{ km} = 1000\\text{ m} = 100\\,000\\text{ cm}$** → **$5$ nullát** vágunk le!
  - $1 : 50\\,000$ térképen: $1\\text{ cm} = 50\\,000\\text{ cm} = 500\\text{ m} = 0{,}5\\text{ km}$.
  - $1 : 250\\,000$ térképen: $1\\text{ cm} = 250\\,000\\text{ cm} = 2{,}5\\text{ km}$.

**Kétirányú számítás:**
- Térképről valóságba: **szorozz $M$-mel**, majd válts $\\text{m}$-be vagy $\\text{km}$-be.
- Valóságból térképre: előbb válts $\\text{cm}$-be, majd **ossz $M$-mel**.`,
  },
  {
    type: 'tip',
    title: 'Az „5 nulla” szabály életmentő a vizsgán!',
    body: `Mivel $1\\text{ km} = 10^5\\text{ cm} = 100\\,000\\text{ cm}$, a tizedesvesszőt $5$ helyiértékkel kell eltolni. Ha $1 : 25\\,000$ térképen dolgozol, írd fel rögtön a margóra: **$1\\text{ cm} \\leftrightarrow 0{,}25\\text{ km}$** (vagy $4\\text{ cm} \\leftrightarrow 1\\text{ km}$). Innentől minden távolság egyetlen szorzás vagy osztás!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Egy háromszög belső szögeinek aránya $2 : 3 : 4$. Mekkora a legnagyobb szöge?',
        options: ['$60^\\circ$', '$80^\\circ$', '$90^\\circ$', '$100^\\circ$'],
        correct: 1,
        feedback: 'Összesen $2 + 3 + 4 = 9$ rész van, ami $180^\\circ$. Egy rész $180^\\circ : 9 = 20^\\circ$, a legnagyobb szög $4 \\cdot 20^\\circ = 80^\\circ$.',
      },
      {
        question: 'Egy $1 : 50\\,000$ méretarányú térképen két falu $7{,}2\\text{ cm}$-re van egymástól. Hány kilométer a valóságos távolságuk?',
        options: ['$36\\text{ km}$', '$3{,}6\\text{ km}$', '$0{,}36\\text{ km}$', '$14{,}4\\text{ km}$'],
        correct: 1,
        feedback: '$1\\text{ cm}$ a térképen $50\\,000\\text{ cm} = 0{,}5\\text{ km}$. Így $7{,}2 \\cdot 0{,}5 = 3{,}6\\text{ km}$.',
      },
      {
        question: 'Egy téglalap kerülete $56\\text{ cm}$, szomszédos oldalainak aránya $3 : 4$. Mekkora a hosszabbik oldala?',
        options: ['$32\\text{ cm}$', '$24\\text{ cm}$', '$16\\text{ cm}$', '$12\\text{ cm}$'],
        correct: 2,
        feedback: 'A két szomszédos oldal összege a félkerület: $56 : 2 = 28\\text{ cm}$. Így $3x + 4x = 28 \\Rightarrow 7x = 28 \\Rightarrow x = 4\\text{ cm}$, a hosszabbik oldal $4 \\cdot 4 = 16\\text{ cm}$.',
      },
    ],
  },

  // ── 8. EMELT: Arányok láncba kapcsolása ──
  { type: 'section', levels: EMELT, title: 'Arányok láncba kapcsolása' },
  {
    type: 'text',
    levels: EMELT,
    body: `Összetettebb emelt szintű feladatokban gyakran nem adják meg közvetlenül három (vagy négy) mennyiség közös $a : b : c$ arányát, hanem csak páronkénti arányokat ismersz (például $a : b$ és $b : c$). Ahhoz, hogy egyetlen lánccá kapcsolhasd össze őket, a **közös tagot azonos számra kell bővíteni**.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Két arány összekapcsolása (közös tag lkkt-ja)',
    body: `Ha adott $a : b = p : q$ és $b : c = r : s$:
1. Keresd meg a közös tag ($b$) két szereplő értékének ($q$ és $r$) **legkisebb közös többszörösét**: $L = \\operatorname{lkkt}(q, r)$.
2. Bővítsd az első arányt úgy, hogy a második tagja $L$ legyen, a második arányt pedig úgy, hogy az első tagja $L$ legyen.
3. Olvasd össze a közös $a : b : c$ hármas arányt!

**Példa:** $a : b = 2 : 3$ és $b : c = 4 : 5$. A közös tag $b$, értékei $3$ és $4$, $\\operatorname{lkkt}(3, 4) = 12$.
- $a : b = 2 : 3 = 8 : 12$ (szoroztunk $4$-gyel),
- $b : c = 4 : 5 = 12 : 15$ (szoroztunk $3$-mal),
- tehát **$a : b : c = 8 : 12 : 15$**.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Három aránynál is lépésről lépésre haladj!',
    body: `Ha $a : b$, $b : c$ és $c : d$ is adott, előbb kapcsold össze $a : b : c$-t, majd ezt a hármast kapcsold össze $c : d$-vel! A végén mindig ellenőrizd, hogy a kapott lánc tagjainak van-e még közös osztója ($1$-nél nagyobb), és egyszerűsíts, ha lehet.`,
  },

  // ── 9. EMELT: Terület- és térfogatarány méretaránynál ──
  { type: 'section', levels: EMELT, title: 'Terület- és térfogatarány méretaránynál' },
  {
    type: 'text',
    levels: EMELT,
    body: `Amikor egy síkidomot vagy térbeli testet (alaprajzot, térképet, épületmakettet, modellhajót) $1 : M$ méretarányban kicsinyítünk, a hasonlóság miatt **nem ugyanazzal a számmal** változik a hosszúság, a terület és a térfogat!`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <MapScaleLengthVsArea />,
    caption: 'Ha a hosszúságok aránya $1 : M$, akkor a területek aránya $1 : M^2$ (mert mindkét irányban $M$-szeresére nő az alakzat).',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Hosszúság-, terület- és térfogatarány (M, M², M³)',
    body: `Ha egy rajz vagy makett méretaránya $1 : M$ (azaz a valóságos lineáris méret $M$-szerese a modellének):
- **Hosszúság (távolság, kerület, magasság):**
$$
\\frac{d_{\\text{valódi}}}{d_{\\text{modell}}} = M
$$
- **Terület (alapterület, felszín, térképi tó/erdő területe):**
$$
\\frac{T_{\\text{valódi}}}{T_{\\text{modell}}} = M^2
$$
- **Térfogat és (azonos anyag esetén) tömeg:**
$$
\\frac{V_{\\text{valódi}}}{V_{\\text{modell}}} = M^3
$$

**Fontos területváltások:** $1\\text{ m}^2 = 10\\,000\\text{ cm}^2 = 10^4\\text{ cm}^2$; $\\ 1\\text{ ha} = 10\\,000\\text{ m}^2$; $\\ 1\\text{ km}^2 = 100\\text{ ha} = 10^6\\text{ m}^2 = 10^{10}\\text{ cm}^2$.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Területnél számold ki előbb, hány m² vagy km² az 1 cm²!',
    body: `A nagy nullák elkerülésére használd ezt a trükköt: ha $1 : 50\\,000$ a méretarány, akkor $1\\text{ cm} \\leftrightarrow 0{,}5\\text{ km}$. Négyzetre emelve azonnal: **$1\\text{ cm}^2 \\leftrightarrow (0{,}5\\text{ km})^2 = 0{,}25\\text{ km}^2$**! Így egy $12\\text{ cm}^2$-es térképi tó valóságos területe egyetlen szorzással $12 \\cdot 0{,}25 = 3\\text{ km}^2$ — nulla számolási hibával!`,
  },

  // ── 10. EMELT: Összetett arányosság több változóval ──
  { type: 'section', levels: EMELT, title: 'Összetett arányosság több változóval' },
  {
    type: 'text',
    levels: EMELT,
    body: `Gyakori emelt szintű modellezési feladat, hogy egy eredmény (pl. legyártott darabszám, elvégzett munka, felhasznált energia vagy szükséges napok száma) **egyszerre két vagy három változótól** függ: például a gépek számától, a napok számától és a napi munkaidőtől.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <CompoundProportionFlow />,
    caption: 'Összetett arányosság megoldása egységre hozással: előbb kiszámítjuk az $1$ gép $1$ napi teljesítményét, majd szorzunk a keresett értékekkel.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Összetett arányosság: egységre hozás vagy állandó képlet',
    body: `Két biztos módszer létezik több változó esetén:
1. **Egységre hozás:** hozzuk vissza az összes független változót $1$-re (pl. $1$ gép, $1$ nap, $1$ óra), és határozzuk meg az **egységnyi teljesítményt**! Utána csak fel kell szorozni a keresett mennyiségekkel.
2. **Állandó hányados/szorzat képlete:** ha $G$ gép $N$ napon át napi $H$ órát dolgozva $D$ darabot gyárt, akkor az egy gépórára jutó darabszám állandó:
$$
\\frac{D_1}{G_1 \\cdot N_1 \\cdot H_1} = \\frac{D_2}{G_2 \\cdot N_2 \\cdot H_2}
$$

Ebből az egyetlen egyenletből bármelyik ismeretlen ($D_2$, $G_2$, $N_2$ vagy $H_2$) hibamentesen kifejezhető.`,
  },

  // ── 11. EMELT: Fordítottan arányos osztás és fizikai modellek ──
  { type: 'section', levels: EMELT, title: 'Fordítottan arányos osztás és fizikai modellek' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Fordítottan arányos osztás (reciprokok aránya)',
    body: `Ha egy $S$ mennyiséget $a, b, c$ pozitív számokkal **fordítottan arányosan** kell felosztani (például díjazás a versenyidővel fordítottan arányosan: aki gyorsabban fut, többet kap!), akkor a részek a **reciprokokkal egyenesen arányosak**:

$$
x_1 : x_2 : x_3 = \\frac{1}{a} : \\frac{1}{b} : \\frac{1}{c}
$$

**Lépések:**
1. Írd fel a reciprokok arányát: $\\dfrac{1}{a} : \\dfrac{1}{b} : \\dfrac{1}{c}$.
2. Szorozd meg mindegyiket a nevezők legkisebb közös többszörösével, hogy **egész számok arányát** kapd.
3. Végezz hagyományos (egyenes) arányos osztást a kapott egész arányszámokkal!

**Példa:** $2, 3, 4$-gyel fordítottan arányos osztás: $\\dfrac{1}{2} : \\dfrac{1}{3} : \\dfrac{1}{4}$ (szorozva $12$-vel) $= 6 : 4 : 3$ (összesen $13$ rész).`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <HarmonicVsWeightedSpeed />,
    caption: 'Az átlagsebesség nem mindig számtani közép: azonos útszakaszokon a sebességek harmonikus közepét kapjuk.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Átlagsebesség: harmonikus közép vs. súlyozott átlag',
    body: `Az átlagsebesség definíciója **mindig** a teljes út és a teljes idő hányadosa:
$$
v_{\\text{átlag}} = \\frac{s_{\\text{összes}}}{t_{\\text{összes}}}
$$
- **Két egyenlő hosszúságú útszakasz** (pl. oda-vissza út $v_1$ és $v_2$ sebességgel): mivel az idő fordítottan arányos a sebességgel ($t_1 = \\frac{s}{v_1},\\ t_2 = \\frac{s}{v_2}$), az átlagsebesség a **harmonikus közép**:
$$
v_{\\text{átlag}} = \\frac{2s}{\\frac{s}{v_1} + \\frac{s}{v_2}} = \\frac{2 v_1 v_2}{v_1 + v_2}
$$
- **Két egyenlő időtartamú szakasz** ($t_1 = t_2 = t$): ekkor a megtett út egyenesen arányos a sebességgel, így az átlagsebesség a **számtani közép**: $v_{\\text{átlag}} = \\dfrac{v_1 + v_2}{2}$.`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'Ha $a : b = 3 : 5$ és $b : c = 2 : 7$, mi az $a : b : c$ hármas arány?',
        options: ['$3 : 5 : 7$', '$6 : 10 : 35$', '$3 : 10 : 35$', '$6 : 10 : 14$'],
        correct: 1,
        feedback: 'A közös tag $b$, értékei $5$ és $2$, $\\operatorname{lkkt}(5, 2) = 10$. Így $a : b = 6 : 10$ és $b : c = 10 : 35 \\Rightarrow 6 : 10 : 35$.',
      },
      {
        question: 'Egy $1 : 20\\,000$ méretarányú térképen egy park területe $5\\text{ cm}^2$. Hány hektár ($1\\text{ ha} = 10\\,000\\text{ m}^2$) a park valóságos területe?',
        options: ['$2\\text{ ha}$', '$20\\text{ ha}$', '$200\\text{ ha}$', '$0{,}2\\text{ ha}$'],
        correct: 1,
        feedback: '$1\\text{ cm} \\leftrightarrow 20\\,000\\text{ cm} = 200\\text{ m}$, így $1\\text{ cm}^2 \\leftrightarrow 40\\,000\\text{ m}^2 = 4\\text{ ha}$. Ezért $5\\text{ cm}^2 \\leftrightarrow 5 \\cdot 4 = 20\\text{ ha}$.',
      },
      {
        question: 'Ha $3$ gép $4$ nap alatt $600$ csomagot készít el, hány csomagot készít el $5$ ilyen gép $6$ nap alatt?',
        options: ['$1200$', '$1500$', '$1800$', '$1000$'],
        correct: 1,
        feedback: 'Egységre hozás: $1$ gép $1$ nap alatt $600 : (3 \\cdot 4) = 50$ csomagot készít. Így $5$ gép $6$ nap alatt $5 \\cdot 6 \\cdot 50 = 1500$ csomagot.',
      },
      {
        question: 'Egy autó odafelé $60\\text{ km/h}$, visszafelé ugyanazon az úton $90\\text{ km/h}$ sebességgel haladt. Mennyi volt az átlagsebessége a teljes oda-vissza útra?',
        options: ['$75\\text{ km/h}$', '$72\\text{ km/h}$', '$70\\text{ km/h}$', '$74\\text{ km/h}$'],
        correct: 1,
        feedback: 'Azonos útszakaszokon a harmonikus közép adja az átlagsebességet: $\\dfrac{2 \\cdot 60 \\cdot 90}{60 + 90} = \\dfrac{10\\,800}{150} = 72\\text{ km/h}$.',
      },
    ],
  },

  // ── Összefoglaló kártyák ──
  {
    type: 'summary',
    levels: KOZEP,
    items: [
      '**Arány ($a : b$):** azonos fajta mennyiségeknél mindig előbb válts azonos mértékegységre; egyszerűsíteni/bővíteni nem nulla számmal lehet.',
      '**Aránypár ($a : b = c : d$):** keresztbeszorzással $a \\cdot d = b \\cdot c$ ($b, d \\ne 0$).',
      '**Egyenes arányosság ($y = c \\cdot x$):** a hányados ($y/x$) állandó, grafikonja origón átmenő egyenes; duplázásra duplázódik.',
      '**Fordított arányosság ($x \\cdot y = c$):** a szorzat ($x \\cdot y$) állandó, grafikonja hiperbola; duplázásra feleződik.',
      '**Nem arányos csapdák:** alapdíjas tarifa ($y = ax + b$), négyzetes függés ($T = a^2$), állandó összeg ($x + y = k$).',
      '**Arányos osztás ($a : b : c$):** $1$ rész $= S / (a + b + c)$, majd szorozz $a$-val, $b$-vel, $c$-vel, és ellenőrizd az összeget.',
      '**Méretarány ($1 : M$):** $1\\text{ cm}$ a térképen $M\\text{ cm}$ a valóságban ($1\\text{ m} = 100\\text{ cm}$, $1\\text{ km} = 100\\,000\\text{ cm}$).',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Középszint alapjai + láncba kapcsolás:** $a : b$ és $b : c$ összekapcsolásakor a közös $b$ tagot az $\\operatorname{lkkt}$-ra bővítjük.',
      '**Méretarány magasabb dimenziókban:** $1 : M$ méretaránynál a hosszúságok aránya $1 : M$, a **területeké $1 : M^2$**, a **térfogatoké (és azonos anyagú testek tömegéé) $1 : M^3$**.',
      '**Összetett arányosság:** hozzuk egységre ($1$ gép, $1$ nap, $1$ óra), vagy használjuk az állandó teljesítmény képletét: $\\dfrac{D_1}{G_1 N_1 H_1} = \\dfrac{D_2}{G_2 N_2 H_2}$.',
      '**Fordítottan arányos osztás:** az $a, b, c$ számokkal fordítottan arányos osztás a $\\dfrac{1}{a} : \\dfrac{1}{b} : \\dfrac{1}{c}$ reciprok-aránnyal történő egyenes arányos osztás.',
      '**Átlagsebesség:** mindig $\\dfrac{s_{\\text{összes}}}{t_{\\text{összes}}}$; egyenlő utakon harmonikus közép $\\left(\\dfrac{2v_1 v_2}{v_1 + v_2}\\right)$, egyenlő időkön számtani közép.',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Most nézd meg a **Kidolgozott feladatok** fülön a 11 lépésenként megoldott mintapéldát, az 5 tipikus érettségi hibát és a 4 pontozott érettségi feladatot!',
  },
];
