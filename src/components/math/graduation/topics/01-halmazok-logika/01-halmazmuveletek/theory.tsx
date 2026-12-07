import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  DeMorganDiagram,
  SieveThreeDiagram,
  SieveTwoDiagram,
  SubsetAndDisjointDiagram,
  VennDiffComparison,
  VennFourOps,
  VennThreeRegions,
  VennTwoFilled,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 1.1 Halmazok, halmazműveletek, Venn-diagram – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const halmazmuveletekTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `A halmazok és a Venn-diagram a középszintű érettségi **legbiztosabb pontforrásai** közé tartoznak. Az I. részben szinte minden évben van egy 2–4 pontos feladat: két halmaz unióját, metszetét, különbségét vagy komplementerét kell megadni felsorolással vagy intervallummal, esetleg egy 2-halmazos Venn-diagramot kitölteni. A **2024-es érettségi követelményrendszer óta** a **háromhalmazos Venn-diagram és a háromhalmazos logikai szita elve is középszintű anyag** – gyakran II. részes, szöveges adatfeldolgozási feladat (nyelvtanulás, sportkörök, oszthatóság) részeként jelenik meg.`,
    typicalTasks: [
      'Adott az $U = \\{1; 2; \\dots; 10\\}$ alaphalmaz, $A = \\{2; 4; 6; 8\\}$, $B = \\{3; 6; 9\\}$. Add meg az $A \\cup B$, $A \\cap B$, $A \\setminus B$ és $\\overline{A}$ halmazokat!',
      'Egy 30 fős osztályban 18-an tanulnak angolt, 14-en németet, 6-an mindkettőt. Hányan nem tanulják egyiket sem?',
      'Hány olyan 1 és 100 közötti egész szám van, amely osztható 2-vel, 3-mal vagy 5-tel?',
      'Három sportkör létszáma és a közös tagok száma adott. Töltsd ki a Venn-diagramot, és add meg, hányan járnak pontosan egy sportkörbe!',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a halmazműveletek **algebrai tulajdonságai** (kommutativitás, asszociativitás, disztributivitás, De Morgan-azonosságok) és ezek **indoklása** (Venn-diagrammal vagy elemmódszerrel) önálló kérdésként és szóbeli tételként is szerepelhetnek. Gyakoriak a **szélsőérték-feladatok** (legalább / legfeljebb hány közös elem lehet), a **hiányos adatokkal** adott 3-halmazos szitás feladatok (ahol egyenletet kell felírni az ismeretlen hármas metszetre), valamint a **kombinatorikához és valószínűségszámításhoz** kapcsolódó halmazos átírások.`,
    typicalTasks: [
      'Igazold Venn-diagrammal és elemmódszerrel a $\\overline{A \\cup B} = \\overline{A} \\cap \\overline{B}$ De Morgan-azonosságot!',
      'Egyszerűsítsd a $(A \\cap B) \\cup (A \\setminus B)$ kifejezést a műveleti tulajdonságok segítségével!',
      'Egy 40 fős csoportban 28-an sportolnak, 23-an zenélnek. Legalább és legfeljebb hányan csinálják mindkettőt?',
      'Egy 100 fős felmérésben három újság olvasóinak száma ismert, de a hármas metszet ismeretlen. Határozd meg a lehetséges értékeit!',
    ],
  },
  {
    type: 'text',
    body: `A **halmaz** a matematika egyik alapfogalma: jól meghatározott dolgok összessége. Nem csak elméleti keret — a szöveges számlálási feladatok, az egyenletek megoldáshalmazai, az értelmezési tartományok és a valószínűségszámítás eseményei mind halmazokkal működnek. Ebben a leckében végigmegyünk a halmazok megadásán, a négy alapműveleten, a 2- és 3-halmazos Venn-diagram biztos kitöltési módszerén és a **logikai szita elvén**.`,
  },

  // ── 1. Halmazok megadása, elem és részhalmaz ───────────────
  { type: 'section', title: 'Halmazok megadása, elem és részhalmaz' },
  {
    type: 'definition',
    term: 'Halmaz, elem, számosság',
    body: `A **halmaz** jól meghatározott dolgok (az **elemek**) összessége. Egy halmaznál:
- az elemek **sorrendje nem számít**: $\\{1; 2; 3\\} = \\{3; 1; 2\\}$;
- minden elem **csak egyszer** szerepel: $\\{2; 2; 5\\} = \\{2; 5\\}$.

Ha $x$ eleme az $A$ halmaznak, azt így írjuk: $x \\in A$; ha nem eleme: $x \\notin A$. A véges $A$ halmaz elemeinek számát (a **számosságát**) $|A|$-val jelöljük. Például ha $A = \\{2; 4; 6; 8\\}$, akkor $4 \\in A$, $5 \\notin A$ és $|A| = 4$.`,
  },
  {
    type: 'text',
    body: `Egy halmazt három fő módon adhatunk meg:
1. **Elemei felsorolásával** (kapcsos zárójelben, pontosvesszővel elválasztva): $A = \\{2; 3; 5; 7\\}$.
2. **Meghatározó tulajdonsággal**: $A = \\{x \\in \\mathbb{N} \\mid x < 10 \\text{ és } x \\text{ prímszám}\\}$.
3. **Venn-diagrammal** vagy számegyenesen (intervallummal): például $I = [-2;\\, 5)$.

Fontos számhalmazok: $\\mathbb{N}$ (természetes számok: $0; 1; 2; \\dots$), $\\mathbb{Z}$ (egész számok), $\\mathbb{Q}$ (racionális számok), $\\mathbb{R}$ (valós számok).`,
  },
  {
    type: 'rule',
    title: 'Részhalmaz és halmazok egyenlősége',
    body: `A $B$ halmaz **részhalmaza** az $A$ halmaznak (jele: $B \\subseteq A$), ha $B$ **minden eleme** eleme $A$-nak is:

$$
B \\subseteq A \\iff (\\text{minden } x\\text{-re: } x \\in B \\Rightarrow x \\in A).
$$

- Két halmaz **egyenlő** ($A = B$), ha pontosan ugyanazok az elemeik: $A \\subseteq B$ és $B \\subseteq A$.
- Ha $B \\subseteq A$ és $B \\neq A$, akkor $B$ **valódi részhalmaza** $A$-nak (jele: $B \\subset A$).
- Egy $n$ elemű halmaznak összesen **$2^n$ darab részhalmaza** van (beleértve az üres halmazt és önmagát is).`,
  },
  {
    type: 'tip',
    title: 'Ne keverd össze az ∈ és a ⊆ jelet!',
    body: `Az $\\in$ (**eleme**) jel bal oldalán **egy elem** áll, a $\\subseteq$ (**részhalmaza**) jel mindkét oldalán **halmaz**.
- Helyes: $3 \\in \\{1; 3; 5\\}$ és $\\{3\\} \\subseteq \\{1; 3; 5\\}$.
- Hibás: $3 \\subseteq \\{1; 3; 5\\}$ (a 3 szám, nem halmaz) vagy $\\{3\\} \\in \\{1; 3; 5\\}$ (az elemek számok, nem halmazok).`,
  },

  // ── 2. Az alaphalmaz és az üres halmaz ────────────────────
  { type: 'section', title: 'Az alaphalmaz és az üres halmaz' },
  {
    type: 'definition',
    term: 'Alaphalmaz (U) és üres halmaz (∅)',
    body: `- Az **alaphalmaz** (jele $U$, néha $H$) az a kerethalmaz, amelynek minden vizsgált halmaz részhalmaza. Például egy osztály tanulói, az egyjegyű pozitív egészek vagy a valós számok halmaza.
- Az **üres halmaz** (jele $\\emptyset$ vagy $\\{\\}$) az a halmaz, amelynek **egyetlen eleme sincs**: $|\\emptyset| = 0$.`,
  },
  {
    type: 'rule',
    title: 'Az üres halmaz alaptulajdonságai',
    body: `- Az üres halmaz **minden** $A$ halmaznak részhalmaza: $\\emptyset \\subseteq A$.
- A $\\{0\\}$ és a $\\{\\emptyset\\}$ **nem** üres halmaz: mindkettőnek **1 eleme** van ($|\\{0\\}| = 1$, $|\\{\\emptyset\\}| = 1$).
- Minden halmaz részhalmaza önmagának ($A \\subseteq A$) és az alaphalmaznak ($A \\subseteq U$).`,
  },

  // ── 3. Unió és metszet ─────────────────────────────────────
  { type: 'section', title: 'Unió és metszet' },
  {
    type: 'text',
    body: `Két halmazból négy alapvető művelettel képezhetünk új halmazt. A logikai kötőszavak pontosan megfelelnek a halmazműveleteknek: az unió a **„vagy”** (megengedő értelemben: legalább az egyik), a metszet az **„és”** (mindkettő egyszerre).`,
  },
  {
    type: 'figure',
    figure: <VennFourOps />,
    caption: 'A négy alapvető halmazművelet Venn-diagramon: unió ($A \\cup B$), metszet ($A \\cap B$), különbség ($A \\setminus B$) és komplementer ($\\overline{A}$).',
  },
  {
    type: 'rule',
    title: 'Unió (egyesítés) és metszet (közös rész)',
    body: `- **Unió** ($A \\cup B$): azon elemek halmaza, amelyek $A$-nak **vagy** $B$-nek (esetleg mindkettőnek) elemei:
$$
A \\cup B = \\{x \\in U \\mid x \\in A \\text{ vagy } x \\in B\\}.
$$
- **Metszet** ($A \\cap B$): azon elemek halmaza, amelyek $A$-nak **és** $B$-nek is elemei:
$$
A \\cap B = \\{x \\in U \\mid x \\in A \\text{ és } x \\in B\\}.
$$

*Példa:* $A = \\{1; 2; 4; 6\\}$, $B = \\{2; 3; 6; 9\\}$ esetén $A \\cup B = \\{1; 2; 3; 4; 6; 9\\}$ és $A \\cap B = \\{2; 6\\}$.`,
  },
  {
    type: 'tip',
    title: 'Így jegyezd meg a két jelet',
    body: `Az **U**nió jele $\\cup$ felfelé nyitott, mint az **U** betű (és mint egy tál, amibe mindent beleöntünk). A **m**etszet jele $\\cap$ lefelé fordított, mint egy **n** vagy kapu — csak a közös rész fér alá.`,
  },

  // ── 4. Különbség és komplementer ───────────────────────────
  { type: 'section', title: 'Különbség és komplementer' },
  {
    type: 'rule',
    title: 'Különbség és komplementer',
    body: `- **Különbség** ($A \\setminus B$, olvasd: „$A$ mínusz $B$”): azon elemek, amelyek $A$-ban benne vannak, de $B$-ben **nem**:
$$
A \\setminus B = \\{x \\in U \\mid x \\in A \\text{ és } x \\notin B\\}.
$$
- **Komplementer** ($\\overline{A}$, az $U$ alaphalmazra vonatkozóan): mindazok az $U$-beli elemek, amelyek $A$-ban **nincsenek** benne:
$$
\\overline{A} = U \\setminus A = \\{x \\in U \\mid x \\notin A\\}.
$$

*Példa:* $U = \\{1; 2; 3; 4; 5; 6\\}$, $A = \\{1; 2; 4; 6\\}$, $B = \\{2; 3; 6\\}$ esetén $A \\setminus B = \\{1; 4\\}$, $B \\setminus A = \\{3\\}$, és $\\overline{A} = \\{3; 5\\}$.`,
  },
  {
    type: 'figure',
    figure: <VennDiffComparison />,
    caption: 'A halmazkülönbség nem felcserélhető: $A \\setminus B$ a „csak $A$-ban”, $B \\setminus A$ pedig a „csak $B$-ben” lévő elemek halmaza.',
  },
  {
    type: 'tip',
    title: 'Különbség = metszet a komplementerrel',
    body: `Sok feladatban óriási segítség a következő azonosság:
$$
A \\setminus B = A \\cap \\overline{B}.
$$
Szövegesen: „benne van $A$-ban, és **nincs** benne $B$-ben”. Intervallumoknál is figyelj a végpontokra: ha $A = [1; 5]$ és $B = [3; 7]$, akkor $A \\setminus B = [1; 3)$, mert a $3$ benne volt $B$-ben, így kiesik!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Adott $A = \\{1; 3; 5; 7\\}$ és $B = \\{3; 4; 5; 6\\}$. Melyik halmaz az $A \\setminus B$?`,
        options: ['$\\{1; 7\\}$', '$\\{4; 6\\}$', '$\\{3; 5\\}$'],
        correct: 0,
        feedback: `Az $A \\setminus B$ azokból az $A$-beli elemekből áll, amelyek nincsenek $B$-ben: az $1$ és a $7$. A $\\{4; 6\\}$ a $B \\setminus A$, a $\\{3; 5\\}$ pedig az $A \\cap B$.`,
      },
      {
        question: `Az $U = \\{1; 2; 3; 4; 5; 6\\}$ alaphalmazon $A = \\{2; 4; 6\\}$. Melyik állítás **igaz**?`,
        options: ['$\\overline{A} = \\emptyset$', '$\\{2\\} \\in A$', '$\\overline{A} = \\{1; 3; 5\\}$'],
        correct: 2,
        feedback: `A komplementer az $U$-nak $A$-n kívüli elemei: $\\{1; 3; 5\\}$. A $\\{2\\} \\in A$ hibás jelölés (helyesen $2 \\in A$ vagy $\\{2\\} \\subseteq A$).`,
      },
      {
        question: `Hány részhalmaza van a $H = \\{a; b; c; d\\}$ halmaznak?`,
        options: ['$8$', '$16$', '$15$'],
        correct: 1,
        feedback: `Egy $n$ elemű halmaznak $2^n$ részhalmaza van, itt $2^4 = 16$ (az üres halmazt és magát $H$-t is beleszámítva). A 15 csak a valódi részhalmazok száma lenne.`,
      },
    ],
  },

  // ── 5. Speciális helyzetek: diszjunkt halmazok és részhalmaz ─
  { type: 'section', title: 'Speciális helyzetek: diszjunkt halmazok és részhalmaz' },
  {
    type: 'text',
    body: `Két halmaz viszonyának két kiemelt esete gyakran bukkan fel szöveges és igaz-hamis érettségi kérdésekben: amikor az egyik teljesen benne van a másikban (**részhalmaz**), illetve amikor egyáltalán nincs közös elemük (**diszjunkt halmazok**).`,
  },
  {
    type: 'figure',
    figure: <SubsetAndDisjointDiagram />,
    caption: 'Balra: $B \\subseteq A$ esetén $B$ teljesen $A$-n belül van. Jobbra: diszjunkt halmazoknál nincs átfedés ($A \\cap B = \\emptyset$).',
  },
  {
    type: 'rule',
    title: 'Részhalmaz és diszjunkt halmazok ismertetőjelei',
    body: `1. **Ha $B \\subseteq A$**, akkor:
   - $A \\cup B = A$ (a nagyobbik halmaz),
   - $A \\cap B = B$ (a kisebbik halmaz),
   - $B \\setminus A = \\emptyset$,
   - $\\overline{A} \\subseteq \\overline{B}$ (a komplementerek iránya megfordul!).
2. **Ha $A$ és $B$ diszjunktak** ($A \\cap B = \\emptyset$), akkor:
   - $|A \\cup B| = |A| + |B|$ (nincs dupla számlálás),
   - $A \\setminus B = A$ és $B \\setminus A = B$.
3. **Minden $A$ halmazra** $A$ és $\\overline{A}$ diszjunktak, és együtt kiadják $U$-t:
$$
A \\cap \\overline{A} = \\emptyset, \\qquad A \\cup \\overline{A} = U, \\qquad |\\overline{A}| = |U| - |A|.
$$`,
  },

  // ── 6. Venn-diagram kitöltése két és három halmazra ────────
  { type: 'section', title: 'Venn-diagram kitöltése két és három halmazra' },
  {
    type: 'text',
    body: `A Venn-diagram lényege, hogy az alaphalmazt **egymástól független (páronként diszjunkt) tartományokra** bontja:
- **2 halmaz** ($A$, $B$) esetén **4 tartomány** van: csak $A$, mindkettő ($A \\cap B$), csak $B$, egyik sem ($\\overline{A \\cup B}$).
- **3 halmaz** ($A$, $B$, $C$) esetén **8 tartomány** van: a hármas metszet, a 3 db „pontosan kettőben” lévő rész, a 3 db „csak egyben” lévő rész, és a külső rész („egyikben sem”).

Mivel ezek a tartományok **nem fedik át egymást**, a bennük álló létszámok összege pontosan $|U|$.`,
  },
  {
    type: 'figure',
    figure: (
      <VennTwoFilled
        labelA="Angol (18)"
        labelB="Német (14)"
        labelU="Osztály"
        totalLabel="30 fő"
        onlyA="12"
        both="6"
        onlyB="8"
        outside="4"
        highlightBoth
      />
    ),
    caption: 'Kéthalmazos példa: 30 fős osztályban 18 angolos, 14 németes, 6 mindkettőt tanulja. A 4 tartomány összege: $12 + 6 + 8 + 4 = 30$.',
  },
  {
    type: 'rule',
    title: 'Aranyszabály: mindig BELÜLRŐL KIFELÉ tölts!',
    body: `Ha a halmazok teljes elemszámait ($|A|$, $|B|$, $|C|$) és a közös részeket kapod meg, **soha ne a külső részekkel kezdd**:
1. Először a **legbelső metszetet** írd be ($A \\cap B$, illetve 3 halmaznál $A \\cap B \\cap C$).
2. Ezután a **páros metszetek maradékait**: a „csak $A$ és $B$” rész értéke $|A \\cap B| - |A \\cap B \\cap C|$.
3. Ezután a **„csak egy halmaz”** tartományokat: $|A|$-ból vond le az $A$-n belüli már beírt részeket!
4. Végül a **külső tartományt**: $|U|$-ból vond le az összes belső tartomány összegét.`,
  },
  {
    type: 'figure',
    figure: (
      <VennThreeRegions
        onlyA="③"
        onlyB="③"
        onlyC="③"
        abOnly="②"
        acOnly="②"
        bcOnly="②"
        abc="①"
        outside="④"
        subtitle="Kitöltési sorrend: ① hármas → ② páros → ③ csak egy → ④ kívül"
      />
    ),
    caption: 'Háromhalmazos Venn-diagram kitöltési sorrendje: ① a legbelső hármas metszet, ② a három páros átfedés maradéka, ③ a három „csak egy” rész, ④ a külső tartomány.',
  },
  {
    type: 'tip',
    title: 'Figyelj a „csak” szócskára!',
    body: `Szöveges feladatokban ég és föld a különbség a két megfogalmazás között:
- „10-en tanulnak angolt **és** németet” → a **teljes** $A \\cap B$ metszet (3 halmaznál a hármas metszetet is tartalmazza!).
- „10-en tanulnak **csak** angolt és németet” (vagy „angolt és németet, de franciát nem”) → **már maga** a $(A \\cap B) \\setminus C$ tartomány, ebből nem szabad még egyszer levonni a hármas metszetet!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy 28 fős osztályban 16-an fociznak, 13-an kosaraznak, 5-en mindkettőt játsszák. Hányan fociznak **csak** (kosarazás nélkül)?`,
        options: ['$16$', '$11$', '$8$'],
        correct: 1,
        feedback: `A 16 focistában benne van az az 5 fő is, aki kosarazik, így csak focizik $16 - 5 = 11$ fő. (A 8 a csak kosarazók száma: $13 - 5$.)`,
      },
      {
        question: `Az előző osztályban (28 fő, 16 foci, 13 kosár, 5 mindkettő) hányan **nem** sportolnak a kettő közül egyiket sem?`,
        options: ['$4$', '$0$', '$9$'],
        correct: 0,
        feedback: `A Venn-diagram belső részei: $11 + 5 + 8 = 24$ fő. Kívül marad $28 - 24 = 4$ fő.`,
      },
      {
        question: `Egy 3-halmazos Venn-diagramban $|A \\cap B| = 9$ és $|A \\cap B \\cap C| = 4$. Mennyi kerül a „csak $A$ és $B$” tartományba?`,
        options: ['$9$', '$13$', '$5$'],
        correct: 2,
        feedback: `Az $A \\cap B$ két tartományból áll: a hármas metszetből (4) és a „csak $A$ és $B$” részből, így az utóbbi $9 - 4 = 5$.`,
      },
    ],
  },

  // ── 7. A logikai szita elve két halmazra ───────────────────
  { type: 'section', title: 'A logikai szita elve két halmazra' },
  {
    type: 'text',
    body: `Ha két halmaz uniójának elemszámát szeretnéd kiszámolni, nem mindig elég összeadni $|A|$-t és $|B|$-t: minden közös elemet (az $A \\cap B$ metszet elemeit) **kétszer** számoltál meg — egyszer $A$-ban, egyszer $B$-ben. Ezért a metszet elemszámát egyszer le kell vonni.`,
  },
  {
    type: 'figure',
    figure: <SieveTwoDiagram />,
    caption: 'A kéthalmazos logikai szita: $|A| + |B|$-ben a pirossal jelölt $A \\cap B$ metszet kétszer szerepel, ezért egyszer levonjuk.',
  },
  {
    type: 'rule',
    title: 'Logikai szita elve (2 halmazra)',
    body: `Bármely két véges $A$, $B$ halmazra:

$$
|A \\cup B| = |A| + |B| - |A \\cap B|.
$$

A négy mennyiség közül bármelyik hármat ismered, a negyedik egyetlen kivonással adódik. Gyakori átrendezés a metszetre:

$$
|A \\cap B| = |A| + |B| - |A \\cup B|.
$$

Ha az egyik halmazban sem lévő elemek száma $k = |\\overline{A \\cup B}|$, akkor $|A \\cup B| = |U| - k$.`,
  },

  // ── 8. A logikai szita elve három halmazra ─────────────────
  { type: 'section', title: 'A logikai szita elve három halmazra' },
  {
    type: 'text',
    body: `Három halmaznál ugyanezt a gondolatot visszük tovább, csak figyelni kell a **hármas metszetre**. Ha összeadjuk $|A| + |B| + |C|$-t, a páros metszeteket kétszer, a hármas metszetet **háromszor** számoltuk. Ezért levonjuk a három páros metszetet: $-|A \\cap B| - |A \\cap C| - |B \\cap C|$. Ezzel a „pontosan kettőben” lévő részeket kijavítottuk ($2 - 1 = 1$), de a **hármas metszetet háromszor is levontuk** ($3 - 3 = 0$), teljesen kiesett! Ezért végül **egyszer vissza kell adni** $+|A \\cap B \\cap C|$-t.`,
  },
  {
    type: 'figure',
    figure: <SieveThreeDiagram />,
    caption: 'Miért pozitív előjelű a hármas metszet? A $+3$ hozzáadás és $-3$ kivonás után $0$-szor maradt, így $+1$-szer vissza kell adni.',
  },
  {
    type: 'rule',
    title: 'Logikai szita elve (3 halmazra) — 2024 óta középszinten is!',
    body: `Bármely három véges $A$, $B$, $C$ halmazra:

$$
|A \\cup B \\cup C| = |A| + |B| + |C| - |A \\cap B| - |A \\cap C| - |B \\cap C| + |A \\cap B \\cap C|.
$$

Az előjelek váltakoznak: **egyesek $+$**, **páros metszetek $-$**, **hármas metszet $+$**.

*Példa (oszthatóság 1-től 100-ig):* Hány szám osztható 2-vel ($A$), 3-mal ($B$) vagy 5-tel ($C$)?
- $|A| = 50$, $|B| = 33$, $|C| = 20$ (összegük $103$);
- $|A \\cap B| = \\lfloor 100/6 \\rfloor = 16$, $|A \\cap C| = \\lfloor 100/10 \\rfloor = 10$, $|B \\cap C| = \\lfloor 100/15 \\rfloor = 6$ (összegük $32$);
- $|A \\cap B \\cap C| = \\lfloor 100/30 \\rfloor = 3$.

Tehát $|A \\cup B \\cup C| = 103 - 32 + 3 = 74$, és egyikkel sem osztható $100 - 74 = 26$ szám.`,
  },
  {
    type: 'tip',
    title: 'Oszthatóságnál a metszet a legkisebb közös többszörös!',
    body: `Ha $A$ a 4-gyel, $B$ a 6-tal osztható számok halmaza, akkor $A \\cap B$ **nem** a $4 \\cdot 6 = 24$-gyel, hanem a $\\text{lkkt}(4; 6) = 12$-vel osztható számok halmaza! Mindig a **legkisebb közös többszöröst** vedd, nem a szorzatot.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Két halmazra $|A| = 22$, $|B| = 17$ és $|A \\cup B| = 31$. Mennyi $|A \\cap B|$?`,
        options: ['$8$', '$39$', '$5$'],
        correct: 0,
        feedback: `$|A \\cap B| = |A| + |B| - |A \\cup B| = 22 + 17 - 31 = 8$.`,
      },
      {
        question: `Hány olyan 1 és 60 közötti egész szám van, amely osztható 4-gyel vagy 6-tal?`,
        options: ['$25$', '$20$', '$23$'],
        correct: 1,
        feedback: `4-gyel osztható $60/4 = 15$, 6-tal osztható $60/6 = 10$, mindkettővel ($\\text{lkkt}(4;6) = 12$) osztható $60/12 = 5$. A szita szerint $15 + 10 - 5 = 20$. (A 23 a hibás $4 \\cdot 6 = 24$-es osztásból jönne.)`,
      },
      {
        question: `Három halmazra $|A| = 20$, $|B| = 18$, $|C| = 15$, a három páros metszet $7$, $6$, $5$, a hármas metszet $2$. Mennyi $|A \\cup B \\cup C|$?`,
        options: ['$33$', '$37$', '$35$'],
        correct: 1,
        feedback: `$20 + 18 + 15 - (7 + 6 + 5) + 2 = 53 - 18 + 2 = 37$. A 33 abból jönne, ha a hármas metszetet is levonjuk hozzáadás helyett.`,
      },
    ],
  },

  // ── 9. EMELT: A halmazműveletek algebrai tulajdonságai ─────
  { type: 'section', title: 'A halmazműveletek algebrai tulajdonságai', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Az unió és a metszet viselkedése sokban emlékeztet az összeadásra és a szorzásra, de van egy lényeges többletük: **teljesen szimmetrikusak** (kettős disztributivitás!). Ezen azonosságok ismerete lehetővé teszi összetett halmazkifejezések algebrai egyszerűsítését és bizonyítását.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Kommutativitás, asszociativitás, disztributivitás',
    body: `Bármely $A$, $B$, $C$ halmazokra:
- **Kommutativitás (felcserélhetőség):**
  $$A \\cup B = B \\cup A, \\qquad A \\cap B = B \\cap A.$$
  *(Figyelem: a különbség **nem** kommutatív: általában $A \\setminus B \\neq B \\setminus A$.)*
- **Asszociativitás (csoportosíthatóság):**
  $$(A \\cup B) \\cup C = A \\cup (B \\cup C), \\qquad (A \\cap B) \\cap C = A \\cap (B \\cap C).$$
  *(A különbség **nem** asszociatív: $(A \\setminus B) \\setminus C \\neq A \\setminus (B \\setminus C)$.)*
- **Disztributivitás (mindkét irányban!):**
  $$A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C),$$
  $$A \\cup (B \\cap C) = (A \\cup B) \\cap (A \\cup C).$$
- **Idempotencia, neutrális elem és elnyelés:**
  $$A \\cup A = A, \\quad A \\cap A = A, \\quad A \\cup \\emptyset = A, \\quad A \\cap U = A, \\quad A \\cup U = U, \\quad A \\cap \\emptyset = \\emptyset.$$
- **Kettős komplementer (involúció):** $\\overline{\\overline{A}} = A$.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Hogyan igazolj egy halmazazonosságot emelten?',
    body: `Két elfogadott, teljes értékű módszer van:
1. **Elemmódszer (kölcsönös tartalmazás vagy ekvivalencialánc):** megmutatod, hogy tetszőleges $x \\in U$ elem pontosan akkor eleme a bal oldalnak, ha eleme a jobb oldalnak.
2. **Venn-diagram / tartomány-táblázat:** számozd meg a 4 (vagy 3 halmaznál 8) diszjunkt tartományt, és listázd ki, mely sorszámok tartoznak a bal, illetve a jobb oldalhoz. Ha a két lista megegyezik, az azonosság bizonyítva van!`,
  },

  // ── 10. EMELT: De Morgan-azonosságok és bizonyításuk ───────
  { type: 'section', title: 'De Morgan-azonosságok és bizonyításuk', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `A **De Morgan-azonosságok** azt mondják ki, hogyan hat a komplementerképzés az unióra és a metszetre: amikor a komplementer-vonalat „szétvágjuk” az egyes halmazokra, **az unió metszetté, a metszet unióvá fordul**. Ez pontosan a logikai tagadás szabálya: „nem igaz, hogy $A$ vagy $B$” $\\iff$ „nem $A$ **és** nem $B$”.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'De Morgan-azonosságok',
    body: `Bármely $A, B \\subseteq U$ halmazokra:

$$
\\overline{A \\cup B} = \\overline{A} \\cap \\overline{B}, \\qquad \\overline{A \\cap B} = \\overline{A} \\cup \\overline{B}.
$$

Általánosan három (vagy $n$) halmazra is igaz:
$$
\\overline{A \\cup B \\cup C} = \\overline{A} \\cap \\overline{B} \\cap \\overline{C}, \\qquad \\overline{A \\cap B \\cap C} = \\overline{A} \\cup \\overline{B} \\cup \\overline{C}.
$$`,
  },
  {
    type: 'figure',
    figure: <DeMorganDiagram variant="union" />,
    caption: 'Az első De Morgan-azonosság: az $A \\cup B$ halmazon kívüli rész pontosan az $A$-n kívüli és a $B$-n kívüli részek metszete.',
  },
  {
    type: 'text',
    levels: EMELT,
    body: `**Bizonyítás elemmódszerrel (első azonosság).** Legyen $x \\in U$ tetszőleges elem:
$$
x \\in \\overline{A \\cup B} \\iff x \\notin A \\cup B \\iff (x \\notin A \\text{ és } x \\notin B) \\iff (x \\in \\overline{A} \\text{ és } x \\in \\overline{B}) \\iff x \\in \\overline{A} \\cap \\overline{B}.
$$
Mivel az ekvivalencia minden $x \\in U$-ra fennáll, a két halmaz megegyezik. $\\blacksquare$

A második azonosság bizonyítása ugyanígy megy (vagy az elsőből is kihozható úgy, hogy $A, B$ helyére $\\overline{A}, \\overline{B}$-t írunk, majd mindkét oldal komplementerét vesszük).`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <DeMorganDiagram variant="intersection" />,
    caption: 'A második De Morgan-azonosság: az $A \\cap B$ metszeten kívüli rész pontosan az $\\overline{A}$ és $\\overline{B}$ halmazok uniója.',
  },

  // ── 11. EMELT: Összetettebb szitás és szélsőérték-feladatok ─
  { type: 'section', title: 'Összetettebb szitás és szélsőérték-feladatok', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Emelt szinten gyakran **nem adják meg** a metszet elemszámát, csak az alaphalmaz és a részhalmazok méretét, és azt kérdezik: **legalább** vagy **legfeljebb** hány közös elem van? Ilyenkor a két természetes korlátot használjuk:
- egy unió soha nem nagyobb az alaphalmaznál: $|A \\cup B| \\le |U|$;
- egy metszet soha nem nagyobb egyik halmaznál sem, és nem negatív: $0 \\le |A \\cap B| \\le \\min(|A|;\\, |B|)$.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A metszet és az unió szélsőértékei két halmaznál',
    body: `Ha $A, B \\subseteq U$, akkor a $|A \\cap B| = |A| + |B| - |A \\cup B|$ szitaképletből azonnal adódik:

$$
\\max\\big(0;\\; |A| + |B| - |U|\\big) \\le |A \\cap B| \\le \\min\\big(|A|;\\; |B|\\big).
$$

- **Minimális metszet:** akkor áll elő, ha az unió a lehető legnagyobb ($|A \\cup B| = |U|$, vagy ha $|A| + |B| \\le |U|$, akkor diszjunktak).
- **Maximális metszet:** akkor áll elő, ha a kisebbik halmaz **részhalmaza** a nagyobbiknak.

*Példa:* $|U| = 40$, $|A| = 28$, $|B| = 23$ esetén $28 + 23 - 40 = 11 \\le |A \\cap B| \\le 23$.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Hiányos 3-halmazos feladat: minden tartomány ≥ 0!',
    body: `Ha egy 3-halmazos Venn-diagramban a hármas metszet ismeretlen ($x$), fejezd ki **mind a 8 tartományt** $x$-szel! Mivel egyik tartományban sem állhat negatív szám, minden tartományra felírható a $\\ge 0$ egyenlőtlenség. Ezek metszete adja meg $x$ összes lehetséges értékét (és sokszor egyértelműen meg is határozza!).`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Melyik kifejezéssel egyenlő minden $A, B$ halmazra a $\\overline{\\overline{A} \\cup B}$ halmaz?`,
        levels: EMELT,
        options: ['$A \\cap \\overline{B}$', '$A \\cup \\overline{B}$', '$\\overline{A} \\cap B$'],
        correct: 0,
        feedback: `De Morgan szerint $\\overline{\\overline{A} \\cup B} = \\overline{\\overline{A}} \\cap \\overline{B} = A \\cap \\overline{B}$ (vagyis $A \\setminus B$).`,
      },
      {
        question: `Egy 50 fős csoportban 36-an beszélnek angolul, 29-en németül. **Legalább** hányan beszélnek mindkét nyelven?`,
        levels: EMELT,
        options: ['$14$', '$15$', '$29$'],
        correct: 1,
        feedback: `$|A \\cap B| \\ge |A| + |B| - |U| = 36 + 29 - 50 = 15$. A 29 a **maximum** (ha minden németes tud angolul is).`,
      },
      {
        question: `Melyik halmazzal egyenlő az $(A \\cap B) \\cup (A \\cap \\overline{B})$ kifejezés?`,
        levels: EMELT,
        options: ['$B$', '$U$', '$A$'],
        correct: 2,
        feedback: `Disztributivitással: $A \\cap (B \\cup \\overline{B}) = A \\cap U = A$. (Szóban: az $A$ elemei vagy benne vannak $B$-ben, vagy nem.)`,
      },
      {
        question: `Ha $B \\subseteq A$, melyik állítás **biztosan igaz** a komplementerekre?`,
        levels: EMELT,
        options: ['$\\overline{A} \\subseteq \\overline{B}$', '$\\overline{B} \\subseteq \\overline{A}$', '$\\overline{A} \\cap \\overline{B} = \\emptyset$'],
        correct: 0,
        feedback: `Ha $x \\in \\overline{A}$, akkor $x \\notin A$; mivel $B \\subseteq A$, biztosan $x \\notin B$, tehát $x \\in \\overline{B}$. A részhalmaz irányát a komplementer megfordítja!`,
      },
    ],
  },

  // ── Összefoglaló ───────────────────────────────────────────
  {
    type: 'summary',
    items: [
      `**Alapfogalmak:** elem ($x \\in A$), részhalmaz ($B \\subseteq A$: minden $B$-beli elem $A$-beli is), üres halmaz ($\\emptyset \\subseteq A$), $n$ elemű halmaznak $2^n$ részhalmaza van.`,
      `**Négy művelet:** $A \\cup B$ (vagy), $A \\cap B$ (és), $A \\setminus B$ ($A$-ban igen, $B$-ben nem), $\\overline{A} = U \\setminus A$ (komplementer).`,
      `**Speciális esetek:** $B \\subseteq A \\Rightarrow A \\cup B = A,\\; A \\cap B = B$; diszjunkt ($A \\cap B = \\emptyset$) $\\Rightarrow |A \\cup B| = |A| + |B|$.`,
      `**Venn-diagram:** mindig **belülről kifelé** töltsd ki (előbb a legbelső metszet, aztán a párosak, majd a „csak egy” részek, végül a külső rész).`,
      `**Logikai szita (2 halmaz):** $|A \\cup B| = |A| + |B| - |A \\cap B|$.`,
      `**Logikai szita (3 halmaz):** $|A \\cup B \\cup C| = |A| + |B| + |C| - |A \\cap B| - |A \\cap C| - |B \\cap C| + |A \\cap B \\cap C|$.`,
      `**Oszthatóságnál:** a metszet a **legkisebb közös többszörös** többszöröseinek halmaza.`,
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      `**Algebrai törvények:** $\\cup$ és $\\cap$ kommutatív, asszociatív és kölcsönösen disztributív; a különbség ($\\setminus$) egyik sem. Hasznos átírás: $A \\setminus B = A \\cap \\overline{B}$.`,
      `**De Morgan-azonosságok:** $\\overline{A \\cup B} = \\overline{A} \\cap \\overline{B}$ és $\\overline{A \\cap B} = \\overline{A} \\cup \\overline{B}$.`,
      `**Bizonyítási módszerek:** elemmódszer (ekvivalencialánc / kölcsönös tartalmazás) vagy számozott Venn-tartományok összehasonlítása.`,
      `**Szélsőértékek:** $\\max(0;\\, |A|+|B|-|U|) \\le |A \\cap B| \\le \\min(|A|;\\, |B|)$; 3 halmaznál az ismeretlen $x$-szel felírt mind a 8 tartományra $\\ge 0$.`,
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Lépésenként megoldott feladatok alapműveletektől a 3-halmazos logikai szitáig, tipikus hibákkal és OH-stílusban pontozott érettségi feladatokkal.`,
  },
];
