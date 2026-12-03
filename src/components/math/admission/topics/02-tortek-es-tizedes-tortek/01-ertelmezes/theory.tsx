import type { ExamType, LessonBlock } from '../../../types';
import { FractionBars, FractionNumberLine, FractionPies, bar } from '../figures';
import { DotGroups, ShapeChoices, SharingPies, SizedPies } from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

const SUMMARY_FELSO = [
  `A tört az egész **egyenlő** részeit írja le: a **nevező** a részek fajtája (hányadokra osztottunk), a **számláló** a darabszámuk.`,
  `Ugyanakkora egésznél **nagyobb nevező → kisebb rész**: $\\frac{1}{2} > \\frac{1}{3} > \\frac{1}{4}$.`,
  `Az egész számok is törtek: $1 = \\frac{4}{4}$, $5 = \\frac{5}{1} = \\frac{10}{2}$.`,
  `**Áltört → vegyes szám:** maradékos osztás ($\\frac{17}{5} = 3\\frac{2}{5}$). **Vegyes szám → áltört:** egész · nevező + számláló ($2\\frac{3}{4} = \\frac{11}{4}$).`,
  `**A törtvonal osztásjel:** $\\frac{a}{b} = a : b$; 3 pizza 4 gyerek között: $\\frac{3}{4}$ pizza fejenként.`,
  `**Számegyenesen:** az egységet nevezőnyi egyenlő **közre** osztjuk, és számlálónyit lépünk a 0-tól.`,
];

/**
 * 2.1 A tört értelmezése – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const ertelmezesTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `Fél alma, negyed óra, a csoki harmada: a **törtekkel** a mindennapokban is folyton találkozol. Ebben a leckében megtanulod, mit jelent pontosan egy tört: mit mutat a törtvonal alatti és feletti szám, hogyan olvashatod le a törtet egy képről, és miért olyan fontos, hogy a részek **egyformák** legyenek.`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `A törtek a felvételi szinte minden feladatában előkerülnek. Mielőtt számolnánk velük (ezt a következő altémák tanítják), tisztázzuk, **mit jelent** egy tört. Háromféleképpen is nézhetjük: **rész az egészből**, egy **osztás eredménye**, és egy **pont a számegyenesen**. Ha ez a három kép a helyén van, a műveletek szabályait sem kell bemagolni, mert látni fogod, miért működnek.`,
  },

  // ── 1. Egyenlő részek ──────────────────────────────────────
  { type: 'section', title: 'Egyenlő részek: mit jelent a tört?' },
  {
    type: 'definition',
    term: 'Tört',
    body: `Ha egy egészet **egyenlő részekre** osztunk, és ezek közül néhányat veszünk, azt **törttel** írjuk le. A $\\frac{3}{4}$ (háromnegyed) azt jelenti: az egészet **4 egyenlő részre** osztottuk, és ebből **3 részt** vettünk.`,
  },
  {
    type: 'figure',
    figure: (
      <FractionPies
        pies={[
          { parts: 8, filled: 3, label: { n: 3, d: 8 } },
          { parts: 4, filled: 3, label: { n: 3, d: 4 } },
          { parts: 6, filled: 5, label: { n: 5, d: 6 } },
        ]}
      />
    ),
    caption: 'Három „pizza”. Mindegyiket egyenlő szeletekre vágtuk; a színes szeletek mutatják a törtet.',
  },
  {
    type: 'text',
    body: `Az **egész** sokféle lehet: egy pizza, egy szalag, egy csokitábla, egy óra, de akár egy osztály összes tanulója vagy egy zacskó cukor is. Egy törtnél ezért mindig az az első kérdés: **mi az egész?**`,
  },
  {
    type: 'rule',
    title: 'Mielőtt leolvasod a törtet',
    body: `1. **Mi az egész?** (az egész alakzat, az egész csoport…)
2. **Egyenlők a részek?** Ha nem, a tört nem olvasható le közvetlenül.
3. **Hány rész van összesen?** Ez lesz a nevező.
4. **Hány részt jelöltek meg?** Ez lesz a számláló.`,
  },
  {
    type: 'figure',
    figure: (
      <ShapeChoices
        items={[
          { kind: 'strips', widths: [1, 1, 1, 1], filled: [0], label: 'A' },
          { kind: 'strips', widths: [1, 2, 1.5, 0.5], filled: [0], label: 'B' },
          { kind: 'diagonals', filled: [0], label: 'C' },
          { kind: 'cross', fx: 0.36, fy: 0.62, filled: [0], label: 'D' },
        ]}
      />
    ),
    caption: 'Mind a négy alakzat 4 részből áll. Az A és a C a negyedét mutatja: a részek egyformák (a C-n a négy háromszög ugyanakkora). A B-n és a D-n a részek nem egyformák, ezért a színes rész nem negyed.',
  },
  {
    type: 'text',
    body: `Ha a részek nem egyformák, néha **tovább osztva** egyformákká tehetők. Ha egy szalagot 3 részre vágtunk, és a legnagyobb rész éppen kétszer akkora, mint a másik kettő, akkor a nagy részt kettévágva **4 egyforma** részt kapunk: a nagy rész tehát a szalag $\\frac{2}{4}$ része, vagyis a fele.`,
  },
  {
    type: 'mistake',
    title: '„Négy darabra vágtam, tehát egy darab a negyede”',
    wrong: `„A tortát 4 darabra vágtuk: egy nagy és három kicsi szeletre. Mindegyik szelet a torta negyede.”`,
    why: `Negyedről csak akkor beszélhetünk, ha a 4 rész **egyenlő**. A nagy szelet több, a kicsik kevesebbek egy negyednél.`,
    right: `A tört mindig **egyenlő részekre** osztást jelent. Ha a részek nem egyformák, az egyik darab nem „egy negyed”.`,
  },

  // ── 2. Számláló és nevező ──────────────────────────────────
  { type: 'section', title: 'Számláló és nevező' },
  {
    type: 'rule',
    title: 'A tört két száma',
    body: `$$
\\frac{3}{4} \\quad \\begin{array}{l} \\leftarrow \\text{számláló: hány részt veszünk} \\\\ \\leftarrow \\text{nevező: hány egyenlő részre osztottuk az egészet} \\end{array}
$$

A **nevező megnevezi** a rész fajtáját (negyed, ötöd, tized…), a **számláló megszámlálja**, hány ilyen részünk van. A kettőt a **törtvonal** választja el.`,
  },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `A leggyakoribb törtek neve:

| Tört | $\\frac{1}{2}$ | $\\frac{1}{3}$ | $\\frac{1}{4}$ | $\\frac{1}{5}$ | $\\frac{1}{10}$ | $\\frac{3}{4}$ | $\\frac{2}{3}$ |
|---|---|---|---|---|---|---|---|
| Kiolvasva | egy fél | egyharmad | egynegyed | egyötöd | egytized | háromnegyed | kétharmad |`,
  },
  {
    type: 'text',
    body: `*Szemléltetés:* az alábbi szalagot 5 egyenlő részre osztották, és 2 részt színeztek ki. A nevező 5 (ötödök), a számláló 2: a szalag $\\frac{2}{5}$ része színes.`,
  },
  {
    type: 'figure',
    figure: <FractionBars rows={[bar(5, 2, { label: { n: 2, d: 5 } })]} />,
    caption: 'Két ötöd: 5 egyenlő részből 2 színes.',
  },
  {
    type: 'rule',
    title: 'Mennyi hiányzik az egészhez?',
    body: `Az egész az **összes** rész: ha az egészet 8 részre osztottuk, az egész $\\frac{8}{8}$. Ha ebből $\\frac{3}{8}$ színes, akkor a nem színes rész $\\frac{5}{8}$, mert

$$
\\frac{3}{8} + \\frac{5}{8} = \\frac{8}{8} = 1
$$

A hiányzó rész számlálója: **nevező − számláló** ($8 - 3 = 5$), a nevező ugyanaz marad.`,
  },
  {
    type: 'figure',
    figure: (
      <FractionBars
        rows={[bar(8, 3)]}
        braces={[
          { row: 0, from: 0, to: 3, text: { n: 3, d: 8 }, side: 'top' },
          { row: 0, from: 3, to: 8, text: { n: 5, d: 8 }, side: 'bottom' },
        ]}
      />
    ),
    caption: 'A színes és a nem színes rész együtt kiadja az egészet: $\\frac{3}{8}$ és $\\frac{5}{8}$ együtt $\\frac{8}{8}$.',
  },

  // ── 3. Egységtörtek ────────────────────────────────────────
  { type: 'section', title: 'Minél több részre osztunk, annál kisebb egy rész' },
  {
    type: 'definition',
    term: 'Egységtört',
    body: `Olyan tört, amelynek a számlálója **1**: $\\frac{1}{2}$, $\\frac{1}{3}$, $\\frac{1}{4}$, $\\frac{1}{10}$… Egy egységtört **egyetlen** részt jelent: az egész fele, harmada, negyede, tizede.`,
  },
  {
    type: 'text',
    body: `Ha ugyanazt a csokit 2 gyerek osztja el, mindenki a felét kapja. Ha 3 gyerek, mindenki csak a harmadát, ha 4, csak a negyedét. **Minél többen osztoznak, annál kevesebb jut egy főre.** Ugyanígy: minél több egyenlő részre vágjuk az egészet, annál kisebb lesz egy rész.`,
  },
  {
    type: 'figure',
    figure: (
      <FractionBars
        rows={[
          bar(2, 1, { label: { n: 1, d: 2 } }),
          bar(3, 1, { label: { n: 1, d: 3 } }),
          bar(4, 1, { label: { n: 1, d: 4 } }),
          bar(5, 1, { label: { n: 1, d: 5 } }),
          bar(6, 1, { label: { n: 1, d: 6 } }),
        ]}
        rowHeight={28}
      />
    ),
    caption: 'Ugyanaz a szalag, egyre több részre osztva. A színes rész egyre kisebb.',
  },
  {
    type: 'rule',
    title: 'Egységtörtek sorrendje',
    body: `Ugyanakkora egész esetén: **minél nagyobb a nevező, annál kisebb a rész.**

$$
\\frac{1}{2} > \\frac{1}{3} > \\frac{1}{4} > \\frac{1}{5} > \\frac{1}{6}
$$

Tetszőleges törtek összehasonlításáról a **2.3** altéma szól.`,
  },
  {
    type: 'mistake',
    title: '„Az ötöd több, mint a harmad, mert az 5 nagyobb”',
    wrong: `„$\\frac{1}{5} > \\frac{1}{3}$, hiszen $5 > 3$.”`,
    why: `A nevező nem a rész nagyságát, hanem a részek **számát** mutatja. Ha 5 részre vágjuk az egészet, a részek kisebbek, mint ha csak 3 részre.`,
    right: `$\\frac{1}{3} > \\frac{1}{5}$: a harmad nagyobb rész, mint az ötöd.`,
  },
  {
    type: 'text',
    body: `**Az egész nagysága is számít.** A „fél” nem mindig ugyanannyi: egy kis pizza fele kevesebb lehet, mint egy nagy pizza negyede. Két törtrészt csak akkor hasonlíthatunk össze a törtek alapján, ha **ugyanarra az egészre** vonatkoznak.`,
  },
  {
    type: 'figure',
    figure: (
      <SizedPies
        items={[
          { r: 30, parts: 2, filled: 1, label: 'kis pizza fele' },
          { r: 52, parts: 4, filled: 1, label: 'nagy pizza negyede' },
        ]}
      />
    ),
    caption: 'Bár $\\frac{1}{2} > \\frac{1}{4}$, itt a nagy pizza negyede a nagyobb falat, mert a két egész nem egyforma.',
  },

  // ── 4. Egy egész, több egész (4. osztály) ──────────────────
  { type: 'section', title: 'Egy egész és több egész', levels: NEGYEDIK },
  {
    type: 'rule',
    title: 'Az egész is felírható törtként',
    levels: NEGYEDIK,
    body: `Ha **minden** részt megkapunk, megvan az egész:

$$
\\frac{2}{2} = 1, \\quad \\frac{4}{4} = 1, \\quad \\frac{10}{10} = 1
$$

Ha a számláló és a nevező **egyenlő**, a tört éppen **egy egészet** jelent.`,
  },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `Sokszor egy egésznél több van: **másfél** pizza, **két és fél** liter, **másfél** óra. A „másfél” azt jelenti: **egy egész és még egy fél**. Ha minden pizzát félbevágunk, a másfél pizza **3 fél** pizza.`,
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: <FractionPies r={42} pies={[{ parts: 2, filled: 2, label: '1 egész' }, { parts: 2, filled: 1, label: '1 fél' }]} />,
    caption: 'Másfél pizza: egy egész és még egy fél. Félpizzákban számolva 3 fél.',
  },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `*Szemléltetés:* **másfél óra** = 1 óra és fél óra = 60 perc + 30 perc = 90 perc. **Két és fél** kiló = 2 kiló és még fél kiló.`,
  },

  // ── 4. Áltört és vegyes szám (6. és 8. osztály) ────────────
  { type: 'section', title: 'Áltört és vegyes szám', levels: FELSO },
  {
    type: 'rule',
    title: 'Az egész számok is felírhatók törtként',
    levels: FELSO,
    body: `Ha a számláló és a nevező egyenlő, a tört értéke 1: $\\frac{4}{4} = \\frac{7}{7} = 1$. Ugyanígy **minden egész szám** felírható törtként, sokféleképpen:

$$
5 = \\frac{5}{1} = \\frac{10}{2} = \\frac{15}{3} = \\frac{20}{4}
$$

*Miért?* 5 egész pizzát félbevágva 10 fél pizza lesz, harmadokra vágva 15 harmad.`,
  },
  {
    type: 'definition',
    term: 'Valódi tört, áltört, vegyes szám',
    levels: FELSO,
    body: `- **Valódi tört:** a számláló kisebb a nevezőnél, az értéke 1-nél kisebb (pl. $\\frac{5}{7}$).
- **Áltört:** a számláló legalább akkora, mint a nevező, az értéke legalább 1 (pl. $\\frac{7}{3}$, $\\frac{6}{6}$).
- **Vegyes szám:** egész szám és valódi tört együtt: $2\\frac{1}{3}$ = „két egész egyharmad”, és azt jelenti: $2 + \\frac{1}{3}$.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <FractionPies r={40} pies={[{ parts: 3, filled: 3 }, { parts: 3, filled: 3 }, { parts: 3, filled: 1 }]} />,
    caption: 'Hét harmad: két teljes kör és még egy harmad, vagyis $\\frac{7}{3} = 2\\frac{1}{3}$.',
  },
  {
    type: 'rule',
    title: 'Átírás mindkét irányba',
    levels: FELSO,
    body: `**Áltörtből vegyes szám:** a számlálót **maradékosan** elosztjuk a nevezővel. A hányados az egészek száma, a maradék az új számláló, a nevező marad.

$$
\\frac{17}{5}: \\quad 17 : 5 = 3, \\text{ maradék } 2 \\quad \\Rightarrow \\quad \\frac{17}{5} = 3\\frac{2}{5}
$$

**Vegyes számból áltört:** az egészeket átváltjuk a nevezőnek megfelelő részekre, és hozzáadjuk a számlálót.

$$
2\\frac{3}{4} = \\frac{2 \\cdot 4 + 3}{4} = \\frac{11}{4}
$$

*Miért?* 2 egészben $2 \\cdot 4 = 8$ negyed van, ehhez jön még 3 negyed: összesen 11 negyed.`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `**Mikor melyik alak kényelmes?**
- A **vegyes szám** a nagyságot mutatja: $3\\frac{2}{5}$-ről rögtön látszik, hogy 3 és 4 közé esik. Hétköznapi mennyiségeknél (másfél liter, $2\\frac{1}{2}$ óra) ez a természetes.
- Az **áltört** a számoláshoz jobb, főleg **szorzásnál és osztásnál** (lásd a 2.5-öt): ott a vegyes számot mindig áltörtté alakítjuk.
- Ha a feladat nem kér mást, a végeredményt általában bármelyik alakban megadhatod, de a vegyes szám többnyire szemléletesebb.`,
  },
  {
    type: 'mistake',
    title: 'A vegyes szám nem szorzat',
    levels: FELSO,
    wrong: `„$2\\frac{3}{4}$ azt jelenti, hogy $2 \\cdot \\frac{3}{4}$, vagyis $\\frac{6}{4}$.”`,
    why: `A vegyes számban az egész és a tört között **összeadás** van elrejtve, nem szorzás.`,
    right: `$2\\frac{3}{4} = 2 + \\frac{3}{4} = \\frac{11}{4}$. Számolás közben ezért érdemes a vegyes számot áltörtté alakítani, vagy kiírni a $+$ jelet.`,
  },

  // ── 5. Egy csoport törtrésze ───────────────────────────────
  { type: 'section', title: 'Egy csoport törtrésze' },
  {
    type: 'text',
    body: `Az egész nem mindig egy darab tárgy. Lehet egy **csoport** is: 12 golyó, 28 tanuló, 20 matrica. Ilyenkor a csoportot osztjuk **egyenlő kisebb csoportokra**: a **nevező** megmondja, hány csoportot képezünk, a **számláló** pedig azt, hány csoportot veszünk.`,
  },
  {
    type: 'figure',
    figure: <DotGroups groups={4} per={3} perCols={3} tones={['on']} />,
    caption: '12 golyó 4 egyenlő csoportban, mindegyikben 3 golyó. Egy csoport a 12 golyó **negyede**: 3 golyó.',
  },
  {
    type: 'figure',
    figure: <DotGroups groups={4} per={3} perCols={3} tones={['on', 'on', 'on']} />,
    caption: 'A 12 golyó **háromnegyede**: 3 csoport a 4-ből, vagyis 9 golyó.',
  },
  {
    type: 'rule',
    title: 'Csoport törtrésze képpel',
    body: `1. Oszd a csoportot **annyi egyenlő** kisebb csoportra, amennyi a **nevező**.
2. Vegyél ki **annyi** kisebb csoportot, amennyi a **számláló**.
3. Számold meg, hány elem van bennük.

Hogy ezt hogyan lehet rajz nélkül, gyorsan kiszámolni (és visszafelé: a részből az egészet), azt a **2.6** altéma tanítja.`,
  },
  {
    type: 'text',
    body: `Ugyanaz a golyó többféle csoportosításban is szerepelhet. A 12 golyót **3** csoportra osztva egy csoport a harmada (4 golyó), **6** csoportra osztva a hatoda (2 golyó). A tört mindig attól függ, **hány egyenlő részre** osztottuk az egészet.`,
  },

  // ── 6. A tört mint osztás ──────────────────────────────────
  { type: 'section', title: 'A tört mint osztás', levels: FELSO },
  {
    type: 'text',
    levels: FELSO,
    body: `Hogyan osszunk el igazságosan **3 egyforma pizzát 4 gyerek** között? Egész pizza senkinek sem jut. Vágjuk mindegyik pizzát **negyedekre**, és minden gyerek minden pizzából kapjon egy szeletet!`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <SharingPies pizzas={3} kids={4} />,
    caption: 'A, B, C és D mindhárom pizzából egy-egy negyedet kap, vagyis fejenként $\\frac{3}{4}$ pizzát. Tehát $3 : 4 = \\frac{3}{4}$.',
  },
  {
    type: 'rule',
    title: 'A törtvonal osztásjel',
    levels: FELSO,
    body: `$$
\\frac{a}{b} = a : b
$$

*Szemléltetés:* $\\frac{3}{4} = 3 : 4$; $\\;7 : 2 = \\frac{7}{2} = 3\\frac{1}{2}$; $\\;\\frac{12}{3} = 12 : 3 = 4$.

Ezért alakítható minden tört **osztással** tizedes törtté ($3 : 4 = 0{,}75$, lásd a 2.8-at), és ezért lesz egy tört **egész szám**, ha a számláló osztható a nevezővel.`,
  },
  {
    type: 'definition',
    term: 'A tört mint hányados',
    levels: NYOLCADIK,
    body: `Az $\\frac{a}{b}$ tört (ahol $a$ és $b$ egész számok, $b \\neq 0$) az a szám, amelyet $b$-vel megszorozva $a$-t kapunk:

$$
b \\cdot \\frac{a}{b} = a
$$

Így a tört két szám **arányát** is kifejezi: ha egy osztályban 12 lány és 16 fiú van, a lányok és a fiúk számának aránya $\\frac{12}{16}$, vagyis a lányok száma a fiúkénak $\\frac{12}{16}$ része (egyszerűsítve $\\frac{3}{4}$, lásd a 2.2-t).`,
  },
  {
    type: 'rule',
    title: 'Miért nem lehet a nevező 0?',
    levels: NYOLCADIK,
    body: `Ha $\\frac{5}{0}$ jelentene valamilyen $x$ számot, akkor $0 \\cdot x = 5$ lenne. De bármit szorzunk 0-val, 0-t kapunk, tehát **nincs ilyen szám**. A $\\frac{0}{0}$ sem jó: ott **bármely** szám megfelelne, így nem lenne egyértelmű az értéke.

Ezért: a nevező **soha nem lehet 0**. A számláló viszont lehet: $\\frac{0}{5} = 0 : 5 = 0$.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Emeletes tört.** Ha a számláló vagy a nevező maga is tört, **emeletes törtet** kapunk. A fő törtvonal ilyenkor is osztást jelent:

$$
\\frac{\\;\\frac{3}{4}\\;}{\\frac{1}{2}} = \\frac{3}{4} : \\frac{1}{2}
$$

Jelentése: **hányszor van meg** az $\\frac{1}{2}$ a $\\frac{3}{4}$-ben? A rajzon látszik: egyszer teljesen, és a maradék negyed még éppen a fél fele, tehát $1\\frac{1}{2}$-szer. (A számolás szabályát a 2.5 tanítja.) Figyelj, **melyik a fő törtvonal**: azt hosszabbra és a középvonal magasságába írjuk.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <FractionBars
        rows={[
          bar(4, 3, { label: { n: 3, d: 4 } }),
          { parts: 4, tones: ['on2', 'on2', 'on', 'off'] },
        ]}
        braces={[
          { row: 1, from: 0, to: 2, text: { n: 1, d: 2 }, side: 'bottom' },
          { row: 1, from: 2, to: 3, text: 'a fél fele', side: 'bottom' },
        ]}
      />
    ),
    caption: 'A $\\frac{3}{4}$-ben az $\\frac{1}{2}$ egyszer van meg teljesen, és a maradék negyed éppen a fél fele: összesen $1\\frac{1}{2}$-szer.',
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Mikor egész szám egy tört?** Ha a számláló osztható a nevezővel. Például a $\\frac{24}{n}$ tört (ahol $n$ pozitív egész) pontosan akkor egész, ha $n$ **osztója** a 24-nek: $n \\in \\{1, 2, 3, 4, 6, 8, 12, 24\\}$. Az osztók megkereséséről a **3. témakör** (Számelmélet) szól.`,
  },

  // ── 7. Számegyenes ─────────────────────────────────────────
  { type: 'section', title: 'A tört a számegyenesen', levels: FELSO },
  {
    type: 'text',
    levels: FELSO,
    body: `A tört nemcsak „szelet”, hanem **szám** is, így helye van a számegyenesen. A számegyenes 0 és 1 közötti szakasza (az **egységszakasz**) játssza az egész szerepét, olyan, mint egy hosszú szalag.`,
  },
  {
    type: 'rule',
    title: 'Tört a számegyenesen',
    levels: FELSO,
    body: `Az $\\frac{a}{b}$ helye:
1. Az egységszakaszt (0-tól 1-ig) osszuk **$b$ egyenlő közre** (a nevező szerint).
2. A 0-tól lépjünk **$a$ ilyen közt** jobbra (a számláló szerint).

Ugyanez a beosztás folytatódik 1 után is, így az áltörtek 1-től jobbra esnek.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <FractionNumberLine
        from={0}
        to={2}
        ticks={4}
        marks={[
          { value: 0.75, label: { n: 3, d: 4 } },
          { value: 1.25, label: { n: 5, d: 4 } },
          { value: 1.25, label: { n: 1, d: 4, whole: 1 }, below: true },
        ]}
      />
    ),
    caption: 'Negyedes beosztás: $\\frac{3}{4}$ három lépésre van a 0-tól; $\\frac{5}{4} = 1\\frac{1}{4}$ öt lépésre, vagyis 1 után még egy lépésre.',
  },
  {
    type: 'text',
    levels: FELSO,
    body: `- A **valódi törtek** 0 és 1 közé esnek.
- Az **áltörtek** 1-nél vagy attól jobbra vannak.
- A **vegyes szám** egész része megmondja, melyik két egész közé esik a szám: $2\\frac{2}{5}$ a 2 és a 3 között van.

**Leolvasásnál** mindig a **közöket** számold, ne a vonalakat! Ha 0 és 1 között 4 beosztásvonal van, akkor az egység **5** közre van osztva, ötödökre.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Negatív törtek.** A $-\\frac{3}{4}$ a $\\frac{3}{4}$ tükörképe a 0-ra: ugyanolyan messze van a 0-tól, csak balra. A $-1\\frac{1}{2}$ jelentése $-\\left(1 + \\frac{1}{2}\\right)$, ezért $-1$ és $-2$ között, pontosan félúton van. (A negatív törtekkel végzett műveleteket a 2.9 tárgyalja.)`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <FractionNumberLine
        from={-2}
        to={1}
        ticks={4}
        marks={[
          { value: -1.5, label: { n: 1, d: 2, whole: 1, neg: true } },
          { value: -0.75, label: { n: 3, d: 4, neg: true } },
          { value: 0.75, label: { n: 3, d: 4 } },
        ]}
      />
    ),
    caption: '$-\\frac{3}{4}$ és $\\frac{3}{4}$ egyforma messze van a 0-tól. $-1\\frac{1}{2}$ a $-2$ és a $-1$ között félúton van.',
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Törtek két szám között.** Hány hatod alakú ($\\frac{n}{6}$) tört esik **1 és 2 közé**? Hatodokban $1 = \\frac{6}{6}$ és $2 = \\frac{12}{6}$, tehát a köztük lévők: $\\frac{7}{6}, \\frac{8}{6}, \\frac{9}{6}, \\frac{10}{6}, \\frac{11}{6}$, vagyis **5** darab. Ha finomabb beosztást veszünk (tizenkettedek, huszonnegyedek…), egyre több tört fér be: két különböző tört között **mindig van újabb tört**.`,
  },

  // ── 8. Az egész visszaépítése ──────────────────────────────
  { type: 'section', title: 'Az egész visszaépítése a részből', levels: FELSO },
  {
    type: 'text',
    levels: FELSO,
    body: `Eddig az egészből indultunk, és a részt kerestük. Fordítva is lehet: ha ismerjük a **részt**, és tudjuk, hogy az az egész hányad része, akkor meg tudjuk rajzolni az **egészet**.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <FractionBars
        labelWidth={70}
        rows={[
          { parts: 3, span: 0.75, tones: ['on', 'on', 'on'], label: 'a rész' },
          { parts: 4, tones: ['on', 'on', 'on', 'ghost'], texts: ['1/4', '1/4', '1/4', '?'], label: 'az egész' },
        ]}
        braces={[
          { row: 0, from: 0, to: 3, text: { n: 3, d: 4 }, side: 'top' },
          { row: 1, from: 0, to: 4, text: { n: 4, d: 4 }, side: 'bottom' },
        ]}
      />
    ),
    caption: 'A felső szalag az egész $\\frac{3}{4}$ része. Három egyenlő részre osztva egy rész $\\frac{1}{4}$; még egy ilyet hozzárajzolva megkapjuk a $\\frac{4}{4}$-et, az egészet.',
  },
  {
    type: 'rule',
    title: 'A részből az egész',
    levels: FELSO,
    body: `Ha a rajz az egész $\\frac{a}{b}$ része:
1. Oszd a rajzot **$a$ egyenlő részre** (a számláló szerint): így megkapod az $\\frac{1}{b}$ részt.
2. Rakj egymás mellé **$b$ ilyen részt** (a nevező szerint): ez az egész.

Ha a rajz **áltört** része az egésznek (pl. $\\frac{5}{4}$-e), akkor az egész **kisebb** a rajznál: 5 részre osztod, és csak 4-et tartasz meg. Ugyanez számokkal a **2.6** altéma témája.`,
  },

  // ── 9. Melyik kép, melyik alak? ────────────────────────────
  { type: 'section', title: 'Melyik képet, melyik alakot válasszam?' },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `| Ha… | akkor… |
|---|---|
| egy alakzat egyforma részekre van osztva | számold meg az **összes** részt (nevező) és a **színeseket** (számláló) |
| a részek nem egyformák | előbb oszd **tovább** egyforma részekre, vagy mondd ki: ez nem tört |
| az egész egy csoport (golyók, gyerekek) | oszd **egyenlő csoportokra** |
| azt kérdezik, mennyi hiányzik az egészhez | az egész **annyi rész, amennyi a nevező** |
| másfél, két és fél… | **egészek és még egy fél** |`,
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `| Ha… | akkor… |
|---|---|
| képről kell leolvasni | **egyenlők a részek?** nevező = összes rész, számláló = jelölt rész |
| elosztunk valamit (pizza, pénz, szalag) | **tört = osztás**: $a$ dolog $b$ részre: $\\frac{a}{b}$ |
| a nagyságot kell látni, vagy hétköznapi mennyiség | **vegyes szám** |
| szorozni, osztani kell vele | **áltört** |
| hol van a szám? | **számegyenes**: nevezőnyi köz, számlálónyi lépés |
| a részt ismerjük, az egészet keressük | **visszaépítés**: számlálónyi részre osztás, nevezőnyi rész |`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `| Ha… | akkor… |
|---|---|
| képről kell leolvasni | **egyenlők a részek?** nevező = összes rész, számláló = jelölt rész |
| elosztás, arány | **tört = hányados**: $\\frac{a}{b} = a : b$, ahol $b \\neq 0$ |
| a nagyságot kell látni | **vegyes szám**; számoláshoz **áltört** |
| hol van a szám, mely törtek esnek két szám közé? | **számegyenes**, közös beosztással (pl. hatodokban) |
| negatív tört | tükrözés a 0-ra; $-1\\frac{1}{2} = -\\left(1 + \\frac{1}{2}\\right)$ |
| emeletes tört | a fő törtvonal **osztás** |
| egész-e a tört? | a számláló **osztható-e** a nevezővel |`,
  },

  // ── Összefoglaló, önellenőrzés ─────────────────────────────
  {
    type: 'summary',
    levels: NEGYEDIK,
    items: [
      `A tört az egész **egyenlő** részeiről szól. Nem egyforma részekből nem olvasható le tört.`,
      `**Nevező** (lent): hány egyenlő részre osztottuk az egészet. **Számláló** (fent): hány részt veszünk.`,
      `Az egész annyi rész, amennyi a nevező: $\\frac{4}{4} = 1$. A hiányzó rész: $\\frac{3}{8}$ mellé még $\\frac{5}{8}$ kell.`,
      `Minél több részre osztunk, annál kisebb egy rész: $\\frac{1}{2} > \\frac{1}{3} > \\frac{1}{4}$.`,
      `Egy csoport törtrészéhez oszd a csoportot **egyenlő kisebb csoportokra**.`,
      `**Másfél** = egy egész és még egy fél.`,
    ],
  },
  {
    type: 'summary',
    levels: HATODIK,
    items: [...SUMMARY_FELSO, `**Részből az egész:** számlálónyi részre osztod a rajzot, és nevezőnyi ilyen részt raksz össze.`],
  },
  {
    type: 'summary',
    levels: NYOLCADIK,
    items: [
      ...SUMMARY_FELSO,
      `A nevező **nem lehet 0**; az emeletes tört fő törtvonala is osztás.`,
      `$-1\\frac{1}{2} = -\\left(1 + \\frac{1}{2}\\right)$: a negatív tört a pozitív tükörképe a 0-ra.`,
    ],
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy kört 5 részre vágtunk, de az egyik szelet nagyobb a többinél. Lehet-e egy szelet a kör $\\frac{1}{5}$ része?`,
        options: ['Igen, mert 5 szelet van', 'Nem, mert a szeletek nem egyenlők'],
        correct: 1,
        feedback: `Ötödről csak akkor beszélhetünk, ha az 5 rész **egyenlő**.`,
      },
      {
        question: `Mit mutat a tört **nevezője**?`,
        options: ['Hány részt vettünk', 'Hány egyenlő részre osztottuk az egészet', 'Hány rész maradt'],
        correct: 1,
        feedback: `A nevező **megnevezi** a részt (ötöd, hatod…), vagyis megmondja, hány egyenlő részre osztottuk az egészet. Azt, hogy hány részt vettünk, a számláló mutatja.`,
      },
      {
        question: `Ugyanabból a tortából melyik szelet nagyobb: a $\\frac{1}{6}$ vagy az $\\frac{1}{4}$?`,
        options: ['$\\frac{1}{6}$', '$\\frac{1}{4}$', 'Egyformák'],
        correct: 1,
        feedback: `Négy részre vágva nagyobbak a szeletek, mint hat részre vágva: $\\frac{1}{4} > \\frac{1}{6}$.`,
      },
      {
        question: `A pizza $\\frac{5}{8}$ része elfogyott. Hányad része maradt meg?`,
        levels: NEGYEDIK,
        options: ['$\\frac{3}{8}$', '$\\frac{5}{8}$', '$\\frac{3}{5}$'],
        correct: 0,
        feedback: `Az egész pizza $\\frac{8}{8}$. Ebből $\\frac{5}{8}$ elfogyott, maradt $\\frac{3}{8}$.`,
      },
      {
        question: `Melyik áltört egyenlő a $3\\frac{2}{5}$ vegyes számmal?`,
        levels: HATODIK,
        options: ['$\\frac{17}{5}$', '$\\frac{6}{5}$', '$\\frac{32}{5}$'],
        correct: 0,
        feedback: `3 egészben $3 \\cdot 5 = 15$ ötöd van, plusz 2 ötöd: $\\frac{17}{5}$.`,
      },
      {
        question: `Hová esik a $\\frac{7}{4}$ a számegyenesen?`,
        levels: FELSO,
        options: ['0 és 1 közé', '1 és 2 közé', '2 és 3 közé'],
        correct: 1,
        feedback: `$\\frac{7}{4} = 1\\frac{3}{4}$, tehát 1 és 2 közé esik.`,
      },
      {
        question: `Miért nem lehet egy tört nevezője 0?`,
        levels: NYOLCADIK,
        options: ['Mert nincs olyan szám, amelyet 0-val szorozva például 5-öt kapnánk', 'Mert a 0 nem pozitív szám'],
        correct: 0,
        feedback: `$\\frac{5}{0} = x$ azt jelentené, hogy $0 \\cdot x = 5$, de ilyen $x$ nincs. (Negatív nevező viszont lehet, pl. $\\frac{3}{-4}$.)`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Lépésenként megoldott példák az egyszerűtől a felvételi szintig: törtek leolvasása ábráról, vegyes számok, számegyenes, tipikus hibák és pontozott felvételi feladatok.`,
  },
];
