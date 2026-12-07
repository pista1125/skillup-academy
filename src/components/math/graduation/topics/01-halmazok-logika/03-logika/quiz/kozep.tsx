import type { PracticeQuizSet } from '../../../../types';
import { LogicGateChain, MissingTruthRow, NumberLineNegation, QuizVennLogic } from './kozep-figures';

/**
 * 1.3 Matematikai logika – középszintű gyakorló kvíz (érettségi).
 * easy: állítás-e, egyszerű tagadás, ÉS/VAGY/implikáció/ekvivalencia alapértékei, egyszerű igaz/hamis;
 * medium: kvantorok tagadása, ellenpéldák, összetett kifejezések adott értékekkel, igazságtáblázat;
 * hard: visszafejtés, több feltétel kombinálása, alaphalmaz-függő kvantorok, szöveges érettségi helyzetek.
 */

export const logikaQuizKozep: PracticeQuizSet = {
  easy: [
    {
      id: 'log-k-e-1',
      question: `Az alábbiak közül melyik **nem** matematikai állítás?`,
      options: [
        '„A 21 prímszám.”',
        '„$x^2 - 4 = 0$”',
        '„Minden négyzetnek négy egyenlő oldala van.”',
        '„$3 + 5 = 9$”',
      ],
      correctAnswer: 1,
      explanation: `Az „$x^2 - 4 = 0$” változót tartalmazó **nyitott mondat**: amíg nem adjuk meg $x$ értékét (vagy kvantort), nem dönthető el, hogy igaz-e vagy hamis. A „21 prímszám” és a „$3+5=9$” hamis, de egyértelműen eldönthető állítások; a négyzetre vonatkozó állítás igaz.`,
      questionTypeBadge: 'Állítás-e?',
    },
    {
      id: 'log-k-e-2',
      question: `Az ábrán a valós $x$ számokra vonatkozó $x \\ge 3$ feltétel látható. Mi ennek a feltételnek a **tagadása**?`,
      options: ['$x \\le 3$', '$x > 3$', '$x < 3$', '$x \\ne 3$'],
      correctAnswer: 2,
      explanation: `A számegyenesen az $x \\ge 3$ pontos maradéka az **$x < 3$** félegyenes (a 3 már nem tartozik bele). Az $x \\le 3$ hibás, mert $x = 3$-ra mindkettő igaz lenne; az $x \\ne 3$ csak a 3-at zárja ki, de $x = 5$-re is igaz maradna; az $x > 3$ pedig az eredeti része.`,
      questionTypeBadge: 'Egyenlőtlenség tagadása',
      figure: <NumberLineNegation boundary={3} closed={true} dir="right" label="x ≥ 3" />,
    },
    {
      id: 'log-k-e-3',
      question: `Ha $A$ **igaz (I)** és $B$ **hamis (H)**, mi az $A \\land B$ („$A$ és $B$”) állítás igazságértéke?`,
      options: ['Igaz (I)', 'Hamis (H)', 'Nem dönthető el', 'Csak akkor hamis, ha mindkettő hamis'],
      correctAnswer: 1,
      explanation: `A konjunkció ($A \\land B$) **csak akkor igaz**, ha mindkét tagja igaz. Mivel $B$ hamis, $I \\land H =$ **Hamis (H)**. A „csak akkor hamis, ha mindkettő hamis” a diszjunkcióra ($A \\lor B$) igaz, nem az „és”-re.`,
      questionTypeBadge: 'Konjunkció (és)',
    },
    {
      id: 'log-k-e-4',
      question: `Milyen igazságértékű az alábbi összetett állítás? *„A 12 páros **vagy** osztható 3-mal.”*`,
      options: [
        'Igaz, mert a matematikai „vagy” megengedő.',
        'Hamis, mert mindkét tulajdonság teljesül rá.',
        'Hamis, mert a 12 nem páratlan.',
        'Nem állítás.',
      ],
      correctAnswer: 0,
      explanation: `A 12 páros (I) és osztható 3-mal is (I). A matematikában a sima „vagy” ($\\lor$) **megengedő**, tehát $I \\lor I =$ **Igaz**. Az első opció a kizáró „vagy” téves alkalmazása.`,
      questionTypeBadge: 'Diszjunkció (vagy)',
    },
    {
      id: 'log-k-e-5',
      question: `Melyik esetben **hamis** az $A \\Rightarrow B$ („ha $A$, akkor $B$”) implikáció?`,
      options: [
        'Ha $A$ hamis és $B$ igaz.',
        'Ha $A$ hamis és $B$ hamis.',
        'Ha $A$ igaz és $B$ hamis.',
        'Ha $A$ igaz és $B$ igaz.',
      ],
      correctAnswer: 2,
      explanation: `Az implikáció **egyetlen** esetben hamis: ha az előtag ($A$) **igaz**, az utótag ($B$) pedig **hamis** ($I \\Rightarrow H$). Minden más esetben (így hamis előtag esetén is!) igaz.`,
      questionTypeBadge: 'Implikáció',
    },
    {
      id: 'log-k-e-6',
      question: `Ha $A$ **hamis (H)** és $B$ **hamis (H)**, mi az $A \\Leftrightarrow B$ („$A$ akkor és csak akkor, ha $B$”) ekvivalencia igazságértéke?`,
      options: ['Igaz (I)', 'Hamis (H)', 'Azonos az $A \\lor B$ értékével', 'Nem értelmezhető'],
      correctAnswer: 0,
      explanation: `Az ekvivalencia akkor igaz, ha a két oldal **azonos igazságértékű** (I–I vagy H–H). Mivel mindkettő hamis, $H \\Leftrightarrow H =$ **Igaz (I)**. Az $A \\lor B$ értéke itt H lenne, tehát nem azonos vele.`,
      questionTypeBadge: 'Ekvivalencia',
    },
    {
      id: 'log-k-e-7',
      question: `Mi a tagadása az alábbi állításnak? *„A dobozban legalább 5 golyó van.”*`,
      options: [
        '„A dobozban legfeljebb 5 golyó van.”',
        '„A dobozban pontosan 4 golyó van.”',
        '„A dobozban legfeljebb 4 golyó van (kevesebb mint 5).”',
        '„A dobozban több mint 5 golyó van.”',
      ],
      correctAnswer: 2,
      explanation: `A „legalább 5” jelentése $n \\ge 5$. Ennek tagadása $n < 5$, ami egész számoknál **legfeljebb 4** ($0, 1, 2, 3$ vagy $4$). A „legfeljebb 5” hibás, mert az 5 mindkettőbe beleesne; a „pontosan 4” pedig kihagyja a $0, 1, 2, 3$ eseteket.`,
      questionTypeBadge: 'Szöveges tagadás',
    },
    {
      id: 'log-k-e-8',
      question: `Milyen igazságértékű az alábbi állítás? *„Ha $2 \\cdot 3 = 7$, akkor $10$ páratlan szám.”*`,
      options: [
        'Hamis, mert mindkét fele hamis.',
        'Igaz, mert hamis előtagú implikáció mindig igaz.',
        'Hamis, mert $10$ páros.',
        'Nem dönthető el.',
      ],
      correctAnswer: 1,
      explanation: `Az előtag ($2 \\cdot 3 = 7$) **H**, az utótag ($10$ páratlan) **H**. Az implikáció táblázata szerint $H \\Rightarrow H =$ **Igaz**. Az első és harmadik válasz a leggyakoribb csapda: az implikációt összekeverik a konjunkcióval vagy csak az utótagot nézik.`,
      questionTypeBadge: 'Hamis előtag',
    },
    {
      id: 'log-k-e-9',
      question: `Az alábbiak közül melyik állítás **igaz**?`,
      options: [
        '„Minden prímszám páratlan.”',
        '„Van olyan negatív szám, amelynek a négyzete negatív.”',
        '„Van olyan háromszög, amelynek belső szögei összege $200^\\circ$.”',
        '„Minden négyzet téglalap.”',
      ],
      correctAnswer: 3,
      explanation: `Minden négyzetnek négy derékszöge van, tehát minden négyzet téglalap (**I**). Az első hamis (ellenpélda: $2$ páros prím); a második hamis (valós szám négyzete mindig $\\ge 0$); a negyedik hamis (háromszög szögeinek összege mindig $180^\\circ$).`,
      questionTypeBadge: 'Igaz vagy hamis?',
    },
    {
      id: 'log-k-e-10',
      question: `Ha egy $A$ állítás hamis, akkor mi a **$\\neg(\\neg A)$** állítás igazságértéke?`,
      options: ['Igaz (I)', 'Hamis (H)', 'Attól függ, miről szól $A$', 'Mindig igaz'],
      correctAnswer: 1,
      explanation: `A kettős tagadás visszaadja az eredeti igazságértéket: $\\neg H = I$, majd $\\neg I = H$. Tehát $\\neg(\\neg A) \\equiv A$, itt **Hamis (H)**.`,
      questionTypeBadge: 'Kettős tagadás',
    },
  ],

  medium: [
    {
      id: 'log-k-m-1',
      question: `Mi a helyes tagadása az alábbi állításnak? *„Minden 3-mal osztható szám páratlan.”*`,
      options: [
        '„Egyik 3-mal osztható szám sem páratlan.”',
        '„Minden 3-mal osztható szám páros.”',
        '„Van olyan 3-mal osztható szám, amely nem páratlan (azaz páros).”',
        '„Van olyan nem 3-mal osztható szám, amely páros.”',
      ],
      correctAnswer: 2,
      explanation: `Kvantor tagadásakor a „minden” átfordul **„van olyan”**-ra, és a tulajdonságot tagadjuk („páratlan” → „nem páratlan / páros”), miközben az alaphalmaz („3-mal osztható szám”) változatlan marad! Az első két opció az „egyik sem” csapda (mindkettő hamis, ahogy az eredeti is); a negyedik az alaphalmazt is elrontja.`,
      questionTypeBadge: 'Kvantor tagadása',
    },
    {
      id: 'log-k-m-2',
      question: `Mi a helyes tagadása az alábbi állításnak? *„Van olyan diák az osztályban, aki szemüveges.”*`,
      options: [
        '„Van olyan diák az osztályban, aki nem szemüveges.”',
        '„Az osztályban egyetlen diák sem szemüveges (minden diák nem szemüveges).”',
        '„Minden diák szemüveges.”',
        '„Legalább két diák szemüveges.”',
      ],
      correctAnswer: 1,
      explanation: `A „van olyan $x$, amelyre $P(x)$” tagadása: „minden $x$-re $\\neg P(x)$”, azaz **egyetlen diák sem szemüveges**. Az első opció hibás, mert egy osztályban egyszerre lehet szemüveges és nem szemüveges diák is (így mindkét mondat igaz lenne).`,
      questionTypeBadge: '„Van olyan” tagadása',
    },
    {
      id: 'log-k-m-3',
      question: `Az ábrán egy igazságtáblázat látható a $\\neg A \\lor B$ kifejezéshez. Mi kerül a **?** helyére (a 2. sorba, ahol $A = I, B = H$)?`,
      options: ['I', 'H', 'Nem dönthető el', 'Mindkettő lehetséges'],
      correctAnswer: 1,
      explanation: `Ha $A = I$ és $B = H$, akkor $\\neg A = H$, így $\\neg A \\lor B = H \\lor H =$ **H**. (Észrevehetjük, hogy $\\neg A \\lor B$ táblázata I, H, I, I — pontosan megegyezik az $A \\Rightarrow B$ implikációval!)`,
      questionTypeBadge: 'Igazságtáblázat',
      figure: <MissingTruthRow exprHeader="¬A ∨ B" values={['I', '?', 'I', 'I']} />,
    },
    {
      id: 'log-k-m-4',
      question: `Az ábrán látható logikai láncban $A = I$ és $B = H$. Először $A$-t tagadjuk ($\\neg A$), majd az eredményt **VAGY ($\\lor$)** művelettel összekapcsoljuk $B$-vel. Mi jelenik meg a **?** kimeneten?`,
      options: ['I', 'H', 'Csak ha $B$ is igaz', 'Nem értelmezhető'],
      correctAnswer: 1,
      explanation: `$A = I \\implies \\neg A = H$. Ezután $H \\lor B = H \\lor H =$ **H**. Aki az „I” választ jelöli, az elfelejtette elvégezni a $\\neg$ tagadást $A$-n, vagy az „I és H” helyett tévesen I-t kapott.`,
      questionTypeBadge: 'Logikai lánc',
      figure: <LogicGateChain aVal="I" bVal="H" topOp="¬A" finalOp="∨ (vagy)" />,
    },
    {
      id: 'log-k-m-5',
      question: `Melyik szám **ellenpélda** az alábbi hamis állítás cáfolatára? *„Minden 4-gyel osztható pozitív egész szám osztható 8-cal is.”*`,
      options: ['$16$', '$10$', '$12$', '$8$'],
      correctAnswer: 2,
      explanation: `Az ellenpéldának teljesítenie kell a feltételt ($4 \\mid n$), de el kell rontania a következményt ($8 \\nmid n$). A **$12$** osztható 4-gyel, de nem osztható 8-cal! A $16$ és $8$ mindkettővel osztható (nem ellenpélda); a $10$ pedig még 4-gyel sem osztható, így nem is tartozik a vizsgált körbe.`,
      questionTypeBadge: 'Ellenpélda',
    },
    {
      id: 'log-k-m-6',
      question: `Ha $A = I$, $B = H$ és $C = H$, mi az **$(A \\land \\neg B) \\Rightarrow C$** állítás igazságértéke?`,
      options: ['Igaz (I)', 'Azonos $A \\lor C$-vel', 'Nem dönthető el', 'Hamis (H)'],
      correctAnswer: 3,
      explanation: `Számoljunk belülről kifelé: $\\neg B = I$, ezért $A \\land \\neg B = I \\land I = I$. Az implikáció így $I \\Rightarrow C = I \\Rightarrow H =$ **Hamis (H)**. Aki I-t kap, az vagy a $\\neg B$-t tévesztette el, vagy $I \\Rightarrow H$-t igaznak vette.`,
      questionTypeBadge: 'Összetett kiértékelés',
    },
    {
      id: 'log-k-m-7',
      question: `Hány sora van egy **3 különböző alapállítást** ($A, B, C$) tartalmazó igazságtáblázatnak?`,
      options: ['$6$', '$8$', '$9$', '$3$'],
      correctAnswer: 1,
      explanation: `$n$ alapállítás esetén $2^n$ kombináció létezik, tehát 3 állításnál $2^3 =$ **8** sor. A 6 a $2 \\cdot 3$ téves képletből, a 9 a $3^2$-ből, a 3 pedig az alapállítások számából jön.`,
      questionTypeBadge: 'Igazságtáblázat mérete',
    },
    {
      id: 'log-k-m-8',
      question: `Az alábbi négyzet- és négyszög-állítások közül melyik **hamis**?`,
      options: [
        '„Minden négyzet rombusz.”',
        '„Van olyan trapéz, amely téglalap.”',
        '„Ha egy négyszög átlói merőlegesek, akkor négyzet.”',
        '„Minden paralelogramma szemközti oldalai egyenlők.”',
      ],
      correctAnswer: 2,
      explanation: `A *„Ha egy négyszög átlói merőlegesek, akkor négyzet”* **hamis**: ellenpélda egy általános deltoid vagy egy nem derékszögű rombusz (átlói merőlegesek, mégsem négyzet). A másik három mind igaz (a téglalap speciális trapéz is).`,
      questionTypeBadge: 'Geometriai állítások',
    },
    {
      id: 'log-k-m-9',
      question: `Melyik állítás **igaz** a valós számok halmazán?`,
      options: [
        '„Minden $x$-re $x^2 > 0$.”',
        '„Van olyan $x$, amelyre $x^2 + 1 = 0$.”',
        '„Minden $x$-re $x^2 + 1 > 0$.”',
        '„Minden $x$-re $|x| > 0$.”',
      ],
      correctAnswer: 2,
      explanation: `Mivel minden valós $x$-re $x^2 \\ge 0$, ezért $x^2 + 1 \\ge 1 > 0$ mindig **igaz**. Az első és negyedik $x = 0$-ra hamis ($0^2 = 0$, $|0| = 0$); a másodiknak nincs valós megoldása.`,
      questionTypeBadge: 'Kvantorok ℝ-en',
    },
    {
      id: 'log-k-m-10',
      question: `Az alábbi állításról tudjuk, hogy **hamis**: *„Péter magas és szemüveges.”* Melyik következtetés **biztosan igaz**?`,
      options: [
        'Péter nem magas, vagy nem szemüveges (legalább az egyik nem teljesül).',
        'Péter nem magas és nem is szemüveges.',
        'Péter magas, de nem szemüveges.',
        'Péter nem magas, de szemüveges.',
      ],
      correctAnswer: 0,
      explanation: `Egy „és” állítás akkor hamis, ha **legalább az egyik** tagja hamis — tehát Péter vagy nem magas, vagy nem szemüveges (lehet, hogy egyik sem, de nem biztos!). Az első opció túl erős (a két tagból csak az egyik is lehet hamis), a harmadik és negyedik pedig csak egy-egy esetet ragad ki.`,
      questionTypeBadge: '„És” tagadása',
    },
  ],

  hard: [
    {
      id: 'log-k-h-1',
      question: `A Venn-diagram egy 25 fős csoport angol- és némettanulását mutatja. Hány olyan tanuló van a csoportban, akire az *„Ha tanul angolul, akkor tanul németül”* ($A \\Rightarrow N$) állítás **igaz**?`,
      options: ['$7$', '$13$', '$17$', '$20$'],
      correctAnswer: 2,
      explanation: `Az $A \\Rightarrow N$ implikáció **csak** az $A = I, N = H$ (csak angolul tanulók) esetben hamis — ilyenek a diagramon **8**-an vannak. A többi tanulóra (7 mindkettőt, 6 csak németet, 4 egyiket sem) az implikáció **igaz**: $25 - 8 = 7 + 6 + 4 =$ **17** fő! A 7 csak az $A \\land N$ esetet számolja, a 13 kihagyja a külső 4 főt (pedig $H \\Rightarrow H = I$!).`,
      questionTypeBadge: 'Implikáció Venn-diagramon',
      figure: <QuizVennLogic leftLabel="Angol (A)" rightLabel="Német (N)" onlyLeft={8} both={7} onlyRight={6} outside={4} />,
    },
    {
      id: 'log-k-h-2',
      question: `Tudjuk, hogy az **$(A \\lor B) \\Rightarrow (A \\land C)$** állítás **hamis**, továbbá $A = I$. Mit mondhatunk biztosan $B$-ről és $C$-ről?`,
      options: [
        '$B = H$ és $C = H$.',
        '$C = H$, és $B$ lehet igaz is, hamis is.',
        '$B = I$ és $C = H$.',
        '$C = I$, és $B = H$.',
      ],
      correctAnswer: 1,
      explanation: `Az implikáció csak $I \\Rightarrow H$ esetén hamis. Mivel $A = I$, az előtag $A \\lor B = I \\lor B = I$ **bármilyen $B$ esetén**! Az utótagnak ($A \\land C = I \\land C$) hamisnak kell lennie, amiből **$C = H$** következik. Tehát $C$ biztosan hamis, $B$ viszont tetszőleges.`,
      questionTypeBadge: 'Visszafejtés',
    },
    {
      id: 'log-k-h-3',
      question: `Az ábrán egy 4 soros igazságtáblázat utolsó oszlopában két **?** szerepel a $(A \\Rightarrow B) \\land (B \\Rightarrow A)$ kifejezéshez. Mi a két hiányzó érték sorrendben (2. sor, majd 4. sor)?`,
      options: ['I, H', 'H, H', 'H, I', 'I, I'],
      correctAnswer: 2,
      explanation: `A 2. sorban ($A=I, B=H$): $(I \\Rightarrow H) \\land (H \\Rightarrow I) = H \\land I =$ **H**. A 4. sorban ($A=H, B=H$): $(H \\Rightarrow H) \\land (H \\Rightarrow H) = I \\land I =$ **I**. Tehát sorrendben **H, I** (ez pontosan az $A \\Leftrightarrow B$ ekvivalencia!).`,
      questionTypeBadge: 'Kétirányú implikáció',
      figure: <MissingTruthRow exprHeader="(A⇒B) ∧ (B⇒A)" values={['I', '?', 'H', '?']} />,
    },
    {
      id: 'log-k-h-4',
      question: `Melyik halmazon **igaz** a következő állítás? *„Minden $x$-re igaz, hogy ha $x > 0$, akkor $x \\ge 1$.”*`,
      options: [
        'A valós számok halmazán ($\\mathbb{R}$).',
        'A racionális számok halmazán ($\\mathbb{Q}$).',
        'Az egész számok halmazán ($\\mathbb{Z}$).',
        'Egyiken sem igaz.',
      ],
      correctAnswer: 2,
      explanation: `Az egész számok között a legkisebb pozitív szám az $1$, tehát ha $x \\in \\mathbb{Z}$ és $x > 0$, akkor biztosan $x \\ge 1$ (**Igaz**). $\\mathbb{Q}$-n és $\\mathbb{R}$-en ellenpélda pl. $x = 0{,}5$, amely pozitív, de kisebb $1$-nél.`,
      questionTypeBadge: 'Alaphalmaz szerepe',
    },
    {
      id: 'log-k-h-5',
      question: `Mi a tagadása a következő állításnak? *„Minden diák legalább egy idegen nyelvet tanul.”*`,
      options: [
        '„Egyik diák sem tanul idegen nyelvet.”',
        '„Van olyan diák, aki legfeljebb egy idegen nyelvet tanul.”',
        '„Van olyan diák, aki egyetlen idegen nyelvet sem tanul.”',
        '„Minden diák legfeljebb egy idegen nyelvet tanul.”',
      ],
      correctAnswer: 2,
      explanation: `„Minden” → „Van olyan”; „legalább egy” ($n \\ge 1$) tagadása „kevesebb mint egy”, vagyis **egyetlen … sem** ($n = 0$). Tehát: *„Van olyan diák, aki egyetlen idegen nyelvet sem tanul.”* A „legfeljebb egy” ($n \\le 1$) hibás, mert az $n = 1$ mindkettőbe beleesne!`,
      questionTypeBadge: 'Összetett kvantor-tagadás',
    },
    {
      id: 'log-k-h-6',
      question: `Az alábbi négy állítás közül **pontosan hány igaz** a természetes számok ($\\{0, 1, 2, \\dots\\}$) halmazán?
(1) Van olyan páros prímszám.
(2) Minden szám osztható önmagával.
(3) Ha egy szám osztható 4-gyel és 6-tal, akkor osztható 24-gyel.
(4) Van olyan szám, amelynek pontosan 3 pozitív osztója van.`,
      options: ['$1$', '$3$', '$4$', '$2$'],
      correctAnswer: 3,
      explanation: `(1) **Igaz** (a $2$ páros prím). (2) **Hamis** ($0$ nem osztója $0$-nak, mert $0$-val nem oszthatunk!). (3) **Hamis** (ellenpélda: $12$ osztható 4-gyel és 6-tal is, mégsem osztható 24-gyel; $\\operatorname{lkkt}(4,6)=12$). (4) **Igaz** (pl. $4$-nek az osztói: $1, 2, 4$, vagy $9$-nek: $1, 3, 9$). Összesen **2** igaz!`,
      questionTypeBadge: 'Igaz–hamis csokor',
    },
    {
      id: 'log-k-h-7',
      question: `Tudjuk, hogy az $A \\Rightarrow B$ állítás **igaz**, és a $\\neg B$ állítás is **igaz**. Melyik állítás **biztosan igaz**?`,
      options: ['$A$ igaz.', '$A$ hamis.', '$A \\lor B$ igaz.', '$A$ igazságértéke nem dönthető el.'],
      correctAnswer: 1,
      explanation: `Mivel $\\neg B = I$, ezért $B = H$. Ha $A$ igaz lenne, akkor $A \\Rightarrow B$ értéke $I \\Rightarrow H = H$ lenne, ami ellentmond annak, hogy $A \\Rightarrow B$ igaz. Ezért **$A$ biztosan hamis** (és $A \\lor B = H \\lor H = H$).`,
      questionTypeBadge: 'Logikai következtetés',
    },
    {
      id: 'log-k-h-8',
      question: `Egy állítás: *„Ha egy szám osztható 9-cel, akkor osztható 3-mal.”* Mi az igazságértéke ennek az állításnak a $n = 6$, $n = 9$ és $n = 5$ számokra sorrendben?`,
      options: ['I, I, I', 'H, I, H', 'H, I, I', 'I, I, H'],
      correctAnswer: 0,
      explanation: `- $n = 6$: $9 \\mid 6$ (H) $\\Rightarrow 3 \\mid 6$ (I) $=$ **I**!
- $n = 9$: $9 \\mid 9$ (I) $\\Rightarrow 3 \\mid 9$ (I) $=$ **I**!
- $n = 5$: $9 \\mid 5$ (H) $\\Rightarrow 3 \\mid 5$ (H) $=$ **I**!
Mivel a tétel minden egész számra igaz, mindhárom számra **I, I, I** értéket ad. A hibás opciók mind a hamis előtagot tévesztik el!`,
      questionTypeBadge: 'Implikáció konkrét számokra',
    },
    {
      id: 'log-k-h-9',
      question: `Három doboz (piros, kék, zöld) közül **pontosan egyben** van ajándék. A dobozokon lévő feliratok:
- Piros: „Az ajándék ebben a dobozban van.”
- Kék: „Az ajándék nem ebben a dobozban van.”
- Zöld: „Az ajándék nem a piros dobozban van.”
Ha a három felirat közül **pontosan egy igaz**, melyik dobozban van az ajándék?`,
      options: ['A piros dobozban.', 'A kék dobozban.', 'A zöld dobozban.', 'Nem dönthető el.'],
      correctAnswer: 1,
      explanation: `Próbáljuk ki a 3 esetet:
- Ha a **pirosban** van: Piros (I), Kék (I), Zöld (H) → 2 igaz (nem jó).
- Ha a **kékben** van: Piros (H), Kék (H), Zöld (I) → **1 igaz** ✓!
- Ha a **zöldben** van: Piros (H), Kék (I), Zöld (I) → 2 igaz (nem jó).
Tehát az ajándék a **kék** dobozban van.`,
      questionTypeBadge: 'Dobozos rejtvény',
    },
    {
      id: 'log-k-h-10',
      question: `Melyik $A, B$ párosra lesz **hamis** a $\\neg(A \\land B) \\Leftrightarrow (\\neg A \\land \\neg B)$ állítás?`,
      options: [
        'Csak $A = I, B = I$ esetén.',
        'Csak $A = H, B = H$ esetén.',
        'Soha nem hamis (mindig igaz).',
        'Ha $A$ és $B$ különböző igazságértékű ($I, H$ vagy $H, I$).',
      ],
      correctAnswer: 3,
      explanation: `Ha $A = I, B = H$: a bal oldal $\\neg(I \\land H) = \\neg H = I$, a jobb oldal $H \\land I = H$, így $I \\Leftrightarrow H =$ **H**! Ugyanez történik $A = H, B = I$ esetén is. ($I, I$-re mindkét oldal $H$, $H, H$-ra mindkét oldal $I$, ott az ekvivalencia igaz.) Figyelj: $\\neg(A \\land B)$ nem $\\neg A \\land \\neg B$, hanem $\\neg A \\lor \\neg B$!`,
      questionTypeBadge: 'Igazságtáblázat-csapda',
    },
  ],

  cheatSheets: [
    {
      title: 'Logikai műveletek gyorskulcsa',
      items: [
        'Tagadás (¬A): megfordítja az értéket; < ↔ ≥, ≤ ↔ >, = ↔ ≠.',
        'ÉS (A ∧ B): csak I–I esetén igaz; VAGY (A ∨ B, megengedő): csak H–H esetén hamis.',
        'Implikáció (A ⇒ B): CSAK I ⇒ H esetén hamis; hamis előtagnál mindig igaz!',
        'Ekvivalencia (A ⇔ B): azonos értékeknél (I–I, H–H) igaz.',
      ],
    },
    {
      title: 'Kvantorok és tagadásuk',
      items: [
        '„Minden x-re P(x)” tagadása: „Van olyan x, amelyre nem P(x)” — SOHA nem „egyik sem”!',
        '„Van olyan x, amelyre P(x)” tagadása: „Minden x-re nem P(x)” (egyik sem).',
        '„Minden” állítást egyetlen ellenpélda cáfol; „van olyan” állítást egyetlen példa igazol.',
        'Mindig nézd az alaphalmazt (ℕ, ℤ, ℝ): ugyanaz az állítás máshol más értékű lehet!',
      ],
    },
    {
      title: 'Igazságtáblázat és vizsgatippek',
      items: [
        'n alapállításnál 2ⁿ sor van (2 változó → 4 sor, 3 változó → 8 sor).',
        'Műveleti sorrend: zárójel → ¬ → ∧ / ∨ → ⇒ → ⇔.',
        '„Legalább k” (≥ k) tagadása: „legfeljebb k − 1” (< k).',
        'Ha egy implikáció hamis, rögtön tudod: előtag = I, utótag = H.',
      ],
    },
  ],
};
