import type { ExamType, LessonBlock } from '../../../types';
import {
  AgeShiftTimeline,
  ConsecutiveNumbersDiagram,
  ModelingPipelineFlow,
  RemainderEquationBar,
  TapeToEquationDiagram,
} from './figures';

// Szintek (ez az altéma a 6. és a 8. osztályos felvételin szerepel)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_HATODIK = [
  `**Az 5 lépéses menetrend:** 1. Ismeretlen választása ($x$) → 2. A többi mennyiség felírása $x$-szel → 3. Egyenlet felírása → 4. Megoldás ($x$ és a **kérdezett** érték kiszámítása!) → 5. **Ellenőrzés az eredeti szöveg alapján.**`,
  `**Híd a szakaszos ábrától (1.6):** egy szakasz jelenti az $x$-et; a „kétszer annyi és még $6$” pontosan $2x + 6$.`,
  `**Egymást követő számok:** három egymást követő egész szám jelölése $n$, $n+1$, $n+2$ (összegük $3n + 3$).`,
  `**Életkoros feladatok:** $k$ év múlva **mindenki** életkorához hozzáadódik $k$ év ($x + k$ és $3x + k$); a korkülönbség viszont sosem változik.`,
  `**Ne állj meg az $x$-nél!** Mindig olvasd el újra a kérdést: az $x$-et kérdezik, a másik személyt, vagy az összeset?`,
];

const SUMMARY_NYOLCADIK = [
  ...SUMMARY_HATODIK,
  `**Páros és páratlan egymást követő számok:** mindkettő $2$-esével lépked ($n, n+2, n+4$); a végén mindig ellenőrizd, hogy az eredmény tényleg páros/páratlan egész-e!`,
  `**Kétjegyű szám egy ismeretlennel:** ha a számjegyek $a$ és $b$, a szám értéke **$10a + b$** (felcserélve $10b + a$). Ha a számjegyek összege $S$, a másik jegy $S - x$.`,
  `**Törtrészek és a maradék (2.6 egyenletben):** nagyon más az *„egész $\\frac{1}{4}$-e”* ($\\frac{1}{4}x$) és a *„maradék $\\frac{1}{4}$-e”* ($\\frac{1}{4} \\cdot (x - \\dots)$)! A törtek eltüntetéséhez szorozz a közös nevezővel.`,
  `**Geometria egyenlettel:** téglalap kerülete $K = 2(a + b)$ (a félkerület $a + b = \\frac{K}{2}$!), háromszög belső szögeinek összege $180^\\circ$.`,
  `**7 pontos felvételi (10. feladat):** írd le szövegesen a jelölést (mértékegységgel!), az egyenletet, a rendezett lépéseket, a választ a kérdésre és az ellenőrzést.`,
];

/**
 * 4.7 Szöveges feladatok egyenlettel – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői pontosan idézik – módosításkor ott is igazítsd!
 */
export const szovegesEgyenlettelTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: HATODIK,
    body: `Az **1.6** altémában szakaszos ábrákkal és visszafelé következtetéssel, a **4.6**-ban pedig logikai következtetéssel oldottunk meg szöveges feladatokat. Amikor azonban egy feladatban már többszörösök, hozzáadások és összefüggések keverednek, a **4.4-ben** tanult **elsőfokú egyenlet** sokkal gyorsabb és biztosabb út: a szöveget lefordítjuk a matematika nyelvére, és gépies pontossággal megoldjuk.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos központi írásbeli **10. feladata** szinte minden évben egy **7 pontos, kifejtős szöveges feladat**, amelynél a felszólítás így szól: *„Írd le a számolás menetét!”*. Itt már nem elég a jó végeredmény kitalálása — pontot adnak a világos **jelölésre**, a helyes **egyenletre**, a hibátlan **megoldásra** és a **szöveges válaszra**. Ebben a leckében összekapcsoljuk az **1.6** szövegmodellezését, a **2.6** törtrészeit és a **4.4** egyenleteit.`,
  },

  // ── 1. Az egyenletes modellezés 5 lépése ───────────────────
  { type: 'section', title: 'Az egyenletes modellezés 5 lépése' },
  {
    type: 'definition',
    term: 'Szöveges feladat modellezése egyenlettel',
    body: `Az egyenletes megoldás lényege, hogy a szövegben szereplő **ismeretlen mennyiségek közül egyet betűvel ($x$-szel) jelölünk**, a többit kifejezzük $x$ segítségével, majd a még fel nem használt összefüggésből felírunk egy egyenlőséget.`,
  },
  {
    type: 'figure',
    figure: <ModelingPipelineFlow />,
    caption: 'Az 5 biztos lépés: jelölés → kifejezések → egyenlet → megoldás → ellenőrzés az eredeti szöveg alapján.',
  },
  {
    type: 'rule',
    title: 'Hogyan válaszd ki az x ismeretlent?',
    body: `Bármelyik mennyiséget választhatod $x$-nek, de két aranyszabály rengeteg törtszámolástól megkímél:
1. **A legkisebbet vagy az alapot válaszd $x$-nek!** Ha „Anna pénze háromszorosa Petiének”, akkor legyen **Peti pénze $x$**, így Anna pénze $3x$ (nem kell $\\frac{x}{3}$-mal számolnod!).
2. **Vagy azt válaszd $x$-nek, amire a kérdés rákérdez**, különösen ha több dolog is hozzá van kötve.
3. **Mindig írd ki a mértékegységet is!** Például: *„Legyen a kisebbik szám $x$”* vagy *„Legyen Peti életkora most $x$ év”*.`,
  },
  {
    type: 'text',
    body: `**Híd az 1.6-os szakaszos ábrától az egyenletig:** amit korábban egy egyforma hosszúságú téglalappal (szakasszal) rajzoltunk le, az az egyenletben pontosan az **$x$**. A két módszer valójában ugyanazt a gondolatot írja le kétféle jelöléssel:`,
  },
  {
    type: 'figure',
    figure: <TapeToEquationDiagram />,
    caption: 'Peti megtakarítása $x$, Annáé ennek a kétszeresénél $6$-tal több ($2x + 6$), együtt $42$: egyenletük $x + 2x + 6 = 42$.',
  },
  {
    type: 'text',
    body: `**Szótár a szöveg lefordításához** (ügyelj a sorrendre kivonásnál és osztásnál!):

| Magyar kifejezés a szövegben | Matematikai alak | Mire vigyázz? |
|---|---|---|
| $a$-nál $5$-tel több | $a + 5$ | összeadás sorrendje felcserélhető |
| $a$-nál $5$-tel kevesebb | $a - 5$ | **nem** $5 - a$! |
| $a$ háromszorosa | $3a$ | szorzásjelet elhagyhatjuk |
| $a$ kétszeresénél $4$-gyel több | $2a + 4$ | előbb a szorzás, utána a $+4$ |
| $a$-hoz hozzáadott $4$ kétszerese | $2(a + 4)$ | itt kötelező a zárójel! |
| $a$ harmadrésze (harmada) | $\\frac{a}{3}$ | osztás $3$-mal |
| $a$ és $b$ különbsége ($a > b$) | $a - b$ | a nagyobból vonjuk ki a kisebbet |`,
  },
  {
    type: 'tip',
    title: 'Miért az eredeti szövegbe ellenőrizz vissza?',
    body: `Ha elrontottad az egyenlet felírását (például $x - 5$ helyett $5 - x$-et írtál), akkor a saját hibás egyenletedbe visszahelyettesítve *teljesülni fog* az egyenlőség, mégis rossz lesz a megoldás! Ezért **az 5. lépésben mindig a feladat magyar szövegét olvasd végig a kapott számokkal**, és nézd meg, minden mondat igaz-e rájuk.`,
  },

  // ── 2. Összeg, különbség, többszörös és egymást követő számok ──
  { type: 'section', title: 'Összeg, különbség, többszörös és egymást követő számok' },
  {
    type: 'rule',
    title: 'Két vagy három mennyiség kapcsolata egy ismeretlennel',
    body: `- **Adott az összeg ($S$):** ha két szám összege $50$, és az egyik $x$, akkor a másik **$50 - x$**.
- **Adott a különbség ($d$):** ha az egyik szám $7$-tel nagyobb a másiknál, a kisebb $x$, a nagyobb **$x + 7$**.
- **Adott a többszörös és eltérés:** ha a második dobozban $3$-szor annyi golyó van, mint az elsőben, és még $4$, akkor az elsőben $x$, a másodikban **$3x + 4$** golyó van.
- **Átpakolásos feladat:** ha az $A$ polcról $6$ könyvet átteszünk a $B$ polcra, akkor $A$-n $6$-tal **kevesebb** ($A - 6$), $B$-n pedig $6$-tal **több** ($B + 6$) lesz — a különbségük egyszerre $12$-vel változik!`,
  },
  {
    type: 'rule',
    title: 'Egymást követő egész számok',
    body: `Ha a feladat **egymást követő egész számokról** beszél, akkor minden szám pontosan $1$-gyel nagyobb az előzőnél:
- **Két egymást követő egész szám:** $n$ és $n + 1$.
- **Három egymást követő egész szám:** $n$, $n + 1$ és $n + 2$ (összegük $3n + 3$).
- **Négy egymást követő egész szám:** $n$, $n + 1$, $n + 2$, $n + 3$ (összegük $4n + 6$).

*Tipp:* három szám esetén néha a középsőt is érdemes $k$-nak választani ($k - 1$, $k$, $k + 1$), mert ekkor a $-1$ és $+1$ kiesik, az összeg egyszerűen $3k$ lesz!`,
  },
  {
    type: 'figure',
    figure: <ConsecutiveNumbersDiagram labels={['n', 'n + 1', 'n + 2']} totalText="Összeg: 3n + 3 = 57 → n = 18" />,
    caption: 'Három egymást követő egész szám összege $57$: $n + (n + 1) + (n + 2) = 57 \\implies 3n + 3 = 57 \\implies n = 18$, a számok $18, 19, 20$.',
  },
  {
    type: 'mistake',
    title: 'Megáll az x kiszámításánál, és nem válaszol a kérdésre',
    wrong: `„Három egymást követő egész szám összege $57$. Melyik a **legnagyobb**?” — Diák megoldása: $3n + 3 = 57 \\implies n = 18$. Válasz: $18$.`,
    why: `Az $n = 18$ a **legkisebb** számot jelölte, a feladat viszont a **legnagyobbat** ($n + 2$) kérdezte!`,
    right: `A három szám $18, 19, 20$, tehát a legnagyobb szám a **$20$**.`,
  },

  // ── 3. Életkoros feladatok egyenlettel ──────────────────────
  { type: 'section', title: 'Életkoros feladatok egyenlettel' },
  {
    type: 'rule',
    title: 'Az életkoros feladatok két főszabálya',
    body: `1. **Mindenki ugyanannyit öregszik (vagy fiatalodik):** ha most egy fiú $x$ éves, az apja pedig $3x$ éves, akkor **$6$ év múlva** a fiú $x + 6$, az apja pedig $3x + 6$ éves lesz. ($4$ évvel ezelőtt pedig $x - 4$ és $3x - 4$.)
2. **A korkülönbség állandó:** két ember életkorának különbsége az idő múlásával sosem változik!

**Gyors ellenőrzés:** ha $x$-re negatív szám, vagy az apa korára kisebb szám jön ki, mint a fiúéra, biztosan elrontottad az egyenletet.`,
  },
  {
    type: 'figure',
    figure: <AgeShiftTimeline />,
    caption: 'Az idő eltolásakor mindkét személy életkorához ugyanazt a $+6$ évet kell hozzáadni!',
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**8. osztályos tipikus csavar:** a feladat nem a két életkor összegét adja meg a jövőben, hanem az **arányuk változását** — például: *„Most az apa $4$-szer annyi idős, mint a fia, $8$ év múlva már csak $2{,}5$-szer (vagy $3$-szor) annyi idős lesz.”* Ilyenkor a jövőbeli életkorokra írjuk fel az új egyenletet: például $4x + 8 = 2{,}5(x + 8)$ vagy $3x + 6 = 2(x + 6) + \\dots$, és **ne felejtsd el a zárójelet** a szorzáskor!`,
  },
  {
    type: 'mistake',
    title: 'Csak az egyik ember életkorához adja hozzá az éveket',
    wrong: `„Apa most $3x$, fia $x$ éves. $5$ év múlva az apa kétszer olyan idős lesz, mint a fia mostani... nem, mint a fia $5$ év múlva:” $3x + 5 = 2x$.`,
    why: `Öt év alatt **a fiú is** öregszik $5$ évet! A jobb oldalon a fiú $5$ év múlva mért korát ($x + 5$) kell $2$-vel megszorozni.`,
    right: `Helyesen: $3x + 5 = 2(x + 5)$, azaz $3x + 5 = 2x + 10 \\implies x = 5$. (Fiú most $5$, apa $15$; $5$ év múlva $10$ és $20$, valóban kétszerese!)`,
  },

  // ── 4. Páros, páratlan és kétjegyű számok (8. osztály) ──────
  { type: 'section', title: 'Páros, páratlan és kétjegyű számok', levels: NYOLCADIK },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Egymást követő páros vagy páratlan számok',
    body: `Mind a páros számok ($2, 4, 6, 8, \\dots$), mind a páratlan számok ($1, 3, 5, 7, \\dots$) **$2$-esével nőnek**! Ezért a jelölésük ugyanaz:
- **Három egymást követő páros (vagy páratlan) szám:** $n$, $n + 2$, $n + 4$.

**Nagyon fontos ellenőrzés:** attól, hogy $n$-et írtál, az egyenlet még adhat páratlan megoldást akkor is, ha páros számokat kerestél! Ezért a végén ellenőrizni kell:
- ha **páros** számokat keresünk, az $n$-nek **páros egésznek** kell kijönnie;
- ha **páratlan** számokat keresünk, az $n$-nek **páratlan egésznek** kell kijönnie! (Ha pl. tört vagy rossz paritású szám jön ki, a feladatnak nincs megoldása.)`,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Kétjegyű szám felírása egy ismeretlennel: 10a + b',
    body: `Ha egy kétjegyű szám tízes számjegye $a$ ($1 \\le a \\le 9$), egyes számjegye $b$ ($0 \\le b \\le 9$), akkor a szám valódi értéke a helyiérték miatt:

$$
\\overline{ab} = 10a + b
$$

Ha a két számjegyet **felcseréljük**, az új szám értéke **$10b + a$**.

**Hogyan oldjuk meg egyetlen ismeretlennel ($x$-szel)?**
- Ha megadják a számjegyek összegét (pl. $a + b = 9$): legyen a tízes jegy $x$, ekkor az egyes jegy **$9 - x$**. Az eredeti szám $10x + (9 - x) = 9x + 9$, a felcserélt szám pedig $10(9 - x) + x = 90 - 9x$.
- Ha megadják a számjegyek különbségét (pl. az egyes jegy $3$-mal nagyobb a tízesnél): legyen a tízes jegy $x$, az egyes jegy **$x + 3$**, így a szám $10x + (x + 3) = 11x + 3$.`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'A kétjegyű számot szorzatként vagy összeadás nélkül írja fel',
    wrong: `„A tízes jegy $x$, az egyes jegy $x + 2$, tehát a szám $x + (x + 2)$ vagy $x(x + 2)$.”`,
    why: `A tízes helyiértéken álló $x$ értéke nem $x$, hanem **$10x$**! Például a $35$ nem $3 + 5 = 8$ és nem $3 \\cdot 5 = 15$, hanem $10 \\cdot 3 + 5 = 35$.`,
    right: `A kétjegyű szám értéke: $10x + (x + 2) = 11x + 2$.`,
  },

  // ── 5. Törtrészek és a maradék egyenletben (8. osztály) ─────
  { type: 'section', title: 'Törtrészek és a maradék egyenletben', levels: NYOLCADIK },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A **2.6** altémában törtrészekből következtettünk vissza az egészre. A 8. osztályos felvételin gyakran szerepel olyan feladat, ahol **több lépésben költünk el vagy teszünk meg egy mennyiséget**, ráadásul konstans összegek (pl. „és még $400\\text{ Ft}$-ot”) is keverednek a törtrészekkel. Ilyenkor az **egyenlet** a legtisztább eszköz.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <RemainderEquationBar />,
    caption: 'Példa: az út $\\frac{1}{3}$-a után $\\frac{2}{3}x$ marad; ennek a $\\frac{3}{4}$-e után még $6\\text{ km}$ van hátra.',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Az egész törtrésze vs. a maradék törtrésze',
    body: `Mindig figyeld, **minek** vesszük a törtrészét! Legyen a teljes mennyiség $x$:
- **Ha mindkét rész az egészre vonatkozik** (*„az út $\\frac{1}{3}$-át, majd az út $\\frac{1}{4}$-ét tette meg”*):
  $$\\frac{1}{3}x + \\frac{1}{4}x + \\text{maradék} = x$$
- **Ha a második rész a MARADÉKRA vonatkozik** (*„az út $\\frac{1}{3}$-át, majd a maradék $\\frac{3}{4}$-ét tette meg, és még $6\\text{ km}$ maradt”*):
  1. Első rész: $\\frac{1}{3}x$.
  2. Maradék az 1. rész után: $x - \\frac{1}{3}x = \\frac{2}{3}x$.
  3. Második rész (a maradék $\\frac{3}{4}$-e): $\\frac{3}{4} \\cdot \\frac{2}{3}x = \\frac{1}{2}x$.
  4. Egyenlet a teljes útra: $\\frac{1}{3}x + \\frac{1}{2}x + 6 = x$.
  5. Szorozzunk a közös nevezővel ($6$-tal): $2x + 3x + 36 = 6x \\implies 5x + 36 = 6x \\implies x = 36\\text{ km}$.`,
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Gyors ellenőrző séma a maradékos feladatokhoz',
    body: `Ha egyenletben dolgozol a maradékkal, két azonosan helyes egyenletet is felírhatsz:
- **Részek összege = Egész:** $(\\text{1. rész}) + (\\text{2. rész}) + (\\text{végső maradék}) = x$.
- **Ami megmaradt = Végső maradék:** ha a maradékból elvetted a $\\frac{3}{4}$-ét, akkor a maradéknak pontosan az **$\\frac{1}{4}$-e** maradt meg: $\\frac{1}{4} \\cdot \\left(\\frac{2}{3}x\\right) = 6 \\implies \\frac{1}{6}x = 6 \\implies x = 36$. Mindkettő ugyanoda vezet!`,
  },

  // ── 6. Geometriai feladatok és a 7 pontos leírás (8. osztály) ──
  { type: 'section', title: 'Geometriai feladatok és a 7 pontos leírás', levels: NYOLCADIK },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Gyakori geometriai kapcsolatok az egyenletben',
    body: `- **Téglalap kerülete:** ha az oldalak $a$ és $b$, akkor $K = 2(a + b)$, vagyis két szomszédos oldal összege a **félkerület**: $a + b = \\frac{K}{2}$! (Nagyon gyakori hiba, hogy a $2$-es szorzót elfelejtik.)
- **Háromszög szögei:** a három belső szög összege mindig **$180^\\circ$** ($\\alpha + \\beta + \\gamma = 180^\\circ$).
- **Egyenlő szárú háromszög:** az alapon fekvő két szög egyenlő, és a két szár hossza is egyenlő ($a + 2b = K$).`,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Így szerezd meg mind a 7 pontot a 10. feladatnál!',
    body: `A központi felvételi javítási útmutatója az *„Írd le a számolás menetét!”* feladatoknál ezekre ad részpontokat:
1. **Jelölés ($1$ pont):** írd le magyar mondattal és mértékegységgel, mit jelöl $x$, és fejezd ki $x$-szel a többi adatot is (vagy készíts tiszta táblázatot).
2. **Egyenlet felírása ($1$–$2$ pont):** a szöveg utolsó feltételéből írd fel az egyenletet (egyértelműen látszódjon, honnan jött).
3. **Az egyenlet megoldása ($2$ pont):** látszódjanak a rendezési lépések (zárójelfelbontás, összevonás, mérlegelv) — ne csak odaugorj a végeredményhez!
4. **A kért mennyiségek kiszámítása ($1$ pont):** ha nem csak $x$-et kérdeztek, számold ki a ténylegesen kért adatokat is!
5. **Szöveges válasz és ellenőrzés ($1$ pont):** írj rövid válaszmondatot mértékegységgel, és pár szóval ellenőrizd vissza a szövegbe.`,
  },

  // ── Összefoglalás ──────────────────────────────────────────
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés ───────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Bence $x$ matricát gyűjtött, Dóri viszont $4$-gyel kevesebbet, mint Bence kétszerese. Melyik kifejezés adja meg Dóri matricáinak számát?`,
        options: ['$2x - 4$', '$4 - 2x$', '$2(x - 4)$'],
        correct: 0,
        feedback: `Bence kétszerese $2x$, ennél $4$-gyel kevesebb a $2x - 4$. A $2(x - 4)$ azt jelentené, hogy a $4$-gyel csökkentett szám kétszerese.`,
      },
      {
        question: `Három egymást követő egész szám összege $45$. Mekkora a **legnagyobb** szám?`,
        options: ['$14$', '$15$', '$16$'],
        correct: 2,
        feedback: `$n + (n + 1) + (n + 2) = 45 \\implies 3n + 3 = 45 \\implies 3n = 42 \\implies n = 14$. A három szám $14, 15, 16$, így a legnagyobb a $16$.`,
      },
      {
        question: `Anya most $3x$, lánya $x$ éves. Hány évesek lesznek **együtt** $7$ év múlva?`,
        options: ['$4x + 7$', '$4x + 14$', '$3x + 7$'],
        correct: 1,
        feedback: `$7$ év múlva **mindketten** $7$ évvel idősebbek lesznek: $(3x + 7) + (x + 7) = 4x + 14$.`,
      },
      {
        question: `Egy szám $3$-szorosa és $5$ összege ugyanannyi, mint a szám $5$-szöröséből kivont $7$. Melyik egyenlet írja le ezt?`,
        levels: HATODIK,
        options: ['$3x + 5 = 5x - 7$', '$3(x + 5) = 5x - 7$', '$3x + 5 = 7 - 5x$'],
        correct: 0,
        feedback: `A bal oldal „$3$-szorosa és $5$ összege” $= 3x + 5$, a jobb oldal „$5$-szöröséből kivont $7$” $= 5x - 7$.`,
      },
      {
        question: `Egy kétjegyű szám tízes számjegye $x$, egyes számjegye pedig $8 - x$. Mennyi a szám értéke?`,
        levels: NYOLCADIK,
        options: ['$x + (8 - x) = 8$', '$10x + (8 - x) = 9x + 8$', '$10(8 - x) + x = 80 - 9x$'],
        correct: 1,
        feedback: `A tízes jegy $x$, tehát helyiértéke $10x$, ehhez adjuk az egyes jegyet ($8 - x$): $10x + 8 - x = 9x + 8$.`,
      },
      {
        question: `Péter elköltötte a pénze $\\frac{1}{4}$-ét, majd a **maradék** $\\frac{1}{3}$-át. A teljes $x$ pénzének hányadrészét költötte el a második alkalommal?`,
        levels: NYOLCADIK,
        options: ['$\\frac{1}{12}x$', '$\\frac{1}{3}x$', '$\\frac{1}{4}x$'],
        correct: 2,
        feedback: `Az $\\frac{1}{4}x$ elköltése után $\\frac{3}{4}x$ maradt. Ennek a $\\frac{1}{3}$-a: $\\frac{1}{3} \\cdot \\frac{3}{4}x = \\frac{1}{4}x$.`,
      },
      {
        question: `Egy téglalap hosszabbik oldala $4\\text{ cm}$-rel több a rövidebbik $x$ oldal kétszeresénél, kerülete $44\\text{ cm}$. Melyik egyenlet helyes?`,
        levels: NYOLCADIK,
        options: ['$x + 2x + 4 = 44$', '$2(x + 2x + 4) = 44$', '$x \\cdot (2x + 4) = 44$'],
        correct: 1,
        feedback: `A kerület a két szomszédos oldal összegének a **kétszerese**: $K = 2(a + b) = 2(x + 2x + 4) = 44$.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön, hogyan épül fel egy 5 pontos és egy 7 pontos felvételi feladat megoldása lépésről lépésre!`,
  },
];
