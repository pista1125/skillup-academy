import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  AmortizationTableViz,
  AnnuityBalance,
  GeoSumDeposits,
  PrincipalInterestSplit,
  RiskReturnSpectrum,
  SavingsTimeline,
  TermImpactChart,
  ThmBreakdown,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 7.4 Megtakarítás, hitel, törlesztés – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const hitelMegtakaritasTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `A **2024-es érettségi vizsgaleírás** fontos újdonsága, hogy a **rendszeres megtakarítás (gyűjtőjáradék)**, az **annuitásos hiteltörlesztés**, valamint a **befektetési és hitelfelvételi lehetőségek összehasonlítása és kockázataik** immár **középszinten is kötelező** tananyag! A II. részben önálló vagy több részkérdéses szöveges pénzügyi feladatként jelenik meg, ahol a **mértani sorozat összegképletét** kell alkalmazni, és szövegesen is értékelni kell egy pénzügyi döntést (pl. futamidő hatása, árfolyamkockázat, reálhozam).`,
    typicalTasks: [
      'Anna 6 éven át minden év elején $150\\,000$ Ft-ot tesz be évi 5%-os kamatos kamatra. Mennyi pénze lesz a 6. év végén?',
      'Egy család $4\\,000\\,000$ Ft hitelt vesz fel 5 évre, évi 8%-os kamatra, évente egyenlő törlesztőrészletekkel. Mennyi az éves törlesztőrészlet és mennyi az összes kamat?',
      'Havi $25\\,000$ Ft-ot takarítunk meg 3 éven át évi 6%-os névleges kamattal (havi tőkésítéssel). Mekkora összeg gyűlik össze?',
      'Hasonlíts össze két megtakarítási vagy hitelajánlatot, és nevezd meg a devizahitel vagy a részvénybefektetés fő kockázatát!',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a középszintű pénzügyi modellek **összetettebb döntési helyzetekben** jelennek meg: le kell tudni vezetni és átrendezni az **annuitásos hitelképletet**, el kell készíteni vagy elemezni kell egy **törlesztési tervet** (nyitó tartozás, kamat, tőketörlesztés, előtörlesztés), össze kell hasonlítani **THM-jellegű** ajánlatokat (folyósítási díj, kezelési költség mellett), és kombinálni kell az **egyszeri induló tőkét** a rendszeres befizetésekkel. Gyakori a futamidő logaritmusos meghatározása is.`,
    typicalTasks: [
      'Vezesd le az annuitásos hitel $H \\cdot q^n = T \\cdot \\frac{q^n - 1}{q - 1}$ egyensúlyi képletét a mértani sorozat összegképletével!',
      'Készítsd el egy 4 éves annuitásos hitel törlesztési tervét, majd számold ki, mennyivel csökken a törlesztő a 2. év végi előtörlesztés után!',
      'Két bank ajánlata közül melyik a kedvezőbb összköltség szempontjából, ha az alacsonyabb kamatú hitelhez 2%-os folyósítási díj és havi kezelési költség társul?',
      'Egy $1\\,000\\,000$ Ft-os induló tőke mellé minden év elején $200\\,000$ Ft-ot teszünk be évi 5%-os kamatra. Hány év múlva éri el az egyenleg a $4\\,000\\,000$ Ft-ot?',
    ],
  },
  {
    type: 'text',
    body: `A 7.3 altémában egyetlen egyszeri tőke kamatozását ($T_n = T_0 \\cdot q^n$) vizsgáltuk. A valódi pénzügyi döntések többségében azonban **rendszeresen** áramlik a pénz: havonta vagy évente félreteszünk egy összeget (**megtakarítás**), vagy rendszeresen visszafizetünk egy kölcsönt (**hiteltörlesztés**). Mindkét folyamat mögött ugyanaz a matematikai motor dolgozik: a **mértani sorozat összegképlete**.`,
  },

  // ── 1. Miért kell mértani sorozat a pénzügyekhez? ──────────
  { type: 'section', title: 'Miért kell mértani sorozat a pénzügyekhez?' },
  {
    type: 'text',
    body: `Ha többször is befizetünk pénzt egy kamatozó számlára, akkor az egyes befizetések **nem ugyanannyi ideig** kamatoznak. A legelső befizetés a teljes futamidő alatt kamatozik, a második egy időszakkal kevesebb ideig, és így tovább. Mivel minden időszakban ugyanazzal a $q = 1 + \\frac{p}{100}$ kamattényezővel szorzunk, az egyes befizetések végső értékei egy **mértani sorozat** tagjai lesznek.`,
  },
  {
    type: 'rule',
    title: 'A mértani sorozat összegképlete pénzügyi feladatokhoz',
    body: `Ha egy mértani sorozat első tagja $a_1$, hányadosa $q \\ne 1$, akkor az első $n$ tag összege:

$$
S_n = a_1 + a_1 q + a_1 q^2 + \\dots + a_1 q^{n-1} = a_1 \\cdot \\frac{q^n - 1}{q - 1}.
$$

Pénzügyi feladatokban $q = 1 + \\frac{p}{100} > 1$, ezért a $q - 1 = \\frac{p}{100}$ nevező egyszerűen a tizedes tört alakú kamatláb (pl. 5%-nál $q - 1 = 0{,}05$).`,
  },
  {
    type: 'figure',
    figure: <GeoSumDeposits />,
    caption: 'Négy $100\\,000$ Ft-os év eleji befizetés értéke a 4. év végén (évi 5% kamat). A négy oszlop magassága mértani sorozatot alkot ($q = 1{,}05$), összegük adja a végső egyenleget.',
  },
  {
    type: 'rule',
    title: 'Egyszeri befektetés vagy rendszeres megtakarítás?',
    body: `Pénzügyi szöveges feladatban az első döntés mindig ez:
- **Egyszeri befizetés** ($T_0$ az elején, közben nincs új befizetés): $T_n = T_0 \\cdot q^n$ (egyetlen hatvány, lásd 7.3).
- **Rendszeres befizetés** (minden évben/hónapban újra befizetünk $x$-et): **mértani sorozat összege** kell, mert a befizetések különböző számú időszakig kamatoznak.`,
  },
  {
    type: 'tip',
    title: 'Mindig rajzolj 3–4 lépéses idővonalat!',
    body: `A pénzügyi feladatok hibáinak 80%-a abból adódik, hogy elszámoljuk a kamatozási időszakok számát (pl. $n$ vagy $n - 1$). Ha az első és az utolsó befizetés mellé odaírod, hány évig (vagy hónapig) kamatozik, azonnal látod a mértani sorozat első tagját és elemszámát — nem kell fejből bemagolni a képleteket!`,
  },

  // ── 2. Rendszeres megtakarítás: év eleji befizetés ─────────
  { type: 'section', title: 'Rendszeres megtakarítás: év eleji befizetés' },
  {
    type: 'definition',
    term: 'Gyűjtőjáradék (rendszeres megtakarítás)',
    body: `**Gyűjtőjáradéknak** nevezzük azt a megtakarítási formát, amelynél $n$ egymást követő, egyenlő időszakban (pl. évente vagy havonta) mindig ugyanakkora $x$ összeget fizetünk be egy állandó kamatlábú számlára, és a kamatokat minden időszak végén tőkésítik.`,
  },
  {
    type: 'text',
    body: `Tegyük fel, hogy $n$ éven át **minden év elején** (pl. január 1-jén) befizetünk $x$ forintot egy évi $p\\%$-os kamatos kamatot fizető számlára ($q = 1 + \\frac{p}{100}$). Nézzük meg, mennyit érnek az egyes befizetések az $n$. év végén (december 31-én):
- az 1. befizetés $n$ évig kamatozik: $x \\cdot q^n$;
- a 2. befizetés $n - 1$ évig kamatozik: $x \\cdot q^{n-1}$;
- …
- az $n$-edik (utolsó) befizetés még **1 teljes évig** kamatozik: $x \\cdot q^1$.

A sorrendet megfordítva egy $a_1 = x \\cdot q$ első tagú, $q$ hányadosú, $n$ tagú mértani sorozat összegét kapjuk!`,
  },
  {
    type: 'rule',
    title: 'Év eleji (időszak eleji) megtakarítás képlete',
    body: `Ha $n$ időszakon át minden időszak **elején** befizetünk $x$ összeget, és az időszaki kamattényező $q = 1 + \\frac{p}{100}$ ($q \\ne 1$), akkor az $n$. időszak végén összegyűlő összeg:

$$
S_{\\text{eleje}} = x \\cdot q + x \\cdot q^2 + \\dots + x \\cdot q^n = x \\cdot q \\cdot \\frac{q^n - 1}{q - 1}.
$$

Az összes saját befizetés $n \\cdot x$, a megtermelt **kamatnyereség** pedig $K = S_{\\text{eleje}} - n \\cdot x$.`,
  },
  {
    type: 'text',
    body: `**Gyors példa:** Ha 4 éven át minden év elején $100\\,000$ Ft-ot teszünk be évi 5%-os kamatra ($q = 1{,}05$), akkor a 4. év végén:
$$
S_{\\text{eleje}} = 100\\,000 \\cdot 1{,}05 \\cdot \\frac{1{,}05^4 - 1}{0{,}05} = 105\\,000 \\cdot \\frac{0{,}21550625}{0{,}05} \\approx 452\\,563 \\text{ Ft}.
$$
A saját befizetés $400\\,000$ Ft, a kamatnyereség tehát kb. $52\\,563$ Ft.`,
  },

  // ── 3. Év végi befizetés és a két képlet összehasonlítása ──
  { type: 'section', title: 'Év végi befizetés és a két képlet összehasonlítása' },
  {
    type: 'text',
    body: `Mi történik, ha ugyanazt az $x$ összeget **minden év végén** (december 31-én) fizetjük be, és az $n$. év végén, rögtön az utolsó befizetés után nézzük meg az egyenleget?
- az 1. befizetés (az 1. év végén) $n - 1$ évig kamatozik: $x \\cdot q^{n-1}$;
- a 2. befizetés $n - 2$ évig kamatozik: $x \\cdot q^{n-2}$;
- …
- az $n$-edik (utolsó) befizetés az $n$. év végén érkezik, ezért **0 évig** kamatozik: egyszerűen $x$.`,
  },
  {
    type: 'rule',
    title: 'Év végi (időszak végi) megtakarítás képlete',
    body: `Ha $n$ időszakon át minden időszak **végén** befizetünk $x$ összeget ($q \\ne 1$), akkor az $n$. időszak végén (az utolsó befizetés után) az egyenleg:

$$
S_{\\text{vege}} = x + x \\cdot q + \\dots + x \\cdot q^{n-1} = x \\cdot \\frac{q^n - 1}{q - 1}.
$$

A két képlet kapcsolata rendkívül egyszerű:

$$
S_{\\text{eleje}} = S_{\\text{vege}} \\cdot q,
$$

mert év eleji befizetésnél **minden egyes befizetés pontosan 1 időszakkal tovább kamatozik**, mint év végi befizetésnél.`,
  },
  {
    type: 'figure',
    figure: <SavingsTimeline />,
    caption: 'Az év eleji és az év végi befizetés közötti egyetlen különbség a plusz $q$ szorzó: az utolsó befizetés év elején még 1 évig kamatozik, év végén már 0 évig.',
  },
  {
    type: 'tip',
    title: 'Hogyan ismerd fel a szövegből, melyik képlet kell?',
    body: `Figyeld a kulcsszavakat:
- **„minden év elején / január 1-jén / a hónap elején”** és a kérdés az **$n$. év végére** vonatkozik → $S_{\\text{eleje}}$ (van benne extra $q$ szorzó).
- **„minden év végén / december 31-én / utólag”** és a kérdés az utolsó befizetés pillanatára vonatkozik → $S_{\\text{vege}}$ (nincs benne extra $q$).
- Ha a feladat azt mondja: *„minden év elején befizet, és a 10. év elején, a 10. befizetés után közvetlenül mennyi pénze van?”* → ekkor az utolsó befizetés még nem kamatozott, tehát $S_{\\text{vege}}$ kell $n = 10$-zel!`,
  },
  {
    type: 'tip',
    title: 'Kerekítés és kamatadó a feladatokban',
    body: `Az érettségi feladatok mindig megadják, hogyan kerekíts (pl. „forintra” vagy „ezer forintra kerekítve”). Kamatadót (SZJA-t, szochót) csak akkor vonj le, ha a feladat szövege **kifejezetten** előírja! Ha nem említi, a teljes bruttó kamattal számolj.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Ha 4 éven át minden év **végén** $100\\,000$ Ft-ot fizetünk be évi 5%-os kamatra, mennyi pénzünk lesz a 4. befizetés után közvetlenül?`,
        options: ['$452\\,563$ Ft', '$431\\,013$ Ft', '$420\\,000$ Ft', '$400\\,000$ Ft'],
        correct: 1,
        feedback: `Év végi befizetésnél nincs extra $q$ szorzó: $100\\,000 \\cdot \\frac{1{,}05^4 - 1}{0{,}05} \\approx 431\\,013$ Ft. (A $452\\,563$ Ft az év eleji befizetés eredménye: $431\\,013 \\cdot 1{,}05$.)`,
      },
      {
        question: `Ugyanazzal a befizetéssel, futamidővel és kamatlábbal hányszorosa az év eleji megtakarítás végösszege az év végiének?`,
        options: ['$q$-szorosa', '$(q - 1)$-szerese', '$q^n$-szerese', 'Ugyanannyi'],
        correct: 0,
        feedback: `Minden egyes befizetés pontosan 1 évvel tovább kamatozik, így minden tag $q$-szorosa lesz, ezért az összeg is pontosan $q$-szorosa.`,
      },
      {
        question: `Az $S = 200\\,000 \\cdot 1{,}04 \\cdot \\frac{1{,}04^5 - 1}{0{,}04}$ képlet milyen megtakarítást ír le?`,
        options: [
          '5 éven át minden év végén $200\\,000$ Ft, 4% kamattal',
          '5 éven át minden év elején $200\\,000$ Ft, 4% kamattal',
          '4 éven át minden év elején $200\\,000$ Ft, 5% kamattal',
          'Egyszeri $200\\,000$ Ft 5 évre, 4% kamattal',
        ],
        correct: 1,
        feedback: `Az $1{,}04$ szorzó a $4\\%$-os kamatot és az év eleji befizetést jelzi, a kitevőben lévő $5$ pedig az 5 befizetést.`,
      },
    ],
  },

  // ── 4. Havi befizetés, befizetendő összeg és futamidő keresése ──
  { type: 'section', title: 'Havi befizetés, befizetendő összeg és futamidő keresése' },
  {
    type: 'text',
    body: `A gyakorlatban a legtöbb megtakarítás és hitel **havi** rendszerességű, a bankok mégis **éves névleges kamatlábat** ($p\\%$) adnak meg. Ilyenkor a havi kamatláb az éves kamatláb tizenketted része, az időszakok száma pedig a hónapok száma.`,
  },
  {
    type: 'rule',
    title: 'Havi tőkésítés és havi kamattényező',
    body: `Ha az éves névleges kamatláb $p\\%$, és a kamatot **havonta** tőkésítik $t$ éven keresztül, akkor:

$$
q_{\\text{ho}} = 1 + \\frac{p}{1200}, \\qquad n = 12 \\cdot t.
$$

Például évi $6\\%$-os névleges kamat esetén $q_{\\text{ho}} = 1 + \\frac{6}{1200} = 1{,}005$ (havi $0{,}5\\%$), 3 év esetén pedig $n = 36$ hónap.`,
  },
  {
    type: 'text',
    body: `Gyakran nem a végösszeget kérdezik, hanem visszafelé kell számolnunk:
1. **Mennyit kell rendszeresen befizetnünk ($x$), hogy elérjünk egy $C$ célösszeget?** Egyszerűen osztjuk $C$-t a kamattényezős törttel.
2. **Legalább hány évig (vagy hónapig) kell gyűjtenünk ($n$)?** A képletet $q^n$-re rendezzük, majd **logaritmussal** megoldjuk, és az eredményt **felfelé** kerekítjük a következő egészre.`,
  },
  {
    type: 'rule',
    title: 'Célösszeghez szükséges befizetés és futamidő kiszámítása',
    body: `Év eleji befizetésnél $S = x \\cdot q \\cdot \\frac{q^n - 1}{q - 1}$:
- **Befizetés ($x$) keresése:** $x = \\frac{S \\cdot (q - 1)}{q \\cdot (q^n - 1)}$.
- **Futamidő ($n$) keresése:** először $q^n$-t fejezzük ki:

$$
q^n = 1 + \\frac{S \\cdot (q - 1)}{x \\cdot q} \\quad \\Longrightarrow \\quad n = \\frac{\\lg\\!\\left(1 + \\frac{S \\cdot (q - 1)}{x \\cdot q}\\right)}{\\lg q}.
$$

Év végi befizetésnél ugyanez, csak a nevezőből elmarad a $q$ szorzó.`,
  },
  {
    type: 'tip',
    title: 'Ne kerekíts közben a hatványnál!',
    body: `Havi kamattényezőnél (pl. $q_{\\text{ho}} = 1{,}005$ vagy $1{,}0041667$) nagy kitevőre emelünk ($n = 36, 60, 120$). Ha $q_{\\text{ho}}$-t 3 tizedesre kerekíted (pl. $1{,}004$), a 120. hatványnál több százezer forintos hiba keletkezik! Használd a számológép memóriáját, vagy tarts meg legalább **6–7 tizedesjegyet** köztes lépésben.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Havi $20\\,000$ Ft-ot teszünk félre 3 éven át minden hónap elején, évi 6%-os névleges kamattal (havi tőkésítéssel). Mennyi lesz $q_{\\text{ho}}$ és $n$?`,
        options: ['$q_{\\text{ho}} = 1{,}06$ és $n = 3$', '$q_{\\text{ho}} = 1{,}005$ és $n = 36$', '$q_{\\text{ho}} = 1{,}05$ és $n = 36$', '$q_{\\text{ho}} = 1{,}006$ és $n = 36$'],
        correct: 1,
        feedback: `Évi 6% havi bontásban $\\frac{6\\%}{12} = 0{,}5\\%$, tehát $q_{\\text{ho}} = 1 + 0{,}005 = 1{,}005$, és 3 év $= 36$ hónap. (A végösszeg kb. $790\\,656$ Ft.)`,
      },
      {
        question: `Minden év elején $500\\,000$ Ft-ot teszünk be évi 4%-os kamatra. A logaritmusos számítás $n \\ge 8{,}30$-at ad az $5\\,000\\,000$ Ft eléréséhez. Legalább hány évig kell takarékoskodni?`,
        options: ['8 évig', '9 évig', '10 évig', '8,3 évig'],
        correct: 1,
        feedback: `8 év végén még nincs meg az 5 millió Ft, ezért az egész évek számát **felfelé** kell kerekíteni: legalább **9 évig**.`,
      },
      {
        question: `Havi $20\\,000$ Ft-ot fizetünk be 36 hónapon át, és $790\\,656$ Ft gyűlik össze. Mennyi ebből a **tiszta kamat**?`,
        options: ['$790\\,656$ Ft', '$720\\,000$ Ft', '$70\\,656$ Ft', '$50\\,656$ Ft'],
        correct: 2,
        feedback: `A saját befizetés $36 \\cdot 20\\,000 = 720\\,000$ Ft, a kamatnyereség tehát $790\\,656 - 720\\,000 = 70\\,656$ Ft.`,
      },
    ],
  },

  // ── 5. Annuitásos hitel és a törlesztőrészlet képlete ──────
  { type: 'section', title: 'Annuitásos hitel és a törlesztőrészlet képlete' },
  {
    type: 'definition',
    term: 'Annuitásos hitel',
    body: `**Annuitásos hitel** esetén a felvett $H$ kölcsönt $n$ egymást követő, egyenlő időszak végén mindig **azonos összegű $T$ törlesztőrészlettel** fizetjük vissza. Minden törlesztőrészlet két részből áll: az adott időszak **kamatából** és a **tőketörlesztésből**.`,
  },
  {
    type: 'text',
    body: `Mi a közös gondolat a hitel mögött? A bank szempontjából a futamidő végén pontosan annyit kell érnie az általunk befizetett törlesztőrészleteknek, mintha a felvett $H$ összeget végig $n$ időszakon át kamatoztatta volna. Mivel az első törlesztőrészletet az 1. időszak **végén**, az utolsót az $n$. időszak **végén** fizetjük ki, a törlesztőrészletek felkamatozott értéke pontosan egy **időszak végi gyűjtőjáradék**!`,
  },
  {
    type: 'figure',
    figure: <AnnuityBalance />,
    caption: 'A hitel egyensúlya a futamidő végén: a felvett $H$ hitel $n$ időszak alatt $H \\cdot q^n$-re nőne, ezt egyenlíti ki az $n$ darab $T$ törlesztőrészlet felkamatozott összege.',
  },
  {
    type: 'rule',
    title: 'Az annuitásos hitel egyensúlyi egyenlete és a törlesztőrészlet képlete',
    body: `Ha $H$ összegű hitelt veszünk fel $n$ időszakra, $q = 1 + \\frac{p}{100}$ időszaki kamattényezővel ($q \\ne 1$), akkor az állandó $T$ törlesztőrészletre teljesül:

$$
H \\cdot q^n = T \\cdot \\frac{q^n - 1}{q - 1}.
$$

Ebből az egyenlő törlesztőrészlet:

$$
T = H \\cdot q^n \\cdot \\frac{q - 1}{q^n - 1}.
$$

Az **összes visszafizetett összeg** $n \\cdot T$, a **teljes kamatköltség** pedig $K = n \\cdot T - H$.`,
  },
  {
    type: 'text',
    body: `**Figyeld meg a kulcsfontosságú különbséget:** a hitel összes visszafizetése **NEM** $H \\cdot q^n$! Miért? Mert nem a futamidő végén fizetsz vissza mindent egy összegben, hanem közben folyamatosan csökkented a tartozásodat, így a fennálló tőke egyre kisebb kamatot termel. Például $2\\,000\\,000$ Ft hitelnél évi 10%-on, 2 évre:
- egy összegben a 2. év végén $2\\,000\\,000 \\cdot 1{,}1^2 = 2\\,420\\,000$ Ft lenne;
- annuitásos törlesztéssel $T = 2\\,000\\,000 \\cdot 1{,}1^2 \\cdot \\frac{0{,}1}{1{,}1^2 - 1} = 2\\,000\\,000 \\cdot \\frac{0{,}121}{0{,}21} \\approx 1\\,152\\,381$ Ft/év, tehát összesen $2 \\cdot T \\approx 2\\,304\\,762$ Ft-ot fizetünk vissza ($304\\,762$ Ft kamattal).`,
  },
  {
    type: 'figure',
    figure: <PrincipalInterestSplit />,
    caption: 'Állandó törlesztőrészlet mellett a futamidő elején a tartozás nagy, így a törlesztő nagy része kamat. Ahogy fogy a tőke, a kamatrész zsugorodik, és egyre gyorsabban fogy a tartozás.',
  },
  {
    type: 'tip',
    title: 'Gyors észszerűségi ellenőrzés hitelnél',
    body: `Mielőtt leírod a végeredményt, ellenőrizz két korlátot!
1. Az összes visszafizetés mindig **nagyobb, mint $H$** (van kamat), de **kisebb, mint $H \\cdot q^n$** (hiszen közben törlesztesz).
2. Az 1. időszaki törlesztő mindig **nagyobb, mint az első időszaki kamat** ($H \\cdot (q - 1)$), különben soha nem fogyna el a tartozás!`,
  },

  // ── 6. A futamidő és a kamatláb hatása a hitelre ───────────
  { type: 'section', title: 'A futamidő és a kamatláb hatása a hitelre' },
  {
    type: 'text',
    body: `Hitelválasztásnál két cél feszül egymásnak: szeretnénk **alacsony havi törlesztőrészletet** (hogy kényelmesen ki tudjuk fizetni a fizetésünkből), ugyanakkor szeretnénk **minél kevesebb teljes kamatot** fizetni a banknak. A futamidő növelése a kettőt ellentétes irányba mozgatja!`,
  },
  {
    type: 'figure',
    figure: <TermImpactChart />,
    caption: 'Egy $10\\,000\\,000$ Ft-os, évi 6%-os hitel adatai 5, 10, 15 és 20 éves futamidővel. A 20 éves hitel havi törlesztője kevesebb mint fele az 5 évesének, de több mint négyszer annyi kamatot fizetünk ki.',
  },
  {
    type: 'rule',
    title: 'A futamidő és a kamatláb hatása',
    body: `- **Hosszabb futamidő ($n$ nő):** a havi törlesztőrészlet $T$ **csökken**, viszont a tőke lassabban fogy, ezért a teljes visszafizetett összeg ($n \\cdot T$) és a kamatköltség **jelentősen nő**.
- **Magasabb kamatláb ($p$ nő):** egyszerre **nő** a havi törlesztőrészlet $T$ és az összes visszafizetés is — különösen hosszú futamidőnél már 1–2 százalékpont kamatemelkedés is milliókkal drágíthatja a hitelt.
- **Változó vs. fix kamatozás:** a **fix kamatozású** hitel törlesztőrészlete a kamatperiódus alatt (vagy végig) változatlan, kiszámítható; a **változó kamatozású** hitel kamata a piaci kamatokkal együtt emelkedhet, ami hirtelen megnövelheti a havi terhet.`,
  },
  {
    type: 'tip',
    title: 'Jövedelemarányos törlesztés (JTM-szemlélet)',
    body: `A bankok nem adnak korlátlanul hitelt: a havi törlesztőrészlet a nettó jövedelemnek csak egy meghatározott hányadát teheti ki (Magyarországon a JTM-szabály szerint jellemzően legfeljebb 50–60%-át, fix kamatozástól és jövedelemtől függően). Érettségi szöveges feladatban gyakori kérdés: *„Belefér-e a család havi keretébe a törlesztőrészlet?”*`,
  },

  // ── 7. Befektetési és hitelfelvételi lehetőségek, kockázatok ──
  { type: 'section', title: 'Befektetési és hitelfelvételi lehetőségek, kockázatok' },
  {
    type: 'definition',
    term: 'Kockázat és hozam kapcsolata',
    body: `A pénzügyek alaptörvénye, hogy a **magasabb várható hozam szinte mindig magasabb kockázattal jár** (azaz nagyobb a valószínűsége annak, hogy a tényleges hozam eltér a várttól, akár veszteség is érhet minket). „Biztos és egyszerre kiugróan magas hozam” a valódi pénzpiacon nem létezik.`,
  },
  {
    type: 'figure',
    figure: <RiskReturnSpectrum />,
    caption: 'A főbb befektetési formák a kockázat–hozam tengelyen, és a devizahitel különleges veszélye: a törlesztőrészlet az árfolyam miatt is megugorhat.',
  },
  {
    type: 'rule',
    title: 'Főbb befektetési lehetőségek összehasonlítása',
    body: `- **Lekötött bankbetét:** előre ismert kamat, alacsony kockázat (az Országos Betétbiztosítási Alap – OBA – 100 ezer euróig védi), de gyakran az infláció alatti kamat.
- **Állampapír:** az állam garantálja a tőkét és a kamatot; létezik fix kamatozású és **inflációkövető** változata is, alacsony kockázatú.
- **Befektetési alap:** szakemberek több értékpapírba (kötvényekbe, részvényekbe) fektetik a pénzt, így a kockázat megoszlik (**diverzifikáció**), a hozam nem garantált.
- **Részvény:** tulajdonrészt jelent egy vállalatban; hosszú távon magasabb várható hozam, de rövid távon nagy árfolyam-ingadozás és tőkevesztés kockázata is fennáll.`,
  },
  {
    type: 'rule',
    title: 'Pénzügyi kockázatok, amelyeket ismerni kell érettségin',
    body: `- **Inflációs kockázat:** ha az éves infláció magasabb, mint a befektetés kamata, a pénzünk **vásárlóereje csökken** (negatív reálhozam), még akkor is, ha névértéken több forintunk lett.
- **Árfolyamkockázat (devizahitel):** ha a jövedelmünk forintban van, de euróban vagy svájci frankban veszünk fel hitelt, a forint gyengülése közvetlenül megnöveli mind a havi törlesztőrészletet, mind a fennálló forinttartozást.
- **Kamatkockázat:** változó kamatozású hitelnél a kamatláb emelkedése megdrágítja a törlesztést.
- **Likviditási kockázat:** mennyire gyorsan és mekkora veszteség nélkül tudjuk készpénzzé tenni a befektetést (pl. ingatlan lassan, idő előtt feltört betét kamatvesztéssel).`,
  },
  {
    type: 'rule',
    title: 'Névleges hozam és reálhozam pontos képlete',
    body: `Ha egy befektetés éves névleges hozama $p\\%$, az éves infláció pedig $i\\%$, akkor a pénz vásárlóereje egy év alatt $\\frac{1 + p/100}{1 + i/100}$-szorosára változik. A **reálhozam** ($r_{\\text{real}}$):

$$
1 + r_{\\text{real}} = \\frac{1 + p/100}{1 + i/100} \\quad \\Longrightarrow \\quad r_{\\text{real}} = \\frac{1 + p/100}{1 + i/100} - 1.
$$

Ha $p > i$, a reálhozam pozitív (nő a vásárlóerő); ha $p < i$, a reálhozam negatív (a számlán több forint van, mégis kevesebbet ér).`,
  },
  {
    type: 'tip',
    title: 'Reálhozam becslése infláció mellett',
    body: `Ha a befektetés névleges kamata $p\\%$, az infláció pedig $i\\%$, akkor a vásárlóerő pontos szorzója $\\frac{1 + p/100}{1 + i/100}$. Közelítőleg a reálhozam $p - i$ százalékpont (pl. 8% kamat és 5% infláció mellett a pontos reálhozam $\\frac{1{,}08}{1{,}05} - 1 \\approx 2{,}86\\%$, nem pontosan $3\\%$).`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy $3\\,000\\,000$ Ft-os hitelt 3 évre (36 hónapra), évi 6%-os névleges kamatra (havi $0{,}5\\%$) veszünk fel annuitásosan. A havi törlesztő kb. $91\\,266$ Ft. Mennyi a **teljes kamatköltség**?`,
        options: ['$3\\,285\\,576$ Ft', '$285\\,576$ Ft', '$540\\,000$ Ft', '$180\\,000$ Ft'],
        correct: 1,
        feedback: `Az összes visszafizetés $36 \\cdot 91\\,266 = 3\\,285\\,576$ Ft (pontos $T$-vel $3\\,285\\,569$ Ft), ebből levonva a $3\\,000\\,000$ Ft felvett tőkét, a teljes kamatköltség kb. $285\\,576$ Ft.`,
      },
      {
        question: `Ugyanakkora hitelösszeg és kamatláb mellett mi történik, ha 10 év helyett **20 éves** futamidőt választunk?`,
        options: [
          'A havi törlesztő csökken, az összes visszafizetés is csökken.',
          'A havi törlesztő nő, az összes visszafizetés csökken.',
          'A havi törlesztő csökken, de az összes visszafizetés jelentősen nő.',
          'A havi törlesztő pontosan a felére csökken, az összeg változatlan.',
        ],
        correct: 2,
        feedback: `Hosszabb futamidőnél a havi törlesztő kisebb lesz (de nem a fele!), viszont lassabban fogy a tőke, ezért jóval több kamatot fizetünk összesen.`,
      },
      {
        question: `Miért kockázatos egy forintban kereső család számára az euróalapú hitel?`,
        options: [
          'Mert az euróhitelnek mindig magasabb a kamata.',
          'Mert ha a forint gyengül az euróval szemben, nő a forintban fizetendő törlesztőrészlet és a tartozás.',
          'Mert euróhitelre nem érvényes az annuitásos képlet.',
          'Mert nem lehet havonta törleszteni.',
        ],
        correct: 1,
        feedback: `Ez az **árfolyamkockázat**: például ha az euró $380$ Ft-ról $418$ Ft-ra (+10%) drágul, a forintban fizetendő havi törlesztő azonnal 10%-kal megugrik.`,
      },
      {
        question: `Melyik befektetési forma jár jellemzően a **legnagyobb kockázattal** és a legnagyobb árfolyam-ingadozással?`,
        options: ['Lekötött bankbetét', 'Inflációkövető állampapír', 'Egyetlen vállalat részvénye', 'Takarékszámla'],
        correct: 2,
        feedback: `Az egyedi részvény árfolyama erősen ingadozhat (akár csődveszély is fennáll), ezért magasabb a kockázata, mint a betété vagy az állampapíré.`,
      },
    ],
  },

  // ── 8. Az annuitásos hitelképlet levezetése és átrendezése (EMELT) ──
  { type: 'section', title: 'Az annuitásos hitelképlet levezetése és átrendezése', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Emelt szinten érdemes pontosan látni, hogyan születik az annuitásos hitel képlete a **hónapról hónapra (vagy évről évre) fennálló tartozás** rekurziójából. Jelölje $H_k$ a $k$-adik törlesztés utáni fennálló tartozást ($H_0 = H$):
- az 1. időszak végén a tőke $q$-szorosára nő, majd levonjuk $T$-t: $H_1 = H q - T$;
- a 2. időszak végén: $H_2 = H_1 q - T = H q^2 - T q - T$;
- a 3. időszak végén: $H_3 = H_2 q - T = H q^3 - T q^2 - T q - T$;
- általánosan a $k$-adik időszak végén:

$$
H_k = H q^k - T(1 + q + q^2 + \\dots + q^{k-1}) = H q^k - T \\cdot \\frac{q^k - 1}{q - 1}.
$$

A futamidő végén ($k = n$) a tartozás pontosan lenullázódik, azaz $H_n = 0$. Ebből azonnal következik az egyensúlyi egyenlet: $H q^n = T \\cdot \\frac{q^n - 1}{q - 1}$.`,
  },
  {
    type: 'rule',
    title: 'Fennálló tartozás, maximális hitelösszeg és futamidő képlete',
    levels: EMELT,
    body: `Az egyensúlyi egyenlet minden változóra rendezhető:
1. **Fennálló tartozás a $k$-adik törlesztés után:**
$$
H_k = H q^k - T \\cdot \\frac{q^k - 1}{q - 1}.
$$
2. **Maximálisan felvehető hitelösszeg** adott $T$ havi keretből:
$$
H = T \\cdot \\frac{q^n - 1}{q^n (q - 1)} = T \\cdot \\frac{1 - q^{-n}}{q - 1}.
$$
3. **Szükséges futamidő ($n$)** adott $H$ és $T$ mellett (feltéve, hogy $T > H(q - 1)$):
$$
q^n = \\frac{T}{T - H(q - 1)} \\quad \\Longrightarrow \\quad n = \\frac{\\lg T - \\lg(T - H(q - 1))}{\\lg q}.
$$`,
  },
  {
    type: 'tip',
    title: 'Mikor nem létezik megoldás a futamidőre?',
    levels: EMELT,
    body: `Nézd meg a futamidő képletének nevezőjét: $T - H(q - 1)$. Ha a havi törlesztőrészlet $T \\le H(q - 1)$, azaz még az első időszak kamatát sem fedezi, akkor a tartozás **soha nem csökken** (stagnál vagy nő), és a logaritmus argumentuma nem pozitív!`,
  },

  // ── 9. Törlesztési terv és előtörlesztés (EMELT) ───────────
  { type: 'section', title: 'Törlesztési terv és előtörlesztés', levels: EMELT },
  {
    type: 'definition',
    term: 'Törlesztési terv',
    levels: EMELT,
    body: `A **törlesztési terv** egy olyan táblázat, amely minden egyes törlesztési időszakra külön megmutatja a **nyitó tartozást**, az arra felszámított **kamatot**, a **tőketörlesztést** (mennyivel csökken a tartozás) és a **záró tartozást**.`,
  },
  {
    type: 'rule',
    title: 'A törlesztési terv egy sorának számítása',
    levels: EMELT,
    body: `A $k$-adik időszakban (ha $H_{k-1}$ a nyitó tartozás, $r = q - 1 = \\frac{p}{100}$ a kamatláb, és $T$ az állandó törlesztő):
- **Kamatrész:** $K_k = H_{k-1} \\cdot r$ (mindig az aktuális nyitó tartozás kamata);
- **Tőketörlesztés:** $A_k = T - K_k$;
- **Záró tartozás:** $H_k = H_{k-1} - A_k$.

Érdekes tulajdonság: annuitásos hitelnél a tőketörlesztések ($A_1, A_2, \\dots, A_n$) maguk is **$q$ hányadosú mértani sorozatot** alkotnak: $A_{k+1} = A_k \\cdot q$!`,
  },
  {
    type: 'figure',
    figure: <AmortizationTableViz />,
    levels: EMELT,
    caption: 'Egy $1\\,000\\,000$ Ft-os, évi 10%-os, 4 éves annuitásos hitel törlesztési terve. Ellenőrizd: a tőketörlesztések ($215\\,471$, $237\\,018$, $260\\,720$, $286\\,792$) minden évben $1{,}1$-szeresére nőnek!',
  },
  {
    type: 'rule',
    title: 'Előtörlesztés hatása a hitelre',
    levels: EMELT,
    body: `Ha a $k$-adik törlesztés után egy összegben **előtörlesztünk** $E$ forintot, akkor a fennálló tartozás közvetlenül $H_k' = H_k - E$-re csökken (a kamat ezután már csak erre a kisebb összegre ketyeg!). Két út közül választhatunk:
1. **Törlesztőrészlet csökkentése:** a hátralévő $n - k$ időszakra az új törlesztő $T' = H_k' \\cdot q^{n-k} \\cdot \\frac{q - 1}{q^{n-k} - 1}$.
2. **Futamidő rövidítése:** megtartjuk az eredeti $T$ törlesztőt, és kiszámoljuk, hány időszak alatt fogy el $H_k'$ — ez összességében **még több kamatot takarít meg**.`,
  },
  {
    type: 'tip',
    title: 'Mikor éri meg az előtörlesztés?',
    levels: EMELT,
    body: `Az előtörlesztés **a futamidő elején** takarítja meg a legtöbb kamatot, mert ekkor még sok évig kamatozna az előtörlesztett tőkerész. A bankok gyakran 1–2%-os **előtörlesztési díjat** számolnak fel: ezt mindig le kell vonni a megspórolt kamatból, és csak akkor éri meg, ha a megtakarítás nagyobb a díjnál (vagy ha a megtakarítási kamat alacsonyabb a hitel kamatánál).`,
  },
  {
    type: 'text',
    levels: EMELT,
    body: `**Példa előtörlesztésre:** A fenti 4 éves, $1\\,000\\,000$ Ft-os hitelnél a 2. év végén a záró tartozás $547\\,511$ Ft. Ha ekkor $200\\,000$ Ft-ot előtörlesztünk, a fennálló tőke $347\\,511$ Ft-ra csökken. A hátralévő 2 évre az új éves törlesztő:
$$
T' = 347\\,511 \\cdot 1{,}1^2 \\cdot \\frac{0{,}1}{1{,}1^2 - 1} \\approx 200\\,233 \\text{ Ft},
$$
így a két hátralévő évben összesen $2 \\cdot (315\\,471 - 200\\,233) \\approx 230\\,476$ Ft-tal kevesebb törlesztőt fizetünk — azaz a $200\\,000$ Ft-os előtörlesztés több mint $30\\,000$ Ft tiszta kamatot spórol meg!`,
  },

  // ── 10. THM és két hitelajánlat valódi összehasonlítása (EMELT) ──
  { type: 'section', title: 'THM és két hitelajánlat valódi összehasonlítása', levels: EMELT },
  {
    type: 'definition',
    term: 'Teljes Hiteldíj Mutató (THM)',
    levels: EMELT,
    body: `A **THM** egy egységes, éves százalékos mutató, amely megmutatja, hogy a hitel felvétele a **kamat mellett minden kötelező járulékos költséggel együtt** (folyósítási díj, hitelbírálati díj, értékbecslés, kötelező számlavezetés vagy kezelési költség) évente mekkora tényleges terhet jelent a kézhez kapott összeghez képest.`,
  },
  {
    type: 'figure',
    figure: <ThmBreakdown />,
    levels: EMELT,
    caption: 'Az „A” ajánlat névleges kamata alacsonyabb (6,5% vs. 7,2%), mégis drágább a valóságban, mert a folyósítási és kezelési díjak 8,4%-ra emelik a THM-et.',
  },
  {
    type: 'rule',
    title: 'Hogyan hasonlíts össze két hitelajánlatot feladatban?',
    levels: EMELT,
    body: `Két hitelajánlatot **azonos kézhez kapott összeg** és **azonos futamidő** mellett a következő lépésekkel hasonlítunk össze:
1. Számold ki az annuitásos törlesztőrészletet ($T$) mindkét ajánlatra!
2. Add hozzá az összes **egyszeri** (folyósítási, bírálati, közjegyzői) és **rendszeres** (havi kezelési, számlavezetési) díjat:
$$
\\text{Teljes visszafizetés} = n \\cdot T + \\text{egyszeri dijak} + n \\cdot \\text{havi dijak}.
$$
3. Ha a folyósítási díjat eleve **levonják** a folyósított összegből (pl. $H$ helyett csak $0{,}98 H$-t kapsz kézhez), akkor ténylegesen kevesebb pénzhez jutsz, vagy nagyobb $H$-t kell felvenned!`,
  },
  {
    type: 'tip',
    title: 'Mikor nem tartalmaz mindent a THM?',
    levels: EMELT,
    body: `A THM kiváló összehasonlító szám, de nem tartalmazza a **késedelmi kamatot**, az **előtörlesztési díjat** és a nem kötelező biztosításokat — valamint változó kamatozású hitelnél csak a pillanatnyi kamatszintet tükrözi.`,
  },

  // ── 11. Megtakarítás és egyszeri induló tőke együtt (EMELT) ──
  { type: 'section', title: 'Megtakarítás és egyszeri induló tőke együtt', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `A valódi megtakarítási tervekben gyakran **már van egy induló tőkénk** ($T_0$), amelyet az 1. év elején lekötünk, és **mellette** rendszeresen ($x$ összeggel) gyarapítjuk a számlát. Mivel a kamatos kamat lineáris a tőkére nézve, a két rész egymástól függetlenül kamatozik, és a végén egyszerűen **összeadódik**!`,
  },
  {
    type: 'rule',
    title: 'Induló tőke + rendszeres befizetés összetett képlete',
    levels: EMELT,
    body: `Ha $T_0$ induló tőkével kezdünk, és $n$ időszakon át minden időszak **elején** még $x$ összeget is befizetünk $q$ kamattényezővel, akkor az $n$. időszak végén az egyenleg:

$$
S_n = T_0 \\cdot q^n + x \\cdot q \\cdot \\frac{q^n - 1}{q - 1}.
$$

Ha az $n$ futamidő az ismeretlen, emeld ki $q^n$-t! Mivel:

$$
S_n = \\left(T_0 + \\frac{x \\cdot q}{q - 1}\\right) q^n - \\frac{x \\cdot q}{q - 1},
$$

innen $q^n$ közvetlenül kifejezhető és logaritmussal megoldható.`,
  },
  {
    type: 'text',
    levels: EMELT,
    body: `**Példa:** $T_0 = 1\\,000\\,000$ Ft induló tőke + minden év elején $200\\,000$ Ft, évi 5%-os kamattal ($q = 1{,}05$), 5 évig:
$$
S_5 = 1\\,000\\,000 \\cdot 1{,}05^5 + 200\\,000 \\cdot 1{,}05 \\cdot \\frac{1{,}05^5 - 1}{0{,}05} \\approx 1\\,276\\,282 + 1\\,160\\,383 = 2\\,436\\,664 \\text{ Ft}.
$$`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Az $1\\,000\\,000$ Ft-os, évi 10%-os, 4 éves annuitásos hitelnél az 1. év végi záró tartozás $784\\,529$ Ft. Mennyi a **2. év kamatrésze**?`,
        options: ['$100\\,000$ Ft', '$78\\,453$ Ft', '$237\\,018$ Ft', '$315\\,471$ Ft'],
        correct: 1,
        feedback: `A 2. év kamata mindig a 2. év **nyitó tartozásának** (az 1. év záró tartozásának) 10%-a: $784\\,529 \\cdot 0{,}10 \\approx 78\\,453$ Ft.`,
      },
      {
        question: `Két 5 éves, $5\\,000\\,000$ Ft-os hitel közül az „A” kamata 6,5% (THM: 8,4%), a „B” kamata 7,2% (THM: 7,4%). Melyik olcsóbb a teljes futamidő alatt?`,
        options: ['Az „A” ajánlat, mert kisebb a kamata.', 'A „B” ajánlat, mert kisebb a THM-je.', 'Egyformák, mert a tőke és a futamidő azonos.', 'Nem dönthető el THM alapján.'],
        correct: 1,
        feedback: `Azonos összeg és futamidő mellett a **kisebb THM** jelzi az olcsóbb teljes hitelköltséget, mert az összes kötelező díjat is beleszámítja.`,
      },
      {
        question: `$T_0 = 1\\,000\\,000$ Ft induló tőke mellé 5 éven át minden év elején $200\\,000$ Ft-ot fizetünk be évi 5%-os kamatra. Hogyan kapjuk meg a végső egyenleget?`,
        options: [
          '$(1\\,000\\,000 + 5 \\cdot 200\\,000) \\cdot 1{,}05^5$',
          '$1\\,000\\,000 \\cdot 1{,}05^5 + 200\\,000 \\cdot 1{,}05 \\cdot \\frac{1{,}05^5 - 1}{0{,}05}$',
          '$1\\,200\\,000 \\cdot 1{,}05 \\cdot \\frac{1{,}05^5 - 1}{0{,}05}$',
          '$1\\,000\\,000 \\cdot 1{,}05^5 + 5 \\cdot 200\\,000$',
        ],
        correct: 1,
        feedback: `Az induló tőke egyszeri kamatos kamattal ($1{,}05^5$), a rendszeres befizetések pedig év eleji gyűjtőjáradékkal kamatoznak, és a kettő összeadódik.`,
      },
    ],
  },

  // ── Összefoglalás ──────────────────────────────────────────
  {
    type: 'summary',
    levels: KOZEP,
    items: [
      '**Év eleji megtakarítás:** $S_{\\text{eleje}} = x \\cdot q \\cdot \\frac{q^n - 1}{q - 1}$; **év végi megtakarítás:** $S_{\\text{vege}} = x \\cdot \\frac{q^n - 1}{q - 1}$. A kettő aránya pontosan $q$.',
      '**Havi tőkésítés:** $q_{\\text{ho}} = 1 + \\frac{p}{1200}$ és $n = 12t$. Köztes lépésben ne kerekítsd durván $q_{\\text{ho}}$-t!',
      '**Annuitásos hitel:** $H \\cdot q^n = T \\cdot \\frac{q^n - 1}{q - 1}$, innen $T = H \\cdot q^n \\cdot \\frac{q - 1}{q^n - 1}$. Az összes visszafizetés $n \\cdot T$, a kamat $n \\cdot T - H$.',
      '**Futamidő hatása:** hosszabb futamidő → kisebb havi törlesztő, de jóval nagyobb teljes kamatköltség.',
      '**Kockázatok:** nagyobb várható hozam → nagyobb kockázat; devizahitelnél árfolyamkockázat, változó kamatnál kamatkockázat, megtakarításnál inflációs kockázat.',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Középszint + levezetés:** a $H_k = H q^k - T \\cdot \\frac{q^k - 1}{q - 1}$ fennálló tartozás képletéből $H_n = 0$ adja az annuitásos egyensúlyt; $H$, $T$ és $n$ is kifejezhető.',
      '**Törlesztési terv:** minden időszakban $K_k = H_{k-1} \\cdot r$, $A_k = T - K_k$, $H_k = H_{k-1} - A_k$. A tőketörlesztések $q$ hányadosú mértani sorozatot alkotnak.',
      `**Előtörlesztés:** közvetlenül csökkenti a fennálló tőkét ($H_k' = H_k - E$), így vagy a hátralévő törlesztőrészlet, vagy a futamidő csökken.`,
      '**THM-szemlélet:** két ajánlatot mindig a teljes visszafizetés (törlesztők + folyósítási és kezelési díjak) vagy a THM alapján hasonlítunk össze, nem csak a névleges kamat alapján.',
      '**Induló tőke + gyűjtőjáradék:** $S_n = T_0 q^n + x q \\cdot \\frac{q^n - 1}{q - 1}$, amelyből $q^n$ kiemelhető futamidő-kereséshez.',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Most próbáld ki a képleteket éles, számológép-pontosságú pénzügyi példákon, tipikus hibákon és pontozott érettségi feladatokon a **Kidolgozott feladatok** fülön!',
  },
];
