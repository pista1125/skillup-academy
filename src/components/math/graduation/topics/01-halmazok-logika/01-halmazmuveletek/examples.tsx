import type { GradLessonBlock, GradLevel } from '../../../types';
import { DeMorganDiagram, SubsetAndDisjointDiagram, VennThreeRegions, VennTwoFilled } from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 1.1 Halmazok, halmazműveletek, Venn-diagram – KIDOLGOZOTT FELADATOK.
 * A `basedOn` mezők a Tananyag (theory.tsx) szakaszcímeit hivatkozzák PONTOSAN.
 */
export const halmazmuveletekExamples: GradLessonBlock[] = [
  // ── Alapfeladatok ──────────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Alapműveletek felsorolt halmazokkal',
    difficulty: 1,
    basedOn: 'Unió és metszet',
    levels: KOZEP,
    problem: `Az $U = \\{1; 2; 3; 4; 5; 6; 7; 8; 9; 10\\}$ alaphalmazon adott $A = \\{2; 4; 6; 8; 10\\}$ és $B = \\{3; 6; 9\\}$. Add meg elemei felsorolásával a következő halmazokat:
a) $A \\cup B$ és $A \\cap B$;
b) $A \\setminus B$ és $\\overline{A}$!`,
    steps: [
      { text: `**a)** Az unióba minden elem bekerül, amely legalább az egyikben benne van (a 6-ot csak egyszer írjuk le): $A \\cup B = \\{2; 3; 4; 6; 8; 9; 10\\}$. A metszet a közös elemek halmaza: $A \\cap B = \\{6\\}$.` },
      { text: `**b)** Az $A \\setminus B$ halmazba azok az $A$-beli elemek kerülnek, amelyek nincsenek $B$-ben (a 6 kiesik): $A \\setminus B = \\{2; 4; 8; 10\\}$.` },
      { text: `A komplementer ($\\overline{A} = U \\setminus A$) az $U$-ból az $A$-n kívüli elemek, vagyis a 10-ig lévő páratlan számok: $\\overline{A} = \\{1; 3; 5; 7; 9\\}$.` },
    ],
    answer: `a) $A \\cup B = \\{2; 3; 4; 6; 8; 9; 10\\}$, $A \\cap B = \\{6\\}$; b) $A \\setminus B = \\{2; 4; 8; 10\\}$, $\\overline{A} = \\{1; 3; 5; 7; 9\\}$.`,
  },
  {
    type: 'example',
    title: 'Halmazműveletek intervallumokkal',
    difficulty: 1,
    basedOn: 'Különbség és komplementer',
    problem: `A valós számok halmazán ($U = \\mathbb{R}$) adott az $A = [-2;\\, 5)$ és a $B = (1;\\, 7]$ intervallum. Add meg a következő halmazokat:
a) $A \\cup B$ és $A \\cap B$;
b) $A \\setminus B$ és $\\overline{B}$!`,
    steps: [
      { text: `**a)** Képzeld el számegyenesen a két szakaszt: $-2$-től $5$-ig (balról zárt, jobbról nyílt) és $1$-től $7$-ig (balról nyílt, jobbról zárt). Az unió a kettő lefedése: $A \\cup B = [-2;\\, 7]$. A közös részük: $A \\cap B = (1;\\, 5)$ (sem az 1, sem az 5 nincs benne mindkettőben).` },
      { text: `**b)** $A \\setminus B$: az $A$-ból kivesszük a $B$-be eső elemeket. Mivel $1 \\notin B$, az $1$ **benne marad** a különbségben! Tehát $A \\setminus B = [-2;\\, 1]$.` },
      { text: `A $\\overline{B} = \\mathbb{R} \\setminus (1;\\, 7]$ két félegyenes uniója; a végpontok megfordulnak ($1$ bekerül, $7$ kimarad): $\\overline{B} = (-\\infty;\\, 1] \\cup (7;\\, +\\infty)$.` },
    ],
    answer: `a) $A \\cup B = [-2;\\, 7]$, $A \\cap B = (1;\\, 5)$; b) $A \\setminus B = [-2;\\, 1]$, $\\overline{B} = (-\\infty;\\, 1] \\cup (7;\\, +\\infty)$.`,
  },
  {
    type: 'example',
    title: 'Nyelvtanulás egy osztályban (2 halmaz)',
    difficulty: 1,
    basedOn: 'Venn-diagram kitöltése két és három halmazra',
    levels: KOZEP,
    problem: `Egy 32 fős osztályban 20-an tanulnak angolt, 15-en németet, 7-en mindkét nyelvet.
a) Hányan tanulnak csak angolt, illetve csak németet?
b) Hányan nem tanulják egyik nyelvet sem a kettő közül?`,
    steps: [
      {
        text: `**Belülről kifelé** töltjük a Venn-diagramot: először a közös részbe írjuk a **7**-et. Ezután:
- csak angol: $20 - 7 = 13$ fő;
- csak német: $15 - 7 = 8$ fő.`,
        figure: (
          <VennTwoFilled
            labelA="Angol (20)"
            labelB="Német (15)"
            labelU="Osztály"
            totalLabel="32 fő"
            onlyA="13"
            both="7"
            onlyB="8"
            outside="4"
            highlightBoth
          />
        ),
      },
      { text: `**b)** A legalább egyik nyelvet tanulók száma: $13 + 7 + 8 = 28$ fő. (Szitával: $20 + 15 - 7 = 28$.) Így egyik nyelvet sem tanulja $32 - 28 = 4$ fő.` },
    ],
    answer: `a) 13-an csak angolt, 8-an csak németet; b) 4-en egyiket sem.`,
  },

  // ── Közepes feladatok ──────────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Ismeretlen metszet a szita elvével',
    difficulty: 2,
    basedOn: 'A logikai szita elve két halmazra',
    problem: `Egy 45 fős nyári táborban 29-en úsznak, 24-en eveznek, és 6-an a kettő közül egyiket sem csinálják.
a) Hányan úsznak és eveznek is?
b) Hányan választották a kettő közül **pontosan az egyiket**?`,
    steps: [
      { text: `**a)** Mivel 6-an egyiket sem csinálják, a legalább egyik sportot űzők száma $|U_s \\cup E| = 45 - 6 = 39$.` },
      {
        text: `A logikai szita átrendezett alakjával a metszet:
$$
|U_s \\cap E| = |U_s| + |E| - |U_s \\cup E| = 29 + 24 - 39 = 14.
$$`,
        figure: (
          <VennTwoFilled
            labelA="Úszás (29)"
            labelB="Evezés (24)"
            labelU="Tábor"
            totalLabel="45 fő"
            onlyA="15"
            both="14"
            onlyB="10"
            outside="6"
            highlightBoth
          />
        ),
      },
      { text: `**b)** Csak úszik $29 - 14 = 15$ fő, csak evez $24 - 14 = 10$ fő, így pontosan az egyiket $15 + 10 = 25$ fő választotta. (Ellenőrzés: $15 + 14 + 10 + 6 = 45$ ✓.)` },
    ],
    answer: `a) 14-en; b) 25-en.`,
  },
  {
    type: 'example',
    title: 'Három sportkör Venn-diagramja',
    difficulty: 2,
    basedOn: 'Venn-diagram kitöltése két és három halmazra',
    levels: KOZEP,
    problem: `Egy 40 fős évfolyamon három sportkör működik: foci ($F$), kosárlabda ($K$) és röplabda ($R$). Tudjuk, hogy $|F| = 21$, $|K| = 17$, $|R| = 14$, továbbá $|F \\cap K| = 7$, $|F \\cap R| = 6$, $|K \\cap R| = 5$, és mindháromra 3-an járnak.
a) Töltsd ki a Venn-diagramot!
b) Hányan járnak pontosan egy sportkörbe, és hányan nem járnak egyikbe sem?`,
    steps: [
      { text: `**Belülről kifelé:** ① a hármas metszetbe **3** kerül. ② A páros metszetek maradékai: csak $F$ és $K$: $7 - 3 = 4$; csak $F$ és $R$: $6 - 3 = 3$; csak $K$ és $R$: $5 - 3 = 2$.` },
      {
        text: `③ A „csak egy” tartományok:
- csak foci: $21 - (4 + 3 + 3) = 11$;
- csak kosár: $17 - (4 + 2 + 3) = 8$;
- csak röplabda: $14 - (3 + 2 + 3) = 6$.`,
        figure: (
          <VennThreeRegions
            labelA="Foci (21)"
            labelB="Kosár (17)"
            labelC="Röplabda (14)"
            labelU="Évfolyam (40)"
            onlyA="11"
            onlyB="8"
            onlyC="6"
            abOnly="4"
            acOnly="3"
            bcOnly="2"
            abc="3"
            outside="3"
          />
        ),
      },
      { text: `**b)** Pontosan egy sportkörbe $11 + 8 + 6 = 25$ diák jár. A hét belső tartomány összege $11 + 8 + 6 + 4 + 3 + 2 + 3 = 37$ (szitával: $21 + 17 + 14 - 7 - 6 - 5 + 3 = 37$ ✓), tehát egyikbe sem jár $40 - 37 = 3$ diák.` },
    ],
    answer: `a) lásd a Venn-diagramot; b) 25-en járnak pontosan egybe, 3-an egyikbe sem.`,
  },
  {
    type: 'example',
    title: 'Feltételes részhalmazok száma',
    difficulty: 2,
    basedOn: 'Speciális helyzetek: diszjunkt halmazok és részhalmaz',
    problem: `Adott az $A = \\{1; 2; 3; 4; 5\\}$ és a $B = \\{4; 5; 6; 7\\}$ halmaz. Hány olyan $X \\subseteq A$ részhalmaz létezik, amely:
a) tartalmazza az $1$-et, de nem tartalmazza az $5$-öt;
b) diszjunkt a $B$ halmaztól?`,
    figure: <SubsetAndDisjointDiagram />,
    steps: [
      { text: `**a)** Az $1$ biztosan benne van $X$-ben, az $5$ biztosan nincs benne. A maradék három elemről ($2$, $3$, $4$) egymástól függetlenül dönthetjük el, hogy bekerül-e vagy sem: $2^3 = 8$ ilyen részhalmaz van.` },
      { text: `**b)** $X$ akkor diszjunkt $B$-től ($X \\cap B = \\emptyset$), ha $B$ elemei közül egyik sincs $X$-ben, vagyis sem a $4$, sem az $5$ nem szerepelhet $X$-ben. Így $X \\subseteq \\{1; 2; 3\\}$, amelynek $2^3 = 8$ részhalmaza van (az $\\emptyset$ is diszjunkt $B$-től!).` },
    ],
    answer: `a) 8 darab; b) 8 darab.`,
  },

  // ── Nehezebb feladatok ─────────────────────────────────────
  { type: 'section', title: 'Nehezebb feladatok' },
  {
    type: 'example',
    title: 'Oszthatóság 1-től 120-ig (3-halmazos szita)',
    difficulty: 3,
    basedOn: 'A logikai szita elve három halmazra',
    problem: `Hány olyan $1$ és $120$ közötti egész szám van, amely **sem** $2$-vel, **sem** $3$-mal, **sem** $5$-tel nem osztható?`,
    steps: [
      { text: `Jelölje $A$, $B$, $C$ az $1$ és $120$ közötti, $2$-vel, $3$-mal, illetve $5$-tel osztható számok halmazát! Mivel $120$ mindhárommal (és szorzataikkal is) osztható, a darabszámok pontos hányadosok: $|A| = 60$, $|B| = 40$, $|C| = 24$.` },
      { text: `A páros metszetek a legkisebb közös többszörösök többszörösei: $|A \\cap B| = 120/6 = 20$, $|A \\cap C| = 120/10 = 12$, $|B \\cap C| = 120/15 = 8$. A hármas metszet (30-cal oszthatók): $|A \\cap B \\cap C| = 120/30 = 4$.` },
      {
        text: `A háromhalmazos szita elve szerint a legalább egyikkel oszthatók száma:
$$
|A \\cup B \\cup C| = 60 + 40 + 24 - (20 + 12 + 8) + 4 = 124 - 40 + 4 = 88.
$$
Tehát egyikkel sem osztható $120 - 88 = 32$ szám.`,
      },
    ],
    answer: `$32$ ilyen szám van.`,
  },
  {
    type: 'example',
    title: 'Ismeretlen hármas metszet egyenlettel',
    difficulty: 3,
    basedOn: 'A logikai szita elve három halmazra',
    problem: `Egy 60 fős évfolyamon minden diák jár legalább egy szakkörre a matematika ($M$), fizika ($F$) és informatika ($I$) közül. Tudjuk, hogy $|M| = 30$, $|F| = 26$, $|I| = 24$, és **pontosan két** szakkörre összesen 14-en járnak. Hányan járnak mindhárom szakkörre?`,
    steps: [
      { text: `Jelölje $e_1$ a pontosan 1, $e_2 = 14$ a pontosan 2, és $x$ a mindhárom szakkörre járók számát! Mivel mindenki jár legalább egyre, a három csoport együtt az egész évfolyam: $e_1 + 14 + x = 60 \\Rightarrow e_1 = 46 - x$.` },
      { text: `Ha összeadjuk a három szakkör létszámát ($30 + 26 + 24 = 80$), akkor a pontosan 1 szakkörre járókat egyszer, a pontosan 2-re járókat kétszer, a mindháromra járókat háromszor számoltuk:
$$
e_1 + 2e_2 + 3x = 80.
$$` },
      { text: `Behelyettesítve $e_1 = 46 - x$ és $e_2 = 14$: $(46 - x) + 28 + 3x = 80 \\Rightarrow 74 + 2x = 80 \\Rightarrow 2x = 6 \\Rightarrow x = 3$. (Ellenőrzés: $e_1 = 43$, $e_2 = 14$, $x = 3$; összegük $60$, létszámok összege $43 + 28 + 9 = 80$ ✓.)` },
    ],
    answer: `3-an járnak mindhárom szakkörre.`,
  },

  // ── Emelt szintű feladatok ─────────────────────────────────
  { type: 'section', title: 'Emelt szintű feladatok', levels: EMELT },
  {
    type: 'example',
    title: 'Halmazkifejezés algebrai egyszerűsítése',
    difficulty: 2,
    basedOn: 'A halmazműveletek algebrai tulajdonságai',
    levels: EMELT,
    problem: `Egyszerűsítsd a következő halmazkifejezést a halmazműveletek algebrai tulajdonságai segítségével:
$$
\\big((A \\setminus B) \\cup (A \\cap B)\\big) \\cap (\\overline{A} \\cup B).
$$`,
    steps: [
      { text: `Írjuk át a különbséget metszetre ($A \\setminus B = A \\cap \\overline{B}$), majd emeljük ki $A$-t a disztributivitással:
$$
(A \\cap \\overline{B}) \\cup (A \\cap B) = A \\cap (\\overline{B} \\cup B) = A \\cap U = A.
$$` },
      { text: `Ezzel a teljes kifejezés $A \\cap (\\overline{A} \\cup B)$ alakra egyszerűsödött. Alkalmazzuk újra a disztributivitást:
$$
A \\cap (\\overline{A} \\cup B) = (A \\cap \\overline{A}) \\cup (A \\cap B) = \\emptyset \\cup (A \\cap B) = A \\cap B.
$$` },
    ],
    answer: `A kifejezés $A \\cap B$-vel egyenlő.`,
  },
  {
    type: 'example',
    title: 'Halmazazonosság bizonyítása két módszerrel',
    difficulty: 3,
    basedOn: 'De Morgan-azonosságok és bizonyításuk',
    levels: EMELT,
    problem: `Bizonyítsd be, hogy bármely $A, B, C$ halmazokra teljesül:
$$
A \\setminus (B \\cup C) = (A \\setminus B) \\cap (A \\setminus C)!
$$`,
    figure: <DeMorganDiagram variant="union" />,
    steps: [
      { text: `**1. módszer (elemmódszer):** Legyen $x \\in U$ tetszőleges elem:
$$
\\begin{aligned}
x \\in A \\setminus (B \\cup C) &\\iff x \\in A \\text{ és } x \\notin (B \\cup C) \\\\
&\\iff x \\in A \\text{ és } (x \\notin B \\text{ és } x \\notin C) \\\\
&\\iff (x \\in A \\text{ és } x \\notin B) \\text{ és } (x \\in A \\text{ és } x \\notin C) \\\\
&\\iff x \\in (A \\setminus B) \\cap (A \\setminus C).
\\end{aligned}
$$` },
      { text: `**2. módszer (algebrai, De Morgannal):**
$$
A \\setminus (B \\cup C) = A \\cap \\overline{B \\cup C} = A \\cap (\\overline{B} \\cap \\overline{C}) = (A \\cap \\overline{B}) \\cap (A \\cap \\overline{C}) = (A \\setminus B) \\cap (A \\setminus C). \\quad \\blacksquare
$$` },
    ],
    answer: `Az azonosság minden $A, B, C$ halmazra igaz (elemmódszerrel és De Morgannal is bizonyítva).`,
  },
  {
    type: 'example',
    title: 'Hármas metszet minimuma (De Morgan + skatulya)',
    difficulty: 3,
    basedOn: 'Összetettebb szitás és szélsőérték-feladatok',
    levels: EMELT,
    problem: `Egy 100 fős felmérésben 82-en isznak kávét ($K$), 75-en teát ($T$), 68-an kakaót ($C$). **Legalább** hányan isszák mindhárom italt? Mutasd meg azt is, hogy a kapott érték elérhető!`,
    steps: [
      { text: `Térjünk át a komplementerekre (akik **nem** isszák az adott italt): $|\\overline{K}| = 100 - 82 = 18$, $|\\overline{T}| = 100 - 75 = 25$, $|\\overline{C}| = 100 - 68 = 32$.` },
      { text: `De Morgan szerint a „nem issza mindhármat” halmaz: $\\overline{K \\cap T \\cap C} = \\overline{K} \\cup \\overline{T} \\cup \\overline{C}$. Ennek elemszáma legfeljebb a három komplementer összege:
$$
|\\overline{K} \\cup \\overline{T} \\cup \\overline{C}| \\le 18 + 25 + 32 = 75.
$$` },
      { text: `Ezért $|K \\cap T \\cap C| = 100 - |\\overline{K} \\cup \\overline{T} \\cup \\overline{C}| \\ge 100 - 75 = 25$.` },
      { text: `**Elérhetőség:** ha a 3 komplementer páronként diszjunkt — 18 fő csak kávét nem iszik, 25 fő csak teát nem, 32 fő csak kakaót nem, a maradék 25 fő pedig mindhármat issza —, akkor $18 + 25 + 32 + 25 = 100$, és $|K| = 82$, $|T| = 75$, $|C| = 68$ pontosan teljesül ✓.` },
    ],
    answer: `Legalább 25-en isszák mindhárom italt.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'A Venn-diagram kívülről befelé töltése',
    levels: KOZEP,
    wrong: `„20-an tanulnak angolt, 15-en németet, 7-en mindkettőt → a csak angol részbe 20-at, a közösbe 7-et, a csak németbe 15-öt írok, összesen 42 fő.”`,
    why: `A 20 angolos **már tartalmazza** a 7 mindkét nyelvet tanulót! Ha 20-at írsz a „csak angol” részbe, az egész $A$ körben $20 + 7 = 27$ fő lesz 20 helyett.`,
    right: `Mindig **belülről kifelé** tölts: a közösbe 7, a „csak angol” részbe $20 - 7 = 13$, a „csak német” részbe $15 - 7 = 8$.`,
  },
  {
    type: 'mistake',
    title: 'Hármas szitánál mínusz a hármas metszet előtt',
    wrong: `„$|A \\cup B \\cup C| = |A| + |B| + |C| - |A \\cap B| - |A \\cap C| - |B \\cap C| - |A \\cap B \\cap C|$.”`,
    why: `A hármas metszetet a 3 halmaz összeadásakor $+3$-szor számoltuk, a 3 páros metszet levonásakor $-3$-szor vontuk le, így $0$-szor maradt. Ha még egyszer levonod, $-1$-szer szerepel!`,
    right: `A szitában az előjelek **váltakoznak**: egyesek $+$, párosak $-$, **hármas metszet $+$** ($+|A \\cap B \\cap C|$).`,
  },
  {
    type: 'mistake',
    title: 'Oszthatóságnál a szorzat használata az lkkt helyett',
    levels: KOZEP,
    wrong: `„A 4-gyel és 6-tal is osztható számok a $4 \\cdot 6 = 24$-gyel osztható számok.”`,
    why: `A 12 és a 36 is osztható 4-gyel és 6-tal is, pedig nem osztható 24-gyel! Csak relatív prím számoknál egyezik meg a szorzat a legkisebb közös többszörössel.`,
    right: `Mindig a **legkisebb közös többszöröst** vedd: $\\text{lkkt}(4; 6) = 12$.`,
  },
  {
    type: 'mistake',
    title: 'Intervallum különbségénél a végpont elrontása',
    wrong: `„$A = [1; 5]$ és $B = [3; 7]$, tehát $A \\setminus B = [1; 3]$.”`,
    why: `A $3$ benne van $B$-ben, ezért amikor kivonjuk $B$-t, a $3$-at is ki kell venni! A nyílt/zárt zárójel mindig megfordul a kivont halmaz határán.`,
    right: `$A \\setminus B = [1; 3)$, mert $3 \\in B$, így $3 \\notin A \\setminus B$.`,
  },
  {
    type: 'mistake',
    title: 'De Morgan-azonosságnál a műveleti jel megfordításának elmaradása',
    levels: EMELT,
    wrong: `„$\\overline{A \\cup B} = \\overline{A} \\cup \\overline{B}$.”`,
    why: `Az $\\overline{A} \\cup \\overline{B}$ tartalmazza a „csak $A$” és a „csak $B$” elemeket is (hiszen ami csak $A$-ban van, az benne van $\\overline{B}$-ben!), míg $\\overline{A \\cup B}$ kizárólag a két körön kívüli elemeket tartalmazza.`,
    right: `A komplementer szétbontásakor **megfordul a jel**: $\\overline{A \\cup B} = \\overline{A} \\cap \\overline{B}$ és $\\overline{A \\cap B} = \\overline{A} \\cup \\overline{B}$.`,
  },

  // ── Így jöhet az érettségin ────────────────────────────────
  { type: 'section', title: 'Így jöhet az érettségin' },
  {
    type: 'exam-task',
    title: 'Halmazműveletek alaphalmazon (I. rész)',
    points: 4,
    levels: KOZEP,
    problem: `Az $U = \\{1; 2; 3; 4; 5; 6; 7; 8; 9; 10; 11; 12\\}$ alaphalmazon legyen $A$ a páros számok halmaza, $B$ pedig a $3$-mal osztható számok halmaza.
a) Sorold fel az $A \\cap B$ és a $B \\setminus A$ halmaz elemeit! (2 pont)
b) Hány eleme van a $\\overline{A \\cup B}$ halmaznak? (2 pont)`,
    steps: [
      { text: `$A = \\{2; 4; 6; 8; 10; 12\\}$ ($|A| = 6$) és $B = \\{3; 6; 9; 12\\}$ ($|B| = 4$).` },
      { text: `**a)** $A \\cap B = \\{6; 12\\}$ (a 6-tal osztható számok), $B \\setminus A = \\{3; 9\\}$ (a 3-mal osztható páratlan számok).` },
      { text: `**b)** A logikai szita szerint $|A \\cup B| = 6 + 4 - 2 = 8$, így $|\\overline{A \\cup B}| = 12 - 8 = 4$ (elemei: $\\{1; 5; 7; 11\\}$).` },
    ],
    answer: `a) $A \\cap B = \\{6; 12\\}$, $B \\setminus A = \\{3; 9\\}$; b) $4$ eleme van.`,
    scoring: [
      `a) 2 pont: 1 pont $A \\cap B = \\{6; 12\\}$, 1 pont $B \\setminus A = \\{3; 9\\}$. *Ha a vizsgázó a $B \\setminus A$ helyett $A \\setminus B$-t adja meg, a 2. pont nem jár.*`,
      `b) 2 pont: 1 pont $|A \\cup B| = 8$ (vagy az elemek helyes felsorolása), 1 pont $|\\overline{A \\cup B}| = 4$. *A 2 pont indoklás nélkül is jár, ha a $\\{1; 5; 7; 11\\}$ halmaz elemei helyesen szerepelnek.*`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Fakultációválasztás (II. rész, 3 halmaz)',
    points: 12,
    levels: KOZEP,
    problem: `Egy 36 fős gimnáziumi osztályban három fakultációra lehetett jelentkezni: biológia ($B$), kémia ($K$) és fizika ($F$).
- 18-an választották a biológiát, 15-en a kémiát, 12-en a fizikát.
- 7-en választották a biológiát és a kémiát, 5-en a biológiát és a fizikát, 4-en a kémiát és a fizikát.
- 2-en mindhárom fakultációt választották.
a) Készítsd el és töltsd ki a 3 halmazhoz tartozó Venn-diagramot! (4 pont)
b) Hányan nem választottak egyetlen fakultációt sem a három közül? (2 pont)
c) Hányan választottak pontosan egy, illetve pontosan két fakultációt? (3 pont)
d) Az osztályból véletlenszerűen kiválasztunk egy tanulót. Mennyi a valószínűsége, hogy pontosan egy fakultációra jár? (3 pont)`,
    steps: [
      {
        text: `**a)** Belülről kifelé:
- mindhárom ($B \\cap K \\cap F$): $2$;
- csak $B$ és $K$: $7 - 2 = 5$; csak $B$ és $F$: $5 - 2 = 3$; csak $K$ és $F$: $4 - 2 = 2$;
- csak $B$: $18 - (5 + 3 + 2) = 8$; csak $K$: $15 - (5 + 2 + 2) = 6$; csak $F$: $12 - (3 + 2 + 2) = 5$.`,
        figure: (
          <VennThreeRegions
            labelA="Biológia (18)"
            labelB="Kémia (15)"
            labelC="Fizika (12)"
            labelU="Osztály (36)"
            onlyA="8"
            onlyB="6"
            onlyC="5"
            abOnly="5"
            acOnly="3"
            bcOnly="2"
            abc="2"
            outside="5"
          />
        ),
      },
      { text: `**b)** A legalább egy fakultációt választók száma: $8 + 6 + 5 + 5 + 3 + 2 + 2 = 31$ (szitával: $18 + 15 + 12 - 7 - 5 - 4 + 2 = 31$ ✓). Egyiket sem választotta: $36 - 31 = 5$ fő.` },
      { text: `**c)** Pontosan egy fakultáció: $8 + 6 + 5 = 19$ fő. Pontosan kettő: $5 + 3 + 2 = 10$ fő. (Ellenőrzés: $19 + 10 + 2 + 5 = 36$ ✓.)` },
      { text: `**d)** $P = \\dfrac{19}{36} \\approx 0{,}5278$ (kb. $52{,}8\\%$).` },
    ],
    answer: `a) lásd a Venn-diagramot; b) 5 fő; c) 19 fő pontosan egyet, 10 fő pontosan kettőt; d) $\\frac{19}{36} \\approx 0{,}53$.`,
    scoring: [
      `a) 4 pont: 1 pont a hármas metszet ($2$) helyes elhelyezéséért; 1 pont a három „csak kettő” tartományért ($5; 3; 2$); 2 pont a három „csak egy” tartományért ($8; 6; 5$; 1 hiba esetén 1 pont).`,
      `b) 2 pont: 1 pont az unió elemszámáért ($31$, akár diagramról összeadva, akár szitával), 1 pont a $36 - 31 = 5$ válaszért.`,
      `c) 3 pont: 1 pont a pontosan egyet választók összegzéséért ($19$), 1 pont a pontosan kettőt választókért ($10$), 1 pont a hibátlan számolásért és válaszért.`,
      `d) 3 pont: 1 pont a kedvező ($19$) és összes ($36$) eset azonosításáért, 1 pont a hányados felírásáért, 1 pont a végeredményért ($\\frac{19}{36}$ vagy $0{,}53$). *Előző részből hozott hibás kedvező esetszámmal a helyes továbbszámolás teljes pontot ér.*`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Paraméteres 3-halmazos Venn-diagram',
    points: 14,
    levels: EMELT,
    problem: `Egy 80 fős sporttáborban három edzésfajta van: atlétika ($A$), birkózás ($B$) és cselgáncs ($C$). Tudjuk, hogy $|A| = 42$, $|B| = 38$, $|C| = 30$, továbbá $|A \\cap B| = 15$, $|A \\cap C| = 12$, $|B \\cap C| = 10$. Jelölje $x$ a mindhárom edzésre járók számát!
a) Fejezd ki $x$-szel a Venn-diagram mind a 8 diszjunkt tartományát! (5 pont)
b) Határozd meg $x$ összes lehetséges értékét! (4 pont)
c) Mennyi $x$, ha a pontosan egy edzésre járók száma 23-mal több, mint a pontosan két edzésre járók száma? (5 pont)`,
    steps: [
      { text: `**a)** Belülről kifelé:
- mindhárom: $x$;
- csak $A, B$: $15 - x$; csak $A, C$: $12 - x$; csak $B, C$: $10 - x$;
- csak $A$: $42 - (15 - x) - (12 - x) - x = 15 + x$;
- csak $B$: $38 - (15 - x) - (10 - x) - x = 13 + x$;
- csak $C$: $30 - (12 - x) - (10 - x) - x = 8 + x$;
- unió: $42 + 38 + 30 - (15 + 12 + 10) + x = 73 + x$, így a külső tartomány: $80 - (73 + x) = 7 - x$.` },
      { text: `**b)** Minden tartomány nemnegatív egész szám: $x \\ge 0$, $15 - x \\ge 0$, $12 - x \\ge 0$, $10 - x \\ge 0$, $7 - x \\ge 0$ (a $15+x$, $13+x$, $8+x$ automatikusan pozitívak). A legszigorúbb korlátok: $0 \\le x \\le 7$, tehát $x \\in \\{0; 1; 2; 3; 4; 5; 6; 7\\}$.` },
      { text: `**c)** Pontosan egy edzésre jár: $(15 + x) + (13 + x) + (8 + x) = 36 + 3x$. Pontosan kettőre: $(15 - x) + (12 - x) + (10 - x) = 37 - 3x$.
A feltétel: $(36 + 3x) - (37 - 3x) = 23 \\Rightarrow 6x - 1 = 23 \\Rightarrow 6x = 24 \\Rightarrow x = 4$. Ez beleesik a $[0; 7]$ tartományba ✓.` },
    ],
    answer: `a) $x$; $15-x, 12-x, 10-x$; $15+x, 13+x, 8+x$; kívül $7-x$; b) $x \\in \\{0; 1; 2; 3; 4; 5; 6; 7\\}$; c) $x = 4$.`,
    scoring: [
      `a) 5 pont: 1 pont a három „csak kettő” kifejezésért; 2 pont a három „csak egy” kifejezésért ($15+x$, $13+x$, $8+x$); 2 pont az unió ($73+x$) és a külső tartomány ($7-x$) helyes felírásáért.`,
      `b) 4 pont: 1 pont annak kimondásáért, hogy minden tartomány $\\ge 0$ és $x$ egész; 1 pont az alsó korlátért ($x \\ge 0$); 1 pont a legszigorúbb felső korlátért ($7 - x \\ge 0 \\Rightarrow x \\le 7$); 1 pont a teljes megoldáshalmaz megadásáért.`,
      `c) 5 pont: 1 pont a „pontosan egy” ($36 + 3x$) és 1 pont a „pontosan kettő” ($37 - 3x$) kifejezéséért; 1 pont az egyenlet felírásáért; 1 pont az $x = 4$ megoldásért; 1 pont a feltételek (korlátok) ellenőrzéséért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'De Morgan, egyszerűsítés és összetett szita',
    points: 15,
    levels: EMELT,
    problem: `a) Igazold elemmódszerrel, hogy bármely $A, B \\subseteq U$ halmazokra $\\overline{A \\cap B} = \\overline{A} \\cup \\overline{B}$! (5 pont)
b) Egyszerűsítsd a $\\overline{\\overline{A} \\cup (A \\cap \\overline{B})}$ halmazkifejezést a műveleti tulajdonságok segítségével! (5 pont)
c) Hány olyan $1$ és $300$ közötti egész szám van, amely osztható $3$-mal vagy $5$-tel, de **nem** osztható $4$-gyel? (5 pont)`,
    steps: [
      { text: `**a)** Legyen $x \\in U$ tetszőleges:
$$
x \\in \\overline{A \\cap B} \\iff x \\notin A \\cap B \\iff (x \\notin A \\text{ vagy } x \\notin B) \\iff (x \\in \\overline{A} \\text{ vagy } x \\in \\overline{B}) \\iff x \\in \\overline{A} \\cup \\overline{B}. \\quad \\blacksquare
$$` },
      { text: `**b)** De Morgan-azonossággal, kettős komplementerrel és disztributivitással:
$$
\\overline{\\overline{A} \\cup (A \\cap \\overline{B})} = \\overline{\\overline{A}} \\cap \\overline{A \\cap \\overline{B}} = A \\cap (\\overline{A} \\cup B) = (A \\cap \\overline{A}) \\cup (A \\cap B) = \\emptyset \\cup (A \\cap B) = A \\cap B.
$$` },
      { text: `**c)** Jelölje $H_k$ az $1..300$-beli $k$-val osztható számok halmazát! A keresett halmaz $(H_3 \\cup H_5) \\setminus H_4$.
- $|H_3 \\cup H_5| = |H_3| + |H_5| - |H_{15}| = 100 + 60 - 20 = 140$.
- Ebből levonjuk a $4$-gyel is oszthatókat: $(H_3 \\cup H_5) \\cap H_4 = H_{12} \\cup H_{20}$, melynek elemszáma $|H_{12}| + |H_{20}| - |H_{60}| = 25 + 15 - 5 = 35$.
- Végeredmény: $140 - 35 = 105$.` },
    ],
    answer: `a) elemmódszerrel bizonyítva; b) $A \\cap B$; c) $105$ ilyen szám van.`,
    scoring: [
      `a) 5 pont: 1 pont a tetszőleges $x \\in U$ felvételéért; 1 pont a komplementer definíciójának alkalmazásáért; 2 pont az „és” tagadásának („vagy”) helyes indoklásáért; 1 pont az ekvivalencia kétirányúságának lezárásáért. *A két irány külön ($\\subseteq$ és $\\supseteq$) igazolása is teljes értékű.*`,
      `b) 5 pont: 2 pont az első De Morgan-lépésért; 1 pont a második De Morgan és kettős komplementer alkalmazásáért ($A \\cap (\\overline{A} \\cup B)$); 1 pont a disztributivitásért; 1 pont az $A \\cap B$ végeredményért.`,
      `c) 5 pont: 2 pont $|H_3 \\cup H_5| = 140$ kiszámításáért; 1 pont a kivonandó halmaz felírásáért ($H_{12} \\cup H_{20}$); 1 pont $|H_{12} \\cup H_{20}| = 35$ (figyelve az $\\text{lkkt}(12;20)=60$-ra!); 1 pont a $105$ végeredményért. *A teljes 3-halmazos szitával ($|H_3 \\cup H_5 \\cup H_4| - |H_4| = 180 - 75 = 105$) adott megoldás is teljes pontszámot ér.*`,
    ],
  },
];
