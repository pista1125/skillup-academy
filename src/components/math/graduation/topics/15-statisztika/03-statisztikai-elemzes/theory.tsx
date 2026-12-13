import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  CherryPickingFigure,
  CorrelationCausationFigure,
  NormalEmpiricalRuleFigure,
  PictogramDistortionFigure,
  Pie3DPerspectiveFigure,
  SimpsonParadoxFigure,
  SkewedDistributionFigure,
  TruncatedAxisFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 15.3 Statisztikai elemzés és manipuláció – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const statisztikaiElemzesTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `A **2024-től érvényes új középszintű érettségi követelményrendszer** kiemelten kezeli a **statisztikai műveltséget és a kritikai adatelemzést**. A vizsgán már nemcsak középértékeket és szórást kell számolni, hanem **adatsorokat kell összehasonlítani**, **következtetéseket megfogalmazni és korlátaikat felismerni**, valamint **félrevezető grafikonokat** (csonkított függőleges tengely, torzított piktogram, 3D-s kördiagram, kiragadott időszak) leleplezni. Az I. részben gyakoriak a rövid igaz–hamis vagy indoklós kérdések egy-egy sajtódiagramról, a II. részben pedig egy összetett szöveges feladat záró alpontja szokott adatokkal alátámasztott érvelést vagy cáfolatot kérni.`,
    typicalTasks: [
      'Egy oszlopdiagram függőleges tengelye $85\\%$-tól indul. Magyarázd meg, miért félrevezető az ábra, és számítsd ki a két oszlop valós arányát és a látszólagos (vizuális) magasságarányt!',
      'Két osztály dolgozatának átlaga egyaránt $3{,}8$, de az egyik szórása $0{,}4$, a másiké $1{,}3$. Melyik osztály teljesített kiegyensúlyozottabban, és mit árul el a medián?',
      'Egy újságcikk szerint a fagyieladás növekedése okozza a napszúrások számának emelkedését, mert a két adatsor együtt mozog. Cáfold az állítást statisztikai érvekkel!',
      'Egy kis cégben $9$ alkalmazott fizetése $350\\text{ ezer Ft}$, az igazgatóé $2\\,150\\text{ ezer Ft}$. Melyik mutató (átlag vagy medián) jellemzi jobban a tipikus fizetést, és miért?',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a középszintű kritikai adatelemzésre épül a **mintavétel és reprezentativitás** elmélete (véletlen, rétegzett és szisztematikus mintavétel, önkiválasztásos és túlélési torzítás), a **grafikus manipulációk kvantitatív elemzése** (torzítási tényező kiszámítása, terület- és térfogattorzítás), a **Simpson-paradoxon** és a súlyozás szerepe, valamint **nagy adathalmazok jellemzése** a haranggörbe (normális eloszlás) és az empirikus $1\\sigma / 2\\sigma / 3\\sigma$ szabály segítségével. Ezek a témák sokszor valós életből vett szöveges feladatokban, táblázatokkal és százalékszámítással kombinálva jelennek meg.`,
    typicalTasks: [
      'Egy városban $60\\,000$ felnőtt él ($40\\%$ nyugdíjas, $60\\%$ aktív). Tervezz $500$ fős rétegzett mintát, és indokold meg, miért torzítana egy internetes szavazás!',
      'Két kórház gyógyulási statisztikáiból mutasd meg, hogyan fordulhat elő (Simpson-paradoxon), hogy mind az enyhe, mind a súlyos esetekben az A kórház jobb, összesítve mégis a B!',
      'Egy $10\\,000$ fős vizsgán a pontszámok közel normális eloszlásúak, $\\mu = 65$ átlaggal és $\\sigma = 10$ szórással. Körülbelül hányan értek el $45$ és $85$ pont között, illetve $85$ pont felett?',
      'Egy piktogramon az egyik évben $120$, a következőben $180$ autót ábrázolnak úgy, hogy a nagyobb ikon magassága és szélessége is $1{,}5$-szerese a kisebbének. Mekkora a vizuális területarány a valós arányhoz képest?',
    ],
  },
  {
    type: 'text',
    body: `A mindennapi hírekben, reklámokban, közösségi médiában és tudományos jelentésekben naponta találkozunk diagramokkal és statisztikai állításokkal. A számok önmagukban ritkán hazudnak — **a tálalásuk, a kiragadásuk és a belőlük levont elhamarkodott következtetések** viszont annál gyakrabban félrevezetnek! Ebben az altémában megtanulod, hogyan hasonlíts össze szakszerűen adatsorokat, és hogyan szúrd ki másodpercek alatt a leggyakoribb grafikus és számszerű trükköket.`,
  },

  // ── 1. Adatsorok összehasonlítása: középértékek és szóródás ──
  { type: 'section', title: 'Adatsorok összehasonlítása: középértékek és szóródás' },
  {
    type: 'rule',
    title: 'Mikor melyik középértéket válasszuk?',
    body: `Egyetlen mutató szinte soha nem ír le tökéletesen egy adatsort. Két adatsor összehasonlításakor először azt döntsd el, melyik **helyzetmutató** (középérték) jellemzi hűen a tipikus értéket:

| Mutató | Mikor ideális? | Mire érzékeny / korlátja |
| :--- | :--- | :--- |
| **Számtani átlag** ($\\bar{x}$) | Közel szimmetrikus adatsornál, ha nincs kiugró adat (pl. mérési eredmények, magasság). | **Nagyon érzékeny** a kiugró (extrém) értékekre! |
| **Medián** ($\\text{Me}$) | Ferde eloszlásnál vagy kiugró értékek esetén (pl. fizetések, ingatlanárak, vagyon). | Nem veszi figyelembe a szélső értékek pontos nagyságát (ez itt előny!). |
| **Módusz** ($\\text{Mo}$) | Nem számszerű (kategóriás) adatoknál (pl. legnépszerűbb cipőméret, hajszín) vagy sok ismétlődésnél. | Lehet, hogy nincs egyértelmű módusz, vagy nem a „középen” helyezkedik el. |`,
  },
  {
    type: 'rule',
    title: 'Azonos átlag mellett a szóródás dönt!',
    body: `Két adatsornak lehet **pontosan azonos az átlaga**, mégis gyökeresen különbözőek lehetnek. Ezért összehasonlításkor mindig vizsgálj legalább egy **szóródási mutatót** is:
- **Terjedelem** ($R = x_{\\max} - x_{\\min}$): gyorsan számolható, de egyetlen kiugró adat drasztikusan megnöveli.
- **Interkvartilis terjedelem** ($\\text{IQR} = Q_3 - Q_1$): a középső $50\\%$ szóródását méri, ezért **érzéketlen** a kiugró értékekre (medián párja).
- **Szórás** ($\\sigma$ vagy $s$): minden adatot figyelembe vesz, az átlagtól való tipikus eltérést méri (**átlag párja**). Kisebb szórás = egyenletesebb, kiszámíthatóbb teljesítmény.`,
  },
  {
    type: 'tip',
    title: 'Hogyan hasonlíts össze két adatsort az érettségin?',
    body: `Ha a feladat azt kéri, hogy **hasonlíts össze két adatsort** (pl. két osztály eredményét vagy két gép gyártási pontosságát), mindig **két szempontot** említs a szöveges válaszodban:
1. **Szint / középérték:** Melyiknek magasabb az átlaga vagy mediánja? (Melyik teljesített „átlagosan” jobban?)
2. **Egyenletesség / szóródás:** Melyiknek kisebb a szórása vagy terjedelme? (Melyik volt megbízhatóbb, kiegyensúlyozottabb?)`,
  },

  // ── 2. Az eloszlás alakja: szimmetrikus és ferde eloszlások ──
  { type: 'section', title: 'Az eloszlás alakja: szimmetrikus és ferde eloszlások' },
  {
    type: 'definition',
    term: 'Szimmetrikus, jobbra ferde és balra ferde eloszlás',
    body: `Az adatsor hisztogramjának vagy gyakorisági görbéjének alakja megmutatja, hogyan viszonyul egymáshoz a módusz, a medián és az átlag:
- **Szimmetrikus eloszlás:** a görbe két oldala tükörképe egymásnak; az átlag, a medián és az egycsúcsú eloszlás módusza egybeesik:
$$
\\bar{x} = \\text{Me} = \\text{Mo}.
$$
- **Jobbra ferde (pozitív ferdeségű) eloszlás:** a jobb oldalon hosszú „farok” (néhány nagyon nagy kiugró érték) húzza felfelé az átlagot:
$$
\\text{Mo} < \\text{Me} < \\bar{x}.
$$
- **Balra ferde (negatív ferdeségű) eloszlás:** a bal oldalon hosszú „farok” (néhány nagyon kicsi kiugró érték) húzza lefelé az átlagot:
$$
\\bar{x} < \\text{Me} < \\text{Mo}.
$$`,
  },
  {
    type: 'figure',
    figure: <SkewedDistributionFigure />,
    caption: 'Az eloszlás ferdeségét mindig a hosszabb farok iránya adja meg: a farok maga felé húzza az átlagot, míg a medián közelebb marad a csúcshoz.',
  },
  {
    type: 'tip',
    title: 'Könnyű megjegyezni: merre húz a farok?',
    body: `Képzeld el, hogy a görbe egy mérleghinta! A hosszú farokban lévő néhány kiugró érték **maga felé húzza az átlagot** (mert az átlag a súlypont). Ha a farok **jobbra** nyúlik (pl. bérek), az átlag **nagyobb** a mediánnál. Ha a farok **balra** nyúlik (pl. egy könnyű dolgozat, ahol majdnem mindenki négyest-ötöst kapott, de két tanuló egyest), az átlag **kisebb** a mediánnál.`,
  },

  // ── 3. Következtetések és korlátaik: korreláció vagy ok-okozat? ─
  { type: 'section', title: 'Következtetések és korlátaik: korreláció vagy ok-okozat?' },
  {
    type: 'definition',
    term: 'Korreláció (együttjárás) és ok-okozati (kauzális) kapcsolat',
    body: `- **Korreláció (együttjárás):** Két mennyiség együtt változik — amikor az egyik nő, a másik is jellemzően nő (**pozitív korreláció**) vagy csökken (**negatív korreláció**).
- **Ok-okozati (kauzális) kapcsolat:** Az egyik változó megváltozása **közvetlenül előidézi** a másik változását.
- **Alapszabály:** A korreláció **önmagában NEM bizonyít** ok-okozati kapcsolatot!`,
  },
  {
    type: 'rule',
    title: 'Miért járhat együtt két adat ok-okozati kapcsolat nélkül?',
    body: `Ha $A$ és $B$ erős együttjárást mutat, a háttérben négy különböző dolog állhat:
1. **Valódi ok-okozat:** $A$ okozza $B$-t (pl. több tanulás $\\Rightarrow$ jobb dolgozatjegy).
2. **Fordított irány:** valójában $B$ okozza $A$-t (pl. nem a több mentőautó okozza a több balesetet, hanem a balesetek miatt van több mentőautó).
3. **Közös háttérváltozó (harmadik tényező / zavaró változó):** egy rejtett $C$ ok egyszerre növeli $A$-t és $B$-t (pl. nyári meleg $\\Rightarrow$ több fagyieladás ÉS több leégés).
4. **Véletlen egybeesés (látszólagos korreláció):** nagy adathalmazokban pusztán a véletlen miatt is sok adatsor mozog hasonlóan (pl. filmbemutatók száma és sajttermelés).`,
  },
  {
    type: 'figure',
    figure: <CorrelationCausationFigure />,
    caption: 'A közös háttérváltozó klasszikus példája: a magas nyári hőmérséklet egyszerre növeli a fagylalteladást és a leégések számát.',
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy kisvárosban a háztartások jövedelme erősen **jobbra ferde** eloszlású (néhány milliárdos is ott él). Melyik összefüggés várható az átlag ($\\bar{x}$) és a medián ($\\text{Me}$) között?`,
        options: ['$\\bar{x} > \\text{Me}$', '$\\bar{x} < \\text{Me}$', '$\\bar{x} = \\text{Me}$', 'Nem dönthető el az eloszlás alakjából'],
        correct: 0,
        feedback: `Jobbra ferde eloszlásnál a jobb oldali hosszú farok (a kiugróan magas jövedelmek) felfelé húzza az átlagot, így $\\bar{x} > \\text{Me}$.`,
      },
      {
        question: `Egy felmérés szerint azok a városok, ahol több a tűzoltó, nagyobb éves tűzkárt szenvednek el. Melyik következtetés **helyes**?`,
        options: [
          'A tűzoltók okozzák a nagyobb tűzkárt.',
          'Ha elbocsátjuk a tűzoltók felét, felére csökken a tűzkár.',
          'Közös háttérváltozó (a város mérete / lakosságszáma) magyarázza az együttjárást.',
          'A két változó között negatív korreláció van.',
        ],
        correct: 2,
        feedback: `A nagyobb városokban egyszerre van több épület (nagyobb tűzkár) és több tűzoltó — a város mérete a közös háttérváltozó.`,
      },
      {
        question: `Két sportoló 5-5 versenyen azonos átlagidőt futott ($12{,}4\\text{ s}$). Anna szórása $0{,}15\\text{ s}$, Béla szórása $0{,}85\\text{ s}$. Mire utal ez?`,
        options: [
          'Anna minden versenyen gyorsabb volt Bélánál.',
          'Anna teljesítménye sokkal egyenletesebb, kiszámíthatóbb volt.',
          'Bélának kisebb volt a terjedelme.',
          'Anna mediánja biztosan nagyobb Béla mediánjánál.',
        ],
        correct: 1,
        feedback: `A kisebb szórás azt jelenti, hogy Anna időeredményei szorosan az átlag körül csoportosultak, tehát kiegyensúlyozottabban futott.`,
      },
    ],
  },

  // ── 4. Félrevezető diagramok: csonkított tengely és torzított lépték ─
  { type: 'section', title: 'Félrevezető diagramok: csonkított tengely és torzított lépték' },
  {
    type: 'rule',
    title: 'A csonkított függőleges tengely csapdája',
    body: `**Oszlop- és sávdiagramokon** a szemünk az oszlopok **magasságának (területének) arányát** hasonlítja össze. Ha a függőleges tengely **nem $0$-tól indul** (csonkított tengely), akkor a különbség optikailag drasztikusan felnagyítódik!
- Ha két érték $y_1$ és $y_2$, a tengely pedig $y_0 > 0$ értéktől indul, akkor:
  - a **valós arány**: $\\dfrac{y_2}{y_1}$,
  - a **látszólagos (vizuális) magasságarány**: $\\dfrac{y_2 - y_0}{y_1 - y_0}$.
- *Példa:* $92\\%$ és $98\\%$ esetén a valós arány $\\frac{98}{92} \\approx 1{,}07$ (alig $7\\%$-kal több), de ha a tengely $90\\%$-tól indul, a vizuális arány $\\frac{98 - 90}{92 - 90} = \\frac{8}{2} = 4$, vagyis **négyszeresnek** látszik!`,
  },
  {
    type: 'figure',
    figure: <TruncatedAxisFigure />,
    caption: 'Ugyanaz a 92% vs. 98% eredmény: bal oldalon a 90%-tól induló tengely 4-szeres különbséget sugall, jobb oldalon a 0%-tól induló tengely mutatja a valós arányt.',
  },
  {
    type: 'rule',
    title: 'Egyenlőtlen lépték és kettős függőleges tengely',
    body: `Két másik gyakori tengelytrükk, amelyet mindig ellenőrizz:
1. **Egyenlőtlen (nem arányos) vízszintes tengely:** Ha az $x$-tengelyen az évek egyenlő távolságra vannak rajzolva, miközben a feliratok pl. $2010, 2015, 2020, 2021, 2022$, akkor az utolsó évek „széthúzása” laposabbnak vagy éppen meredekebbnek mutathatja a trendet.
2. **Kettős függőleges tengely (két különböző skála egy ábrán):** Ha két görbét egy közös ábrára rajzolnak két különböző $y$-skálával, a skálák tetszőleges eltolásával és nyújtásával **bármilyen két adatsor** úgy tűnhet, mintha tökéletesen együtt mozogna vagy egy pontban metszené egymást.`,
  },
  {
    type: 'tip',
    title: 'Mikor megengedett mégis a nem 0-tól induló tengely?',
    body: `**Vonaldiagramon** (pl. testhőmérséklet $36{,}0^\\circ\\text{C}$ és $39{,}5^\\circ\\text{C}$ között, vagy egy részvény napi árfolyama) elfogadható a szűkebb $y$-tartomány, ha a cél a finom ingadozás megmutatása — **feltéve**, hogy a tengelyen egyértelműen jelölik a csonkítást, és a szöveg nem sugall hamis arányokat. **Oszlopdiagramon** viszont a $0$-tól való eltérés szinte mindig megtévesztő!`,
  },

  // ── 5. Félrevezető diagramok: 3D-s perspektíva, piktogramok és időszak-kivágás ─
  { type: 'section', title: 'Félrevezető diagramok: 3D-s perspektíva, piktogramok és időszak-kivágás' },
  {
    type: 'rule',
    title: 'Piktogramok terület- és térfogattorzítása',
    body: `Ha egy grafikonon az értékeket hasonló alakzatokkal (piktogramokkal, pl. házakkal, autókkal, pénzeszsákokkal) ábrázolják, és egy **$k$-szoros** értékhez mind a magasságot, mind a szélességet $k$-szorosára nagyítják, akkor a hasonlóság miatt:
- **2D ábrán (terület):** a figura területe **$k^2$-szeresére** nő! ($2$-szeres érték $\\Rightarrow 2^2 = 4$-szeres terület; $3$-szoros érték $\\Rightarrow 3^2 = 9$-szeres terület!)
- **3D ábrán (térfogat):** egy térbeli objektum (pl. hordó, gömb) térfogata **$k^3$-szeresére** nő! ($2$-szeres magasság $\\Rightarrow 2^3 = 8$-szoros térfogat!)
- **Korrekt megoldás:** használj **azonos méretű ikonokat** egymás fölé vagy mellé sorolva (pl. $1$ ikon $= 100$ darab).`,
  },
  {
    type: 'figure',
    figure: <PictogramDistortionFigure />,
    caption: 'A kétszeres értékhez rajzolt kétszeres magasságú és szélességű ikon területe négyszeres (4T). A helyes ábrázolás két azonos méretű ikon egymás felett (2T).',
  },
  {
    type: 'rule',
    title: '3D kördiagram és egyéb kördiagram-hibák',
    body: `A kördiagramoknál három klasszikus hibára figyelj:
1. **3D-s megdöntés (perspektívatorzítás):** Az ellipszis elülső részén lévő szeletek a látható elülső perem (vastagság) miatt **jóval nagyobbnak látszanak**, mint a hátsó oldalon lévő, valójában nagyobb százalékú szeletek.
2. **Nem $100\\%$ a szeletek összege:** Ha a válaszadók több lehetőséget is választhattak, a százalékok összege meghaladhatja a $100\\%$-ot — ilyenkor **tilos** kördiagramot használni (oszlopdiagram való oda!).
3. **Hiányzó vagy „egyéb” kategóriák elrejtése:** Ha kihagynak adatokat, a maradék szeletek aránya hamisan nagyobbnak látszik.`,
  },
  {
    type: 'figure',
    figure: <Pie3DPerspectiveFigure />,
    caption: 'A 3D-s kördiagramon az előtérbe forgatott 28%-os szelet az elülső palást miatt nagyobbnak tűnik, mint a háttérben lévő 32%-os szelet.',
  },
  {
    type: 'rule',
    title: 'Időszak-kivágás (cseresznyézés / cherry-picking)',
    body: `Az **időszak-kivágás** (angolul *cherry-picking*) során egy hosszú idősorból szándékosan csak azt a rövid szakaszt mutatják meg, amely alátámasztja a kívánt üzenetet — miközben a teljes adatsor éppen az ellenkező trendet (vagy stagnálást) mutatja.
- **Ellenőrző kérdés minden idősoros ábránál:** *Miért pont ebben az évben/hónapban kezdődik és végződik a grafikon? Mi történt előtte és utána?*`,
  },
  {
    type: 'figure',
    figure: <CherryPickingFigure />,
    caption: 'A 2018–2025 közötti teljes adatsor csökkenő trendet mutat, de a 2021–2023 közötti ablakot kiragadva meredek emelkedés sugallható.',
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy cég eladásai $40\\text{ millió Ft}$-ról $50\\text{ millió Ft}$-ra nőttek. Egy oszlopdiagramon a függőleges tengely $35\\text{ millió Ft}$-tól indul. Hányszorosának látszik a második oszlop az elsőhöz képest?`,
        options: ['$1{,}25$-szörösének', '$2$-szeresének', '$3$-szorosának', '$4$-szeresének'],
        correct: 2,
        feedback: `A látszólagos oszlopmagasságok: $40 - 35 = 5$ és $50 - 35 = 15$. A vizuális arány $\\frac{15}{5} = 3$ (miközben a valós arány csak $\\frac{50}{40} = 1{,}25$)!`,
      },
      {
        question: `Egy piktogramon az egyik évben $50\\text{ tonna}$, a másikban $150\\text{ tonna}$ termést ábrázolnak úgy, hogy a nagyobb gabonazsák magassága és szélessége is $3$-szorosa a kisebbének. Hányszorosára nőtt a grafikonon a zsák területe?`,
        options: ['$3$-szorosára', '$6$-szorosára', '$9$-szeresére', '$27$-szeresére'],
        correct: 2,
        feedback: `2D-ben a hasonlóság aránya $k = 3$, így a terület $k^2 = 3^2 = 9$-szeresére nő — háromszor akkora érték kilencszeres területként jelenik meg!`,
      },
      {
        question: `Egy felmérésben megkérdezték a diákokat, milyen sportokat űznek rendszeresen (több válasz is megjelölhető volt): foci $45\\%$, úszás $35\\%$, futás $40\\%$, kosárlabda $20\\%$. Miért hibás ezt kördiagramon ábrázolni?`,
        options: [
          'Mert négynél több kategória nem fér rá egy körre.',
          'Mert a százalékok összege $140\\% \\ne 100\\%$, a kategóriák átfednek.',
          'Mert a kördiagram csak idősorokhoz használható.',
          'Mert a foci kisebb, mint $50\\%$.',
        ],
        correct: 1,
        feedback: `Kördiagram csak egymást kizáró, együtt pontosan $100\\%$-ot kitevő részek ábrázolására alkalmas. Átfedő válaszokhoz oszlop- vagy sávdiagram kell.`,
      },
    ],
  },

  // ── 6. Statisztikai trükkök számokkal: átlag, medián és százalékpont ─
  { type: 'section', title: 'Statisztikai trükkök számokkal: átlag, medián és százalékpont' },
  {
    type: 'rule',
    title: 'Százalék (%) és százalékpont (%p) — a leggyakoribb szóbeli csapda',
    body: `Ha egy százalékban megadott érték (pl. kamat, adókulcs, munkanélküliség, népszerűség) $p_1\\%$-ról $p_2\\%$-ra változik, két **teljesen különböző** módon lehet leírni a változást:
- **Százalékpontos változás (abszolút különbség):**
$$
\\Delta = p_2 - p_1 \\text{ százalékpont (}\\%\\text{p).}
$$
- **Százalékos (relatív) változás:**
$$
\\frac{p_2 - p_1}{p_1} \\cdot 100\\%.
$$
- *Példa:* Ha egy hitel kamata $2\\%$-ról $4\\%$-ra emelkedik, akkor a kamat **$2$ százalékponttal** nőtt, ami relatíve **$100\\%$-os növekedés** (megduplázódott)! A két szám drámaian eltér — a reklámok és hírek gyakran szándékosan a hatásosabbat emelik ki.`,
  },
  {
    type: 'rule',
    title: 'Kis bázisról nagy százalékos növekedés és az átlag csapdája',
    body: `Figyelj két klasszikus számbűvész trükkre:
1. **Kis bázis (hiányzó darabszám):** „Az új termék eladásai $300\\%$-kal nőttek!” — lenyűgözően hangzik, de ha tavaly $1$ darabot adtak el, idén pedig $4$-et, a $300\\%$-os növekedés mindössze $+3$ darabot jelent! Mindig kérdezd meg: **mi volt a kiindulási alap (bázis)?**
2. **Az átlag csapdája (kiugró értékek):** Ha $9$ dolgozó $300\\text{ ezer Ft}$-ot keres, a tulajdonos pedig $3\\,300\\text{ ezer Ft}$-ot, az átlagbér $\\frac{9 \\cdot 300 + 3300}{10} = 600\\text{ ezer Ft}$ — pedig a dolgozók $90\\%$-a ennek pontosan a felét keresi! Ilyenkor a **medián** ($300\\text{ ezer Ft}$) ad valós képet.`,
  },
  {
    type: 'tip',
    title: 'Hiányzó bázis reklámokban („akár 50%-kal jobb!”)',
    body: `Ha egy reklám azt írja: *„$40\\%$-kal kevesebb cukor!”* vagy *„$2$-szer gyorsabb!”*, mindig keresd a csillagozott lábjegyzetet: **mihez képest?** A saját előző, extrém cukros változatukhoz képest? Vagy a piaci átlaghoz képest? Hiányzó viszonyítási alap nélkül a százalékos állítás értéktelen.`,
  },

  // ── 7. Kritikai adatelemzés érettségi szöveges feladatokban ──
  { type: 'section', title: 'Kritikai adatelemzés érettségi szöveges feladatokban' },
  {
    type: 'rule',
    title: 'Az 5 pontos érettségi ellenőrzőlista statisztikai állításokhoz',
    body: `Ha egy érettségi feladatban egy újságcikket, grafikont vagy állítást kell **megítélned, igazolnod vagy cáfolnod**, menj végig ezen az 5 kérdésen:
1. **Tengelyek és lépték:** $0$-tól indul-e az oszlopdiagram? Egyenletes-e a tengelybeosztás? Nincs-e 3D vagy piktogram-torzítás?
2. **Alap és bázis:** Hány fős a minta ($n$)? Százalékot vagy százalékpontot mondanak? Megvan-e az abszolút darabszám?
3. **Középérték és szórás:** Átlagot vagy mediánt használnak? Lehetnek-e kiugró adatok?
4. **Időszak és kontextus:** Nem kiragadott időszakról (cseresznyézésről) van-e szó?
5. **Logikai következtetés:** Nem keverik-e össze a korrelációt az ok-okozattal? Igaz-e az állítás minden részletében a táblázat/grafikon számai alapján?`,
  },
  {
    type: 'tip',
    title: 'Hogyan szerezz maximális pontot az indoklós érettségi kérdésen?',
    body: `Soha ne írj csak annyit, hogy *„mert félrevezető”* vagy *„mert torzít”*! A javítókulcs **konkrét matematikai hivatkozást** vár: nevezd meg a hibát (pl. *„a függőleges tengely $80$-tól indul $0$ helyett”*), és írd le a **számszerű bizonyítékot** (pl. *„a valós arány $90/85 \\approx 1{,}06$, míg az oszlopok magasságának aránya $(90-80)/(85-80) = 2$”*).`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy betegség előfordulási aránya egy vizsgált csoportban $4\\%$-ról $6\\%$-ra nőtt. Melyik két megfogalmazás **egyaránt pontos**?`,
        options: [
          '$2\\%$-kal nőtt, illetve $50$ százalékponttal nőtt.',
          '$2$ százalékponttal nőtt, illetve $50\\%$-kal nőtt.',
          '$2$ százalékponttal nőtt, illetve $33\\%$-kal nőtt.',
          '$2\\%$-kal nőtt, illetve $150\\%$-kal nőtt.',
        ],
        correct: 1,
        feedback: `Abszolút különbség: $6 - 4 = 2$ százalékpont ($2\\%\\text{p}$). Relatív növekedés: $\\frac{6 - 4}{4} = \\frac{2}{4} = 0{,}5 = 50\\%$.`,
      },
      {
        question: `Egy 100 fős cégnél az átlagfizetés $480\\text{ ezer Ft}$, a medián fizetés $360\\text{ ezer Ft}$. Mit jelent biztosan a $360\\text{ ezer Ft}$-os medián?`,
        options: [
          'A legtöbb dolgozó pontosan $360\\text{ ezer Ft}$-ot keres.',
          'A dolgozók legalább fele legfeljebb $360\\text{ ezer Ft}$-ot keres (és legalább fele legalább ennyit).',
          'Senki sem keres $480\\text{ ezer Ft}$-nál többet.',
          'A legkisebb és legnagyobb fizetés átlaga $360\\text{ ezer Ft}$.',
        ],
        correct: 1,
        feedback: `A medián a rendezett adatsor középső értéke, így a dolgozók fele $\\le 360\\text{ ezer Ft}$-ot, másik fele $\\ge 360\\text{ ezer Ft}$-ot keres. Mivel az átlag jóval nagyobb, néhány kiugróan magas bér felfelé húzza az átlagot.`,
      },
      {
        question: `Egy kis webshop tavaly $2$ darab luxusórát adott el, idén $6$ darabot. A hirdetésük: „$200\\%$-os robbanásszerű eladásnövekedés!” Melyik kritika a legpontosabb?`,
        options: [
          'A százalékszámítás hibás, valójában $300\\%$-kal nőtt.',
          'A számítás helyes, de a nagyon kicsi bázis ($2$ db) miatt a százalékos adat eltúlozza a valós ($+4$ db) növekedést.',
          'Az átlag és a medián felcserélése történt.',
          'Ez a Simpson-paradoxon egyik esete.',
        ],
        correct: 1,
        feedback: `A növekedés valóban $\\frac{6 - 2}{2} = 200\\%$, de rendkívül kicsi kiindulási bázisról ($2$ db), ezért az abszolút darabszám elhallgatása félrevezető benyomást kelt.`,
      },
    ],
  },

  // ── 8. (EMELT) Mintavétel és reprezentativitás ───────────────
  { type: 'section', levels: EMELT, title: 'Mintavétel és reprezentativitás' },
  {
    type: 'definition',
    levels: EMELT,
    term: 'Sokaság (populáció), minta és reprezentativitás',
    body: `- **Sokaság (populáció, $N$):** A vizsgálat tárgyát képező összes egyed halmaza (pl. Magyarország összes választópolgára vagy egy gyár összes napi terméke).
- **Minta ($n$):** A sokaság egy kiválasztott részhalmaza, amelyen a mérést vagy lekérdezést elvégezzük.
- **Reprezentatív minta:** Olyan minta, amely a vizsgált szempontok (pl. kor, nem, lakóhely, iskolai végzettség) szerint **kicsinyített mása a teljes sokaságnak**, így a mintából levont következtetések (becslések) megbízhatóan általánosíthatók a teljes sokaságra.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Három megbízható (valószínűségi) mintavételi módszer',
    body: `A reprezentativitás alapja a **véletlen kiválasztás** (minden egyednek ismert, pozitív esélye van bekerülni a mintába):
1. **Egyszerű véletlen mintavétel:** A sokaság minden $n$ elemű részhalmaza azonos valószínűséggel kerül kiválasztásra (pl. sorsolás, véletlenszám-generátor).
2. **Rétegzett (sztratifikált) mintavétel:** A sokaságot egymást kizáró, belsőleg homogén **rétegekre** bontjuk (pl. évfolyamok vagy korcsoportok), és minden rétegből a sokaságbeli **arányának megfelelő** létszámú véletlen mintát veszünk:
$$
n_i = n \\cdot \\frac{N_i}{N}.
$$
3. **Szisztematikus mintavétel:** Egy rendezett listából véletlen kezdőponttól indulva minden $k$-adik elemet választjuk ki ($k = \\lfloor N / n \\rfloor$). *Veszély:* ha a lista periodikus (pl. minden 7. nap vasárnap), a minta torzíthat!`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'A nagy mintanagyság önmagában NEM garantál reprezentativitást!',
    body: `Gyakori tévhit, hogy „$50\\,000$ válaszadó biztosan jobb, mint $1\\,000$”. Valójában egy **$1\\,000$ fős, jól rétegzett véletlen minta** sokkal pontosabb becslést ad a lakosság véleményéről, mint egy **$50\\,000$ fős internetes szavazás**, amelyben csak egyetlen hírportál olvasói szavaztak. A torzítást (szisztematikus hibát) a mintanagyság növelése **nem csökkenti**!`,
  },

  // ── 9. (EMELT) Torzítások a mintavételben: önkiválasztás és túlélési torzítás ─
  { type: 'section', levels: EMELT, title: 'Torzítások a mintavételben: önkiválasztás és túlélési torzítás' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Négy tipikus mintavételi torzítás',
    body: `Ha a minta nem véletlenszerűen és nem reprezentatívan készül, **mintavételi torzítás** lép fel:
1. **Önkiválasztásos (önkéntes válaszadói) torzítás:** Online szavazásoknál, betelefonálós műsoroknál és webshop-értékeléseknél főleg a **szélsőségesen elégedett vagy elégedetlen** emberek válaszolnak, a csendes többség nem.
2. **Kényelmi (elérhetőségi) mintavétel:** Csak a könnyen elérhető személyeket kérdezik meg (pl. egyetemisták a kampuszon, vagy délelőtt 10-kor az utcán sétálók — így a dolgozók alulreprezentáltak!).
3. **Nem válaszolási torzítás:** Ha a kiválasztottak jelentős része megtagadja a választ (pl. jövedelemre vonatkozó kérdéseknél), a válaszadók már nem képviselik a teljes sokaságot.
4. **Túlélési torzítás (survivorship bias):** Csak azokat az eseteket vizsgáljuk, amelyek „túlélték” a szűrést, a kiesetteket pedig figyelmen kívül hagyjuk!
   - *Híres példa:* A II. világháborúban a visszatérő bombázók sérüléseit vizsgálták, hogy hová tegyenek páncélt. Abraham Wald magyar származású matematikus rámutatott: oda kell páncél, ahol a visszatérő gépeken **nincs** találat — mert az ott eltalált gépek lezuhantak, nem tértek vissza!
   - *Modern példa:* „Az egyetemet otthagyó alapítók milliárdosok lesznek” — csak a néhány sikeres kivételt látjuk, a több ezer csődbe ment vállalkozást nem.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Kérdésmegfogalmazási (sugalmazó) torzítás',
    body: `Még egy tökéletesen reprezentatív mintánál is torzulhat az eredmény, ha a kérdés **sugalmazó** (*„Egyetért-e azzal, hogy csökkentsük a felesleges zajt okozó forgalmat?”*). A szakmailag korrekt kérdőív semleges, kiegyensúlyozott megfogalmazást használ.`,
  },

  // ── 10. (EMELT) A Simpson-paradoxon és a súlyozás hatása ─────
  { type: 'section', levels: EMELT, title: 'A Simpson-paradoxon és a súlyozás hatása' },
  {
    type: 'definition',
    levels: EMELT,
    term: 'Simpson-paradoxon',
    body: `A **Simpson-paradoxon** az a statisztikai jelenség, amikor egy trend vagy összehasonlítási sorrend **minden egyes alcsoportban ugyanabba az irányba mutat** (pl. az A kezelés minden korcsoportban eredményesebb a B-nél), de az alcsoportokat **összevonva az irány megfordul** (összesítve a B tűnik eredményesebbnek).`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Hogyan lehetséges a Simpson-paradoxon? A súlyozott átlag szerepe',
    body: `Az összesített arány a részarányok **elemszámokkal súlyozott átlaga**, nem pedig az egyszerű számtani átlaga!
- Ha az **A eljárást** túlnyomórészt a **nehezebb (súlyosabb)** esetekben alkalmazzák, a **B eljárást** pedig főleg a **könnyebb (enyhébb)** esetekben, akkor:
  - az enyhe esetekben A jobb ($95\\% > 90\\%$),
  - a súlyos esetekben is A jobb ($50\\% > 40\\%$),
  - mégis összesítve A átlagát lehúzza a sok súlyos eset ($59\\%$), míg B átlagát felhúzza a sok enyhe eset ($80\\%$).
- **Tanulság:** Összetett adathalmazoknál mindig ellenőrizd, van-e olyan **rejtett csoportosító (zavaró) változó** (pl. betegség súlyossága, szak nehézsége, korcsoport), amely eltérő arányban van jelen a vizsgált csoportokban!`,
  },
  {
    type: 'figure',
    figure: <SimpsonParadoxFigure />,
    levels: EMELT,
    caption: 'Simpson-paradoxon: mind az enyhe (95% > 90%), mind a súlyos esetekben (50% > 40%) az A kezelés eredményesebb, mégis összesítve B tűnik jobbnak (80% > 59%), mert A-nak 80 súlyos, B-nek viszont 80 enyhe esete volt.',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Mikor gyanakodj Simpson-paradoxonra?',
    body: `Mindig kérdezd meg, hogy a két összehasonlított csoport **összetétele hasonló-e**! Ha pl. két egyetem felvételi arányát vagy két kórház gyógyulási arányát hasonlítják össze, nézd meg, nem jelentkeztek-e az egyik helyre sokkal nehezebb szakokra, vagy nem kezeltek-e ott jóval több súlyos beteget.`,
  },

  // ── 11. (EMELT) Nagy adathalmazok jellemzése: haranggörbe és empirikus szabály ─
  { type: 'section', levels: EMELT, title: 'Nagy adathalmazok jellemzése: haranggörbe és empirikus szabály' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A normális eloszlás haranggörbéje és a 68–95–99,7 szabály',
    body: `Sok természetes és mérési mennyiség (pl. felnőttek testmagassága, tömeggyártott alkatrészek mérete, nagy létszámú tesztek pontszámai) nagy adathalmazban **szimmetrikus haranggörbe (normális eloszlás)** alakot vesz fel, amelyet két paraméter teljesen meghatároz: az átlag ($\\mu$) és a szórás ($\\sigma$).

A **68–95–99,7 empirikus szabály** szerint az adatok körülbelül:
- **$68\\%$-a** esik a $[\\mu - \\sigma;\\; \\mu + \\sigma]$ intervallumba (a szimmetria miatt $\\mu$ és $\\mu + \\sigma$ közé $\\approx 34\\%$),
- **$95\\%$-a** esik a $[\\mu - 2\\sigma;\\; \\mu + 2\\sigma]$ intervallumba (a maradék $5\\%$ fele-fele arányban a két szélen: $2{,}5\\%$ alatt, $2{,}5\\%$ felett!),
- **$99{,}7\\%$-a** esik a $[\\mu - 3\\sigma;\\; \\mu + 3\\sigma]$ intervallumba (a $\\pm 3\\sigma$-n kívül eső adat rendkívül ritka, mindössze $\\approx 0{,}3\\%$, gyakran kiugró érték / hiba).`,
  },
  {
    type: 'figure',
    figure: <NormalEmpiricalRuleFigure />,
    levels: EMELT,
    caption: 'A normális eloszlás haranggörbéje: a szimmetria miatt a belső övezetek százalékai könnyen bonthatók (34%–34%, majd 13,5%–13,5%, majd 2,35%–2,35%).',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Standardizált eltérés (z-érték) két különböző teszt összehasonlításához',
    body: `Hogyan hasonlíts össze egy $78$ pontos matekdolgozatot ($\\mu = 68$, $\\sigma = 5$) egy $84$ pontos fizikadolgozattal ($\\mu = 76$, $\\sigma = 8$)? Számítsd ki, hány szórásnyira van a pontszám az átlagtól:
$$
z = \\frac{x - \\mu}{\\sigma}.
$$
Matekból $z = \\frac{78 - 68}{5} = +2{,}0$ (a felső $2{,}5\\%$-ban!), fizikából $z = \\frac{84 - 76}{8} = +1{,}0$ (csak a felső $16\\%$-ban). Tehát a matekeredmény relatíve sokkal kiemelkedőbb!`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Egy $1\\,200$ fős iskolában $300$ kilencedikes, $360$ tizedikes, $300$ tizenegyedikes és $240$ tizenkettedikes tanul. Egy $100$ fős **rétegzett mintában** hány tizedikes diákot kell kiválasztani?`,
        options: ['$25$', '$30$', '$36$', '$40$'],
        correct: 1,
        feedback: `A tizedikesek aránya $\\frac{360}{1200} = 0{,}3 = 30\\%$, így a $100$ fős rétegzett mintában $100 \\cdot 0{,}3 = 30$ tizedikes szerepel.`,
      },
      {
        question: `Egy nagy létszámú mérés eredményei közel normális eloszlásúak, $\\mu = 100$ átlaggal és $\\sigma = 15$ szórással. Körülbelül az adatok hány százaléka nagyobb $130$-nál?`,
        options: ['$16\\%$', '$5\\%$', '$2{,}5\\%$', '$0{,}15\\%$'],
        correct: 2,
        feedback: `$130 = 100 + 2 \\cdot 15 = \\mu + 2\\sigma$. A $[\\mu - 2\\sigma; \\mu + 2\\sigma]$ sávban az adatok $\\approx 95\\%$-a van; a fennmaradó $5\\%$ fele ($2{,}5\\%$) esik $\\mu + 2\\sigma = 130$ fölé.`,
      },
      {
        question: `Melyik jelenségre igaz, hogy két alcsoportban külön-külön az A variáns nyer, összesítve mégis a B variáns tűnik jobbnak?`,
        options: [
          'Túlélési torzítás',
          'Cseresznyézés (cherry-picking)',
          'Simpson-paradoxon',
          'Normális eloszlás empirikus szabálya',
        ],
        correct: 2,
        feedback: `Ez pontosan a Simpson-paradoxon: az alcsoportok eltérő elemszáma (súlyozása) megfordítja az összesített arányok sorrendjét.`,
      },
      {
        question: `Egy cikk csak a tőzsdén ma is létező cégek elmúlt $30$ éves hozamát átlagolja, és ebből vonja le, hogy a részvénybefektetés kockázatmentes. Melyik torzítás érhető tetten?`,
        options: [
          'Túlélési torzítás (a csődbe ment cégek kimaradtak)',
          'Csonkított tengely',
          'Százalékpont-tévesztés',
          'Szisztematikus mintavétel',
        ],
        correct: 0,
        feedback: `A csődbe ment, megszűnt vállalatok kimaradása a mintából a **túlélési torzítás** klasszikus esete, amely mesterségesen feljavítja az átlagos hozamot.`,
      },
    ],
  },

  // ── Összefoglalás ────────────────────────────────────────────
  {
    type: 'summary',
    levels: KOZEP,
    items: [
      '**Adatsorok összehasonlítása:** mindig vizsgálj középértéket (átlag vagy kiugró értékeknél medián) ÉS szóródást (szórás, terjedelem vagy IQR). Jobbra ferde eloszlásnál $\\text{Mo} < \\text{Me} < \\bar{x}$, balra ferdénél $\\bar{x} < \\text{Me} < \\text{Mo}$.',
      '**Korreláció vs. ok-okozat:** az együttjárás önmagában nem bizonyít ok-okozati kapcsolatot — mindig keress közös háttérváltozót (harmadik tényezőt) vagy fordított irányt!',
      '**Félrevezető diagramok:** ellenőrizd a függőleges tengely kezdőértékét (csonkított tengely: $\\frac{y_2 - y_0}{y_1 - y_0}$), az egyenlőtlen vízszintes skálát, a piktogramok $k^2$-es területtorzítását, a 3D kördiagram perspektíváját és a kiragadott időszakot (cseresznyézés).',
      '**Számszerű csapdák:** különböztesd meg a százalékot ($\\frac{p_2 - p_1}{p_1} \\cdot 100\\%$) és a százalékpontot ($p_2 - p_1$), és mindig kérdezd meg a bázis (kiindulási darabszám) nagyságát!',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Középszint alapjai:** középértékek és szóródás összehasonlítása, ferde eloszlások, korreláció vs. ok-okozat, grafikus manipulációk kvantitatív elemzése, százalék vs. százalékpont.',
      '**Mintavétel és torzítások:** a reprezentativitást egyszerű véletlen, rétegzett ($n_i = n \\cdot N_i / N$) vagy szisztematikus mintavétel biztosítja. Kerüld az önkiválasztásos, kényelmi és túlélési torzítást — a nagy minta nem javítja ki a torzítást!',
      '**Simpson-paradoxon:** az alcsoportok eltérő súlyozása megfordíthatja az összesített arányokat; összetett adatoknál mindig vizsgáld a lehetséges zavaró csoportosító változót.',
      '**Nagy adathalmazok (haranggörbe):** normális eloszlásnál $\\mu \\pm 1\\sigma \\approx 68\\%$, $\\mu \\pm 2\\sigma \\approx 95\\%$, $\\mu \\pm 3\\sigma \\approx 99{,}7\\%$; különböző skálájú eredmények a $z = \\frac{x - \\mu}{\\sigma}$ standardizált értékkel hasonlíthatók össze.',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Most nézd meg a **Kidolgozott feladatok** fülön a 11 lépésről lépésre megoldott példát, az 5 tipikus érettségi hibát és a 4 pontozott érettségi mintafeladatot!',
  },
];
