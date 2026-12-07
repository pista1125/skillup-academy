import type { PracticeQuizSet } from '../../../../types';
import { EmeltTruthTableQuiz, KnightsCardsQuiz, SquareBlankQuiz, VennConditionQuiz } from './emelt-figures';

/**
 * 1.3 Matematikai logika – emelt szintű gyakorló kvíz (érettségi).
 * easy: megfordítás/kontrapozíció felismerése, XOR alaptáblázat, De Morgan alapok, szükséges vs. elégséges;
 * medium: kétirányú nyíl-vizsgálat, implikáció tagadása, ekvivalens formulák, tautológia/ellentmondás;
 * hard: összetett kvantor+implikáció tagadás, 3-változós/összetett igazságtáblázat, lovagok–lókötők, indirekt érvelés.
 */

export const logikaQuizEmelt: PracticeQuizSet = {
  easy: [
    {
      id: 'log-e-e-1',
      question: `Adott az $A \\Rightarrow B$ állítás. Melyik a **kontrapozíciója**?`,
      options: ['$B \\Rightarrow A$', '$\\neg A \\Rightarrow \\neg B$', '$\\neg B \\Rightarrow \\neg A$', '$A \\land \\neg B$'],
      correctAnswer: 2,
      explanation: `A kontrapozíció (megfordított ellentett) **$\\neg B \\Rightarrow \\neg A$**: felcseréljük és tagadjuk az előtagot és az utótagot. A $B \\Rightarrow A$ a megfordítás, a $\\neg A \\Rightarrow \\neg B$ az ellentett, az $A \\land \\neg B$ pedig az implikáció tagadása.`,
      questionTypeBadge: 'Kontrapozíció',
    },
    {
      id: 'log-e-e-2',
      question: `Az ábrán egy igazságtáblázat látható az $A \\oplus B$ (kizáró „vagy”) művelethez. Mi kerül az 1. sorba ($A = I, B = I$) a **?** helyére?`,
      options: ['H', 'I', 'Nem dönthető el', 'Azonos $A \\lor B$-vel'],
      correctAnswer: 0,
      explanation: `A kizáró „vagy” ($A \\oplus B$) pontosan akkor igaz, ha $A$ és $B$ közül **pontosan az egyik** igaz. Ha mindkettő igaz ($I, I$), akkor $A \\oplus B =$ **H**! Ez a fő különbség a megengedő $A \\lor B$-hez képest (ott I lenne).`,
      questionTypeBadge: 'Kizáró „vagy” (XOR)',
      figure: <EmeltTruthTableQuiz header="A ⊕ B" values={['?', 'I', 'I', 'H']} />,
    },
    {
      id: 'log-e-e-3',
      question: `Az ábrán a négyzetek ($P$) és a téglalapok ($Q$) halmaza látható ($P \\subset Q$). Milyen feltétele $P$ (négyzet) annak, hogy egy négyszög $Q$ (téglalap) legyen?`,
      options: [
        'Szükséges, de nem elégséges.',
        'Szükséges és elégséges.',
        'Sem nem szükséges, sem nem elégséges.',
        'Elégséges, de nem szükséges.',
      ],
      correctAnswer: 3,
      explanation: `Mivel $P \\Rightarrow Q$ igaz (minden négyzet téglalap), $P$ **elégséges** $Q$-hoz. Viszont $Q \\Rightarrow P$ hamis (nem minden téglalap négyzet), tehát $P$ **nem szükséges** $Q$-hoz. Az első opció a leggyakoribb csapda: a nyíl irányának felcserélése.`,
      questionTypeBadge: 'Szükséges / elégséges',
      figure: <VennConditionQuiz innerName="P: négyzet" outerName="Q: téglalap" questionHint="P milyen feltétele Q-nak?" />,
    },
    {
      id: 'log-e-e-4',
      question: `A De Morgan-törvény szerint melyik kifejezés ekvivalens a **$\\neg(A \\lor B)$** állítással?`,
      options: ['$\\neg A \\lor \\neg B$', '$\\neg A \\land \\neg B$', '$A \\land B$', '$\\neg A \\Rightarrow B$'],
      correctAnswer: 1,
      explanation: `A második De Morgan-törvény: $\\neg(A \\lor B) \\equiv \\neg A \\land \\neg B$ („sem $A$, sem $B$ nem igaz”). A $\\neg A \\lor \\neg B$ az $\\neg(A \\land B)$-vel ekvivalens (ott az „és” fordul „vagy”-ra).`,
      questionTypeBadge: 'De Morgan-törvény',
    },
    {
      id: 'log-e-e-5',
      question: `Melyik állítás **mindig** logikailag ekvivalens az eredeti $A \\Rightarrow B$ állítással?`,
      options: [
        'A kontrapozíciója ($\\neg B \\Rightarrow \\neg A$).',
        'A megfordítása ($B \\Rightarrow A$).',
        'Az ellentettje ($\\neg A \\Rightarrow \\neg B$).',
        'A tagadása ($A \\land \\neg B$).',
      ],
      correctAnswer: 0,
      explanation: `Az implikáció 4-es négyzetében az átlók mentén lévő párok ekvivalensek: $(A \\Rightarrow B) \\equiv (\\neg B \\Rightarrow \\neg A)$, míg $(B \\Rightarrow A) \\equiv (\\neg A \\Rightarrow \\neg B)$. A megfordítás és az ellentett általában nem ekvivalens az eredetivel.`,
      questionTypeBadge: 'Implikáció 4 rokona',
    },
    {
      id: 'log-e-e-6',
      question: `Melyik formula logikailag ekvivalens az **$A \\Rightarrow B$** implikációval?`,
      options: ['$A \\lor \\neg B$', '$\\neg A \\land B$', '$\\neg A \\lor B$', '$A \\land \\neg B$'],
      correctAnswer: 2,
      explanation: `$A \\Rightarrow B \\equiv \\neg A \\lor B$: mindkettő pontosan akkor hamis, ha $A = I$ és $B = H$ (ekkor $\\neg A = H$ és $B = H$, tehát $H \\lor H = H$). Az $A \\lor \\neg B$ a megfordítással ($B \\Rightarrow A$) ekvivalens; az $A \\land \\neg B$ pedig az implikáció tagadása.`,
      questionTypeBadge: 'Implikáció átírása',
    },
    {
      id: 'log-e-e-7',
      question: `Az alábbiak közül melyik kifejezés **tautológia** (minden $A$ esetén igaz)?`,
      options: ['$A \\land \\neg A$', '$A \\lor \\neg A$', '$A \\oplus A$', '$A \\Rightarrow \\neg A$'],
      correctAnswer: 1,
      explanation: `$A \\lor \\neg A$ a kizárt harmadik törvénye: ha $A = I$, $I \\lor H = I$; ha $A = H$, $H \\lor I = I$, tehát mindig igaz. Az $A \\land \\neg A$ és $A \\oplus A$ ellentmondások (mindig hamisak); az $A \\Rightarrow \\neg A$ pedig $A = I$ esetén hamis.`,
      questionTypeBadge: 'Tautológia',
    },
    {
      id: 'log-e-e-8',
      question: `Mi a **megfordítása** a következő állításnak? *„Ha egy szám osztható 10-zel, akkor 0-ra végződik.”*`,
      options: [
        '„Ha egy szám nem osztható 10-zel, akkor nem 0-ra végződik.”',
        '„Ha egy szám nem 0-ra végződik, akkor nem osztható 10-zel.”',
        '„Ha egy szám 0-ra végződik, akkor osztható 10-zel.”',
        '„Egy szám osztható 10-zel, és nem 0-ra végződik.”',
      ],
      correctAnswer: 2,
      explanation: `A megfordításnál egyszerűen felcseréljük az előtagot és az utótagot ($B \\Rightarrow A$): *„Ha egy szám 0-ra végződik, akkor osztható 10-zel.”* Az első opció az ellentett, a második a kontrapozíció, a negyedik pedig a tagadás.`,
      questionTypeBadge: 'Állítás megfordítása',
    },
    {
      id: 'log-e-e-9',
      question: `Melyik állítás ekvivalens az **$A \\oplus B$** (kizáró „vagy”) művelettel?`,
      options: ['$\\neg(A \\land B)$', '$\\neg(A \\lor B)$', '$A \\Leftrightarrow B$', '$\\neg(A \\Leftrightarrow B)$'],
      correctAnswer: 3,
      explanation: `$A \\oplus B$ pontosan akkor igaz, ha $A$ és $B$ különböző igazságértékű — az $A \\Leftrightarrow B$ pedig pontosan akkor igaz, ha azonosak. Tehát $A \\oplus B \\equiv \\neg(A \\Leftrightarrow B)$. A $\\neg(A \\land B)$ a $H, H$ sorban igaz (míg a XOR hamis).`,
      questionTypeBadge: 'XOR és ekvivalencia',
    },
    {
      id: 'log-e-e-10',
      question: `Milyen feltétele annak, hogy egy $n$ természetes szám osztható legyen **6-tal** az, hogy $n$ osztható **3-mal**?`,
      options: [
        'Szükséges, de nem elégséges.',
        'Elégséges, de nem szükséges.',
        'Szükséges és elégséges.',
        'Sem nem szükséges, sem nem elégséges.',
      ],
      correctAnswer: 0,
      explanation: `Legyen $P$: „$3 \\mid n$”, $Q$: „$6 \\mid n$”. $P \\Rightarrow Q$ hamis ($n = 9$ osztható 3-mal, de 6-tal nem) → nem elégséges. $Q \\Rightarrow P$ igaz (minden 6-tal osztható szám osztható 3-mal) → **szükséges, de nem elégséges**.`,
      questionTypeBadge: 'Oszthatósági feltétel',
    },
  ],

  medium: [
    {
      id: 'log-e-m-1',
      question: `Az ábrán egy implikáció négy rokona látható, a kontrapozíció helyén **?** áll. Mi kerül a **?** helyére?`,
      options: [
        '$n \\text{ páratlan} \\Rightarrow n^2 \\text{ páratlan}$',
        '$n^2 \\text{ páratlan} \\Rightarrow n \\text{ páratlan}$',
        '$n \\text{ páros} \\Rightarrow n^2 \\text{ páros}$',
        '$n^2 \\text{ páros} \\land n \\text{ páratlan}$',
      ],
      correctAnswer: 0,
      explanation: `Az eredeti állítás: $n^2 \\text{ páros} \\Rightarrow n \\text{ páros}$. A kontrapozíció $\\neg B \\Rightarrow \\neg A$: felcseréljük és tagadjuk, tehát **$n \\text{ páratlan} \\Rightarrow n^2 \\text{ páratlan}$**! A második opció az ellentett, a harmadik a megfordítás, a negyedik a tagadás.`,
      questionTypeBadge: 'Kontrapozíció felírása',
      figure: (
        <SquareBlankQuiz
          orig="n² páros ⇒ n páros"
          conv="n páros ⇒ n² páros"
          inv="n² páratlan ⇒ n páratlan"
          contra="?"
        />
      ),
    },
    {
      id: 'log-e-m-2',
      question: `Mi a tagadása az alábbi implikációnak? *„Ha $x > 4$, akkor $x^2 > 16$.”*`,
      options: [
        '„Ha $x \\le 4$, akkor $x^2 \\le 16$.”',
        '„Ha $x^2 \\le 16$, akkor $x \\le 4$.”',
        '„$x > 4$, és $x^2 \\le 16$.”',
        '„$x \\le 4$, vagy $x^2 > 16$.”',
      ],
      correctAnswer: 2,
      explanation: `Az implikáció tagadása $\\neg(A \\Rightarrow B) \\equiv A \\land \\neg B$: tehát **$x > 4$ és $x^2 \\le 16$**. Az első az ellentett, a második a kontrapozíció, a negyedik pedig magának az eredeti implikációnak az átírása ($\\neg A \\lor B$).`,
      questionTypeBadge: 'Implikáció tagadása',
    },
    {
      id: 'log-e-m-3',
      question: `Valós $x$ számokra legyen $P$: „$x^2 = 16$” és $Q$: „$|x| = 4$”. Milyen feltétele $P$ a $Q$-nak?`,
      options: [
        'Elégséges, de nem szükséges.',
        'Szükséges, de nem elégséges.',
        'Sem nem szükséges, sem nem elégséges.',
        'Szükséges és elégséges.',
      ],
      correctAnswer: 3,
      explanation: `Mind $x^2 = 16$, mind $|x| = 4$ megoldáshalmaza pontosan $\\{-4;\\, 4\\}$. Így $P \\Rightarrow Q$ is és $Q \\Rightarrow P$ is igaz, tehát $P$ **szükséges és elégséges** feltétele $Q$-nak! (Vigyezet: ha $Q$ csak $x = 4$ lenne, akkor $P$ csak szükséges lenne, nem elégséges.)`,
      questionTypeBadge: 'Ekvivalens feltételek',
    },
    {
      id: 'log-e-m-4',
      question: `Valós $x$ számokra milyen feltétele az **$x > 1$** állítás az **$x^2 > 4$** egyenlőtlenségnek?`,
      options: [
        'Elégséges, de nem szükséges.',
        'Szükséges, de nem elégséges.',
        'Sem nem szükséges, sem nem elégséges.',
        'Szükséges és elégséges.',
      ],
      correctAnswer: 2,
      explanation: `Ellenőrizzük mindkét nyilat!
- $x > 1 \\Rightarrow x^2 > 4$ **hamis** (ellenpélda: $x = 1{,}5$, mert $1{,}5^2 = 2{,}25 \\not> 4$) → nem elégséges.
- $x^2 > 4 \\Rightarrow x > 1$ **hamis** (ellenpélda: $x = -3$, mert $(-3)^2 = 9 > 4$, de $-3 \\not> 1$) → nem szükséges.
Tehát **sem nem szükséges, sem nem elégséges**!`,
      questionTypeBadge: 'Mindkét nyíl tesztje',
    },
    {
      id: 'log-e-m-5',
      question: `Az ábrán a $(A \\Rightarrow B) \\oplus B$ kifejezés igazságtáblázatában két **?** szerepel (1. és 3. sor). Mi a két hiányzó érték sorrendben?`,
      options: ['H, H', 'I, H', 'H, I', 'I, I'],
      correctAnswer: 0,
      explanation: `1. sor ($A=I, B=I$): $A \\Rightarrow B = I$, így $I \\oplus I =$ **H**.
3. sor ($A=H, B=I$): $A \\Rightarrow B = I$, így $I \\oplus I =$ **H**.
(Ellenőrzés a 2. és 4. sorra: $H \\oplus H = H$, $I \\oplus H = I$ ✓.) Tehát sorrendben **H, H**.`,
      questionTypeBadge: 'Összetett XOR táblázat',
      figure: <EmeltTruthTableQuiz header="(A ⇒ B) ⊕ B" values={['?', 'H', '?', 'I']} />,
    },
    {
      id: 'log-e-m-6',
      question: `Melyik kifejezés **logikailag ekvivalens** a $\\neg(A \\land \\neg B)$ formulával?`,
      options: ['$B \\Rightarrow A$', '$A \\Rightarrow B$', '$\\neg A \\land B$', '$A \\oplus B$'],
      correctAnswer: 1,
      explanation: `De Morgan-törvénnyel és kettős tagadással: $\\neg(A \\land \\neg B) \\equiv \\neg A \\lor \\neg(\\neg B) \\equiv \\neg A \\lor B \\equiv$ **$A \\Rightarrow B$**! A $B \\Rightarrow A$ a $\\neg(\\neg A \\land B)$-vel ekvivalens.`,
      questionTypeBadge: 'Logikai átalakítás',
    },
    {
      id: 'log-e-m-7',
      question: `Adott az alábbi igaz állítás: *„Ha egy háromszög két oldala egyenlő, akkor a velük szemközti szögei is egyenlők.”* Mi mondható a **megfordításáról** és az **ellentettjéről**?`,
      options: [
        'Mindkettő igaz.',
        'A megfordítás igaz, az ellentett hamis.',
        'A megfordítás hamis, az ellentett igaz.',
        'Mindkettő hamis.',
      ],
      correctAnswer: 0,
      explanation: `Az egyenlő szárú háromszög tétele mindkét irányban igaz: ha két szöge egyenlő, akkor a velük szemközti oldalai is egyenlők (a **megfordítás igaz**). Mivel az ellentett ($\\neg A \\Rightarrow \\neg B$) mindig logikailag ekvivalens a megfordítással ($B \\Rightarrow A$), ezért az **ellentett is igaz**! (Soha nem fordulhat elő, hogy a megfordítás és az ellentett eltérő értékű legyen!)`,
      questionTypeBadge: 'Megfordítás ≡ Ellentett',
    },
    {
      id: 'log-e-m-8',
      question: `Ha $A \\oplus B = I$ és $B \\oplus C = I$, akkor mi biztosan igaz **$A$ és $C$** kapcsolatáról?`,
      options: [
        '$A \\oplus C = I$',
        '$A \\Leftrightarrow C$ igaz ($A$ és $C$ azonos igazságértékű)',
        '$A = I$ és $C = I$',
        'Nem dönthető el',
      ],
      correctAnswer: 1,
      explanation: `Mivel $A \\oplus B = I$, $A$ és $B$ különböző értékűek ($A = \\neg B$). Mivel $B \\oplus C = I$, $C$ is ellentétes $B$-vel ($C = \\neg B$). Így $A$ és $C$ biztosan **azonos** igazságértékűek (vagy mindkettő I, vagy mindkettő H), tehát **$A \\Leftrightarrow C$ igaz**!`,
      questionTypeBadge: 'XOR tulajdonság',
    },
    {
      id: 'log-e-m-9',
      question: `Az alábbi négy állítás közül melyik **ellentmondás** (minden $A, B$ esetén hamis)?`,
      options: [
        '$(A \\Rightarrow B) \\land (A \\land \\neg B)$',
        '$(A \\Rightarrow B) \\lor (B \\Rightarrow A)$',
        '$(A \\lor B) \\land (\\neg A \\lor \\neg B)$',
        '$(A \\Rightarrow B) \\land (\\neg A \\Rightarrow B)$',
      ],
      correctAnswer: 0,
      explanation: `Az $A \\land \\neg B$ pontosan az $A \\Rightarrow B$ tagadása! Így $(A \\Rightarrow B) \\land \\neg(A \\Rightarrow B)$ a $P \\land \\neg P$ alakú **ellentmondás**, minden sorban H. A második tautológia; a harmadik pont $A \\oplus B$ (igaz I–H és H–I-re); a negyedik pedig $B$-vel ekvivalens.`,
      questionTypeBadge: 'Ellentmondás',
    },
    {
      id: 'log-e-m-10',
      question: `Egy $ax^2 + bx + c = 0$ ($a \\ne 0$) másodfokú egyenletnél milyen feltétele a **$b^2 - 4ac > 0$** egyenlőtlenség annak, hogy az egyenletnek legyen valós gyöke?`,
      options: [
        'Szükséges, de nem elégséges.',
        'Szükséges és elégséges.',
        'Sem nem szükséges, sem nem elégséges.',
        'Elégséges, de nem szükséges.',
      ],
      correctAnswer: 3,
      explanation: `Ha $D = b^2 - 4ac > 0$, akkor két valós gyök van, tehát biztosan van valós gyök (**elégséges**). Viszont ha $D = 0$, akkor is van (egy) valós gyök, így $D > 0$ **nem szükséges** ($D \\ge 0$ lenne a szükséges és elégséges feltétel!).`,
      questionTypeBadge: 'Diszkrimináns feltétel',
    },
  ],

  hard: [
    {
      id: 'log-e-h-1',
      question: `A szigeten lovagok (mindig igazat mondanak) és lókötők (mindig hazudnak) élnek. Két lakos, Aladár és Béla beszélget:
- Aladár: „Legalább egyikünk lókötő.”
- Béla nem mond semmit.
Mit állapíthatunk meg biztosan Aladárról és Béláról?`,
      options: [
        'Aladár lókötő, Béla lovag.',
        'Aladár lovag, Béla lókötő.',
        'Mindketten lókötők.',
        'Mindketten lovagok.',
      ],
      correctAnswer: 1,
      explanation: `Ha Aladár lókötő lenne, akkor az állítása („Legalább egyikünk lókötő”) **igaz** lenne — ellentmondás, mert lókötő nem mondhat igazat! Tehát **Aladár biztosan lovag**. Mivel igazat mondott, tényleg van köztük lókötő; mivel ő lovag, **Béla biztosan lókötő**!`,
      questionTypeBadge: 'Lovagok és lókötők',
    },
    {
      id: 'log-e-h-2',
      question: `Az ábrán három szigetlakó ($A, B, C$, mindegyik vagy lovag, vagy lókötő) kijelentése látható. Ki kicsoda?`,
      options: [
        '$A$ lókötő, $B$ lovag, $C$ lókötő.',
        '$A$ lovag, $B$ lókötő, $C$ lovag.',
        '$A$ lókötő, $B$ lókötő, $C$ lovag.',
        'Mindhárman lókötők.',
      ],
      correctAnswer: 0,
      explanation: `$A$ („Mindhárman lókötők vagyunk”) nem lehet lovag (önellentmondás), tehát **$A$ lókötő**, és van legalább egy lovag ($B$ vagy $C$). Ha $B$ lókötő lenne, akkor $C$ lovag lenne — de ekkor pontosan 1 lovag lenne, tehát $B$ igazat mondott volna, ellentmondás! Így **$B$ lovag**, és mivel pontosan 1 lovag van, **$C$ lókötő** (és $C$ állítása, hogy „$A$ lovag”, valóban hamis ✓).`,
      questionTypeBadge: '3 szereplős logikai rejtvény',
      figure: (
        <KnightsCardsQuiz
          speakers={[
            { name: 'A', quote: 'Mindhárman lókötők.' },
            { name: 'B', quote: 'Pontosan 1 lovag van.' },
            { name: 'C', quote: 'A biztosan lovag.' },
          ]}
        />
      ),
    },
    {
      id: 'log-e-h-3',
      question: `Mi a helyes, „ha…, akkor” nélküli tagadása a következő állításnak?
*„Minden $n$ egész számra igaz, hogy ha $n$ páros, akkor $n^2$ osztható $4$-gyel.”*`,
      options: [
        '„Van olyan $n$ egész szám, amelyre ha $n$ páros, akkor $n^2$ nem osztható $4$-gyel.”',
        '„Minden $n$ egész szám páros, és $n^2$ nem osztható $4$-gyel.”',
        '„Van olyan $n$ egész szám, amely páros, és $n^2$ nem osztható $4$-gyel.”',
        '„Van olyan $n$ egész szám, amely páratlan, és $n^2$ nem osztható $4$-gyel.”',
      ],
      correctAnswer: 2,
      explanation: `Két lépés: (1) $\\forall n$ tagadása $\\exists n$ („van olyan $n$ egész szám”); (2) az implikáció tagadása $\\neg(P \\Rightarrow Q) \\equiv P \\land \\neg Q$, azaz **$n$ páros, és $n^2$ nem osztható $4$-gyel**. Az első opció azért hibás, mert $n=3$ (páratlan) esetén az implikáció igaz lenne, holott az eredeti állítás igaz (így a tagadásának hamisnak kell lennie!).`,
      questionTypeBadge: 'Kvantoros implikáció tagadása',
    },
    {
      id: 'log-e-h-4',
      question: `Egyszerűsítsd a **$(A \\Rightarrow B) \\land (\\neg A \\Rightarrow B)$** logikai formulát! Melyikkel ekvivalens?`,
      options: ['$A$', '$B$', '$A \\lor B$', '$A \\land B$'],
      correctAnswer: 1,
      explanation: `Írjuk át az implikációkat: $(\\neg A \\lor B) \\land (A \\lor B)$. Disztributivitással emeljük ki a $\\lor B$-t: $(\\neg A \\land A) \\lor B \\equiv H \\lor B \\equiv$ **$B$**! (Értelmileg is világos: ha $A$-ból is $B$ következik, és $\\neg A$-ból is $B$ következik, akkor $B$-nek mindenképp igaznak kell lennie.)`,
      questionTypeBadge: 'Formula egyszerűsítése',
    },
    {
      id: 'log-e-h-5',
      question: `Hány olyan $(A, B, C)$ igazságérték-hármas van a 8 közül, amelyre az **$(A \\Rightarrow B) \\Rightarrow C$** állítás **hamis**?`,
      options: ['$1$', '$2$', '$3$', '$4$'],
      correctAnswer: 2,
      explanation: `A külső implikáció pontosan akkor hamis, ha $C = H$ **és** $(A \\Rightarrow B) = I$. Mivel a 4 darab $(A, B)$ pár közül **3** esetben igaz $A \\Rightarrow B$ (mindenhol, kivéve $A=I, B=H$), ezért pontosan **3** hármasra hamis: $(I,I,H)$, $(H,I,H)$, $(H,H,H)$. (Figyelem: az implikáció nem asszociatív!)`,
      questionTypeBadge: '3 változós számlálás',
    },
    {
      id: 'log-e-h-6',
      question: `Tudjuk, hogy az alábbi három állítás **mindegyike igaz**:
1) Ha Péter elmegy moziba, akkor Anna is elmegy ($P \\Rightarrow A$).
2) Ha Anna elmegy, akkor Bence otthon marad ($A \\Rightarrow \\neg B$).
3) Bence elment moziba ($B$).
Mi következik biztosan **Péterről és Annáról**?`,
      options: [
        'Péter nem ment el, Anna sem ment el.',
        'Péter elment, Anna nem ment el.',
        'Péter nem ment el, Annáról nem tudunk semmit.',
        'Mindketten elmentek.',
      ],
      correctAnswer: 0,
      explanation: `Kontrapozícióval visszafelé: mivel $B = I$, ezért $\\neg B = H$. A (2) állításból ($A \\Rightarrow \\neg B$ igaz) következik, hogy **$A = H$** (Anna nem ment el). Ezt az (1) állításba ($P \\Rightarrow A$ igaz) beírva következik, hogy **$P = H$** (Péter sem ment el).`,
      questionTypeBadge: 'Lánc-következtetés',
    },
    {
      id: 'log-e-h-7',
      question: `Mi a tagadása a következő állításnak (a De Morgan-törvényeket és a kvantor-szabályt is alkalmazva)?
*„Van olyan $x \\in \\mathbb{R}$, amelyre $x > 0$ és $x^2 < x$.”*`,
      options: [
        '„Minden $x \\in \\mathbb{R}$-re $x \\le 0$ és $x^2 \\ge x$.”',
        '„Van olyan $x \\in \\mathbb{R}$, amelyre $x \\le 0$ vagy $x^2 \\ge x$.”',
        '„Minden $x \\in \\mathbb{R}$-re $x \\le 0$ vagy $x^2 \\ge x$.”',
        '„Minden $x \\in \\mathbb{R}$-re $x > 0$ és $x^2 \\ge x$.”',
      ],
      correctAnswer: 2,
      explanation: `1) $\\exists x$ tagadása $\\forall x$ („Minden $x \\in \\mathbb{R}$-re”). 2) De Morgan-törvénnyel $\\neg(x > 0 \\land x^2 < x) \\equiv (x \\le 0) \\lor (x^2 \\ge x)$. Az első opció elfelejtette az „és”-t „vagy”-ra fordítani! (Megjegyzés: $x \\le 0 \\lor x^2 \\ge x$ ekvivalens azzal, hogy ha $x > 0$, akkor $x^2 \\ge x$.)`,
      questionTypeBadge: 'Kvantor + De Morgan',
    },
    {
      id: 'log-e-h-8',
      question: `Az alábbi négy állítás közül **melyik nem tautológia**?`,
      options: [
        '$A \\Rightarrow (B \\Rightarrow A)$',
        '$(A \\Rightarrow B) \\lor (B \\Rightarrow A)$',
        '$\\big((A \\Rightarrow B) \\land (B \\Rightarrow C)\\big) \\Rightarrow (A \\Rightarrow C)$',
        '$(A \\Rightarrow B) \\Rightarrow (B \\Rightarrow A)$',
      ],
      correctAnswer: 3,
      explanation: `A **$(A \\Rightarrow B) \\Rightarrow (B \\Rightarrow A)$** azt állítaná, hogy minden igaz implikáció megfordítása is igaz — ez $A = H, B = I$ esetén hamis ($I \\Rightarrow H = H$)! Az első három mind tautológia (a 3. a következtetés tranzitivitása).`,
      questionTypeBadge: 'Tautológia-teszt',
    },
    {
      id: 'log-e-h-9',
      question: `Egy négyszög esetén legyen $P$: „átlói merőlegesen felezik egymást”, $Q$: „minden oldala egyenlő”. Milyen feltétele $P$ a $Q$-nak?`,
      options: [
        'Szükséges és elégséges.',
        'Elégséges, de nem szükséges.',
        'Szükséges, de nem elégséges.',
        'Sem nem szükséges, sem nem elégséges.',
      ],
      correctAnswer: 0,
      explanation: `Mind $P$, mind $Q$ pontosan a **rombuszokat** jellemzi! Ha az átlók felezik egymást, paralelogramma, és mivel merőlegesek is, rombusz ($P \\Rightarrow Q$ igaz). Megfordítva: minden rombusz átlói merőlegesen felezik egymást ($Q \\Rightarrow P$ igaz). Tehát **szükséges és elégséges**.`,
      questionTypeBadge: 'Geometriai ekvivalencia',
    },
    {
      id: 'log-e-h-10',
      question: `Melyik egyszerű állítással ekvivalens az **$((A \\oplus B) \\oplus A) \\oplus B$** kifejezés?`,
      options: ['$A$', '$B$', 'Mindig hamis (ellentmondás, $H$).', 'Mindig igaz (tautológia, $I$).'],
      correctAnswer: 2,
      explanation: `A XOR kommutatív és asszociatív, továbbá $X \\oplus X \\equiv H$ és $X \\oplus H \\equiv X$. Átrendezve: $(A \\oplus A) \\oplus (B \\oplus B) \\equiv H \\oplus H \\equiv$ **H** (ellentmondás)! Behelyettesítéssel is ellenőrizhető bármelyik sorban (pl. $A=I, B=H \\implies (I \\oplus I) \\oplus H = H \\oplus H = H$).`,
      questionTypeBadge: 'XOR-algebra',
    },
  ],

  cheatSheets: [
    {
      title: 'Implikáció 4 rokona & feltételek',
      items: [
        'Eredeti (A ⇒ B) ≡ Kontrapozíció (¬B ⇒ ¬A); Megfordítás (B ⇒ A) ≡ Ellentett (¬A ⇒ ¬B).',
        'Ha A ⇒ B igaz: A elégséges B-hez, B szükséges A-hoz (Venn: A ⊆ B).',
        'Vizsgamódszer: mindig ellenőrizd P ⇒ Q (elégséges?) és Q ⇒ P (szükséges?) nyilakat külön!',
        'Ha mindkét nyíl igaz (P ⇔ Q): szükséges és elégséges feltétel.',
      ],
    },
    {
      title: 'Kizáró „vagy” és logikai azonosságok',
      items: [
        'XOR (A ⊕ B): csak eltérő értékeknél (I–H, H–I) igaz; A ⊕ B ≡ ¬(A ⇔ B).',
        'De Morgan: ¬(A ∧ B) ≡ ¬A ∨ ¬B és ¬(A ∨ B) ≡ ¬A ∧ ¬B.',
        'Implikáció átírása és tagadása: (A ⇒ B) ≡ (¬A ∨ B), ezért ¬(A ⇒ B) ≡ A ∧ ¬B.',
        'Tautológia: mindig I (pl. A ∨ ¬A); Ellentmondás: mindig H (pl. A ∧ ¬A).',
      ],
    },
    {
      title: 'Logikai feladatok és csapdák',
      items: [
        'Lovagok–lókötők: aki azt mondja „Mindannyian hazudunk”, biztosan hazudik!',
        'Ellentmondó pár (A és ¬A) között pontosan 1 igazmondó van.',
        '∀x (P(x) ⇒ Q(x)) tagadása: ∃x (P(x) ∧ ¬Q(x)) — nem újabb implikáció!',
        'Két feltétel ellenőrzésekor (pl. x > 1 vs. x² > 4) negatív számokat és törteket is próbálj!',
      ],
    },
  ],
};
